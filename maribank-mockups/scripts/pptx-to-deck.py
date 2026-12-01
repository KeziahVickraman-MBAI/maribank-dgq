#!/usr/bin/env python3
"""
Convert the group's .pptx into data the web deck renders: data/deck.json + public/deck-media/*.

    python3 scripts/pptx-to-deck.py "../Group G - MariBank Hyperpersonalisation Slides (Draft 3).pptx"

Reads the deck only (never writes to it). Positions are in inches, font sizes in points,
exactly as stored in the slide XML. Handles what this deck uses: rectangles, rounded
rectangles, ellipses, triangles, lines, text boxes, pictures, tables, one bar chart,
layout footers and speaker notes. It also copies the .pptx to public/ for the Download button.
RENAMES are applied to both outputs (deck.json and the downloadable copy), never to the source file.
"""
import json
import re
import sys
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path

NS = {
    "p": "http://schemas.openxmlformats.org/presentationml/2006/main",
    "a": "http://schemas.openxmlformats.org/drawingml/2006/main",
    "r": "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
    "c": "http://schemas.openxmlformats.org/drawingml/2006/chart",
    "rel": "http://schemas.openxmlformats.org/package/2006/relationships",
}
EMU = 914400
R_ID = "{%s}id" % NS["r"]
R_EMBED = "{%s}embed" % NS["r"]

ROOT = Path(__file__).resolve().parent.parent
OUT_JSON = ROOT / "data" / "deck.json"
MEDIA_DIR = ROOT / "public" / "deck-media"
PPTX_COPY = ROOT / "public" / "Group-G-MariBank-Hyperpersonalisation.pptx"

# Text changes the group asked for after Draft 3: (old, new), exact matches in slide text and speaker notes.
RENAMES = [
    ("Wee Khee   ·   Kez<", "Wee Khee   ·   Keziah<"),  # title slide and Thank you slide (XML)
    ("Wee Khee   ·   Kez\"", "Wee Khee   ·   Keziah\""),  # the same line in deck.json
    ("KEZ (", "KEZIAH ("),  # speaker notes
    ("Kez (", "Keziah ("),  # Q&A notes
]


def renamed(text):
    for old, new in RENAMES:
        text = text.replace(old, new)
    return text


def copy_with_renames(src, dst):
    """Copy the .pptx, applying RENAMES to slide and notes XML. Other parts are copied byte for byte."""
    with zipfile.ZipFile(src) as zin, zipfile.ZipFile(dst, "w") as zout:
        for item in zin.infolist():
            data = zin.read(item.filename)
            if re.match(r"ppt/(slides|notesSlides)/[^/]+\.xml$", item.filename):
                data = renamed(data.decode("utf-8")).encode("utf-8")
            zout.writestr(item, data)


def inch(v):
    return round(int(v) / EMU, 4)


class Deck:
    def __init__(self, path):
        self.z = zipfile.ZipFile(path)
        self.theme = self._theme()

    def xml(self, name):
        return ET.fromstring(self.z.read(name))

    def rels(self, part):
        d = Path(part).parent
        rp = f"{d}/_rels/{Path(part).name}.rels"
        if rp not in self.z.namelist():
            return {}
        out = {}
        for r in self.xml(rp).findall("rel:Relationship", NS):
            t = r.get("Target")
            if r.get("TargetMode") == "External":
                continue
            out[r.get("Id")] = str((Path(d) / t).resolve().relative_to(Path("/").resolve())) if t.startswith("/") else _norm(f"{d}/{t}")
        return out

    def _theme(self):
        name = next(n for n in self.z.namelist() if n.startswith("ppt/theme/theme"))
        t = self.xml(name)
        colors = {}
        cs = t.find(".//a:clrScheme", NS)
        for el in cs:
            tag = el.tag.split("}")[1]
            c = el.find("a:srgbClr", NS)
            s = el.find("a:sysClr", NS)
            colors[tag] = (c.get("val") if c is not None else s.get("lastClr")) if (c is not None or s is not None) else None
        return colors


def _norm(p):
    parts = []
    for seg in p.split("/"):
        if seg == "..":
            parts.pop()
        elif seg and seg != ".":
            parts.append(seg)
    return "/".join(parts)


SCHEME_MAP = {"tx1": "dk1", "bg1": "lt1", "tx2": "dk2", "bg2": "lt2"}


def color_of(el, deck):
    """Return (hex, alpha) from an element containing a fill colour."""
    if el is None:
        return None, 1
    c = el.find("a:srgbClr", NS)
    if c is None:
        sc = el.find("a:schemeClr", NS)
        if sc is None:
            return None, 1
        key = SCHEME_MAP.get(sc.get("val"), sc.get("val"))
        hexv = deck.theme.get(key)
        c = sc
    else:
        hexv = c.get("val")
    alpha = c.find("a:alpha", NS)
    return "#" + hexv.upper() if hexv else None, (int(alpha.get("val")) / 100000 if alpha is not None else 1)


def fill_of(sppr, deck):
    if sppr is None:
        return None
    for child in sppr:
        tag = child.tag.split("}")[1]
        if tag == "noFill":
            return None
        if tag == "solidFill":
            col, a = color_of(child, deck)
            return {"color": col, "alpha": a} if col else None
    return None


def line_of(sppr, deck):
    if sppr is None:
        return None
    ln = sppr.find("a:ln", NS)
    if ln is None or ln.find("a:noFill", NS) is not None:
        return None
    sf = ln.find("a:solidFill", NS)
    if sf is None:
        return None
    col, a = color_of(sf, deck)
    dash = ln.find("a:prstDash", NS)
    head = ln.find("a:headEnd", NS)
    tail = ln.find("a:tailEnd", NS)
    return {
        "w": round(int(ln.get("w", "12700")) / 12700, 3),  # points
        "color": col,
        "alpha": a,
        "dash": dash.get("val") if dash is not None else "solid",
        "head": head.get("type") if head is not None and head.get("type") != "none" else None,
        "tail": tail.get("type") if tail is not None and tail.get("type") != "none" else None,
    }


def font_of(rpr):
    lat = rpr.find("a:latin", NS) if rpr is not None else None
    tf = lat.get("typeface") if lat is not None else "+mn-lt"
    if tf in ("+mj-lt", "Cambria") or "Cambria" in tf or "Georgia" in tf:
        return "serif"
    return "sans"


def text_of(txbody, deck, defaults=None):
    if txbody is None:
        return None
    defaults = defaults or {}
    bp = txbody.find("a:bodyPr", NS)
    ins = [
        inch(bp.get("lIns", 91440)),
        inch(bp.get("tIns", 45720)),
        inch(bp.get("rIns", 91440)),
        inch(bp.get("bIns", 45720)),
    ]
    anchor = bp.get("anchor", defaults.get("anchor", "t"))
    paras = []
    for p in txbody.findall("a:p", NS):
        ppr = p.find("a:pPr", NS)
        para = {
            "algn": (ppr.get("algn") if ppr is not None and ppr.get("algn") else defaults.get("algn", "l")),
            "marL": inch(ppr.get("marL", 0)) if ppr is not None else 0,
            "indent": inch(ppr.get("indent", 0)) if ppr is not None else 0,
            "runs": [],
        }
        if ppr is not None:
            bu = ppr.find("a:buChar", NS)
            if bu is not None:
                para["bullet"] = bu.get("char")
            for key, tag in (("spcBef", "a:spcBef"), ("spcAft", "a:spcAft")):
                el = ppr.find(f"{tag}/a:spcPts", NS)
                if el is not None:
                    para[key] = int(el.get("val")) / 100
            ls = ppr.find("a:lnSpc/a:spcPct", NS)
            if ls is not None:
                para["lnSpc"] = int(ls.get("val")) / 100000
        for r in p:
            tag = r.tag.split("}")[1]
            if tag not in ("r", "fld", "br"):
                continue
            if tag == "br":
                para["runs"].append({"br": True})
                continue
            rpr = r.find("a:rPr", NS)
            t = r.find("a:t", NS)
            col, _ = color_of(rpr.find("a:solidFill", NS), deck) if rpr is not None else (None, 1)
            run = {
                "text": t.text if t is not None and t.text else "",
                "sz": int(rpr.get("sz")) / 100 if rpr is not None and rpr.get("sz") else defaults.get("sz", 18),
                "b": rpr is not None and rpr.get("b") == "1",
                "i": rpr is not None and rpr.get("i") == "1",
                "u": rpr is not None and rpr.get("u") not in (None, "none"),
                "color": col or defaults.get("color", "#000000"),
                "font": font_of(rpr),
            }
            if rpr is not None and rpr.get("spc"):
                run["spc"] = int(rpr.get("spc")) / 100
            if rpr is not None and rpr.get("baseline"):
                run["baseline"] = int(rpr.get("baseline")) / 1000
            if tag == "fld" and r.get("type") == "slidenum":
                run["field"] = "slidenum"
            para["runs"].append(run)
        paras.append(para)
    if not any(r.get("text") or r.get("field") for p in paras for r in p["runs"]):
        return None
    return {"ins": ins, "anchor": anchor, "paras": paras}


def xfrm_of(sppr):
    x = sppr.find("a:xfrm", NS) if sppr is not None else None
    if x is None:
        return None
    off, ext = x.find("a:off", NS), x.find("a:ext", NS)
    return {
        "x": inch(off.get("x")),
        "y": inch(off.get("y")),
        "w": inch(ext.get("cx")),
        "h": inch(ext.get("cy")),
        "rot": int(x.get("rot", 0)) / 60000,
        "flipH": x.get("flipH") == "1",
        "flipV": x.get("flipV") == "1",
    }


def geom_of(sppr):
    g = sppr.find("a:prstGeom", NS) if sppr is not None else None
    if g is None:
        return "rect", None
    adj = g.find("a:avLst/a:gd", NS)
    val = None
    if adj is not None:
        m = re.search(r"val (-?\d+)", adj.get("fmla", ""))
        val = int(m.group(1)) / 100000 if m else None
    return g.get("prst"), val


def ph_of(sp):
    ph = sp.find(".//p:nvPr/p:ph", NS)
    return (ph.get("type", "body"), ph.get("idx")) if ph is not None else None


def shapes(tree, deck, part, rels, media, include_placeholders=True, skip_empty_ph=True):
    out = []
    root = tree.find(".//p:cSld/p:spTree", NS)
    for el in root:
        tag = el.tag.split("}")[1]
        if tag == "sp":
            ph = ph_of(el)
            if ph and not include_placeholders:
                continue
            sppr = el.find("p:spPr", NS)
            xf = xfrm_of(sppr)
            defaults = {}
            if ph and ph[0] == "sldNum":
                defaults = {"sz": 10, "color": "#6F665F", "algn": "r", "anchor": "ctr"}
            text = text_of(el.find("p:txBody", NS), deck, defaults)
            if xf is None:
                continue
            geom, adj = geom_of(sppr)
            fill = fill_of(sppr, deck)
            line = line_of(sppr, deck)
            if ph and text is None and fill is None and line is None:
                continue
            name = el.find("p:nvSpPr/p:cNvPr", NS).get("name", "")
            item = {"t": "shape", "name": name, **xf, "geom": geom, "adj": adj, "fill": fill, "line": line, "text": text}
            if ph:
                item["ph"] = ph[0]
            out.append(item)
        elif tag == "cxnSp":
            sppr = el.find("p:spPr", NS)
            xf = xfrm_of(sppr)
            out.append({"t": "shape", "name": "connector", **xf, "geom": "line", "adj": None, "fill": None, "line": line_of(sppr, deck), "text": None})
        elif tag == "pic":
            sppr = el.find("p:spPr", NS)
            xf = xfrm_of(sppr)
            blip = el.find(".//a:blip", NS)
            target = rels.get(blip.get(R_EMBED))
            fname = Path(target).name
            media.add(target)
            geom, adj = geom_of(sppr)
            descr = el.find("p:nvPicPr/p:cNvPr", NS).get("descr", "")
            out.append({"t": "pic", **xf, "src": f"/deck-media/{fname}", "geom": geom, "adj": adj, "alt": descr})
        elif tag == "graphicFrame":
            off = el.find("p:xfrm/a:off", NS)
            ext = el.find("p:xfrm/a:ext", NS)
            base = {"x": inch(off.get("x")), "y": inch(off.get("y")), "w": inch(ext.get("cx")), "h": inch(ext.get("cy"))}
            tbl = el.find(".//a:tbl", NS)
            if tbl is not None:
                out.append({"t": "table", **base, **table_of(tbl, deck)})
                continue
            ch = el.find(".//c:chart", NS)
            if ch is not None:
                out.append({"t": "chart", **base, **chart_of(deck, rels[ch.get(R_ID)])})
        elif tag == "grpSp":
            print(f"  warning: group shape in {part} not converted", file=sys.stderr)
    return out


def table_of(tbl, deck):
    cols = [inch(g.get("w")) for g in tbl.findall("a:tblGrid/a:gridCol", NS)]
    rows = []
    for tr in tbl.findall("a:tr", NS):
        cells = []
        for tc in tr.findall("a:tc", NS):
            pr = tc.find("a:tcPr", NS)
            borders = {}
            for side in ("L", "R", "T", "B"):
                ln = pr.find(f"a:ln{side}", NS) if pr is not None else None
                if ln is not None and ln.find("a:solidFill", NS) is not None and int(ln.get("w", "0")) > 0:
                    col, _ = color_of(ln.find("a:solidFill", NS), deck)
                    borders[side] = {"w": int(ln.get("w")) / 12700, "color": col}
            fill = None
            if pr is not None:
                sf = pr.find("a:solidFill", NS)
                if sf is not None:
                    fill, _ = color_of(sf, deck)
            text = text_of(tc.find("a:txBody", NS), deck, {"anchor": pr.get("anchor", "t") if pr is not None else "t"})
            if text:
                text["ins"] = [inch(pr.get("marL", 91440)), inch(pr.get("marT", 45720)), inch(pr.get("marR", 91440)), inch(pr.get("marB", 45720))] if pr is not None else text["ins"]
                text["anchor"] = pr.get("anchor", "t") if pr is not None else "t"
            cells.append({
                "text": text,
                "fill": fill,
                "borders": borders,
                "span": int(tc.get("gridSpan", 1)),
                "rowSpan": int(tc.get("rowSpan", 1)),
                "hMerge": tc.get("hMerge") == "1",
                "vMerge": tc.get("vMerge") == "1",
            })
        rows.append({"h": inch(tr.get("h")), "cells": cells})
    return {"cols": cols, "rows": rows}


def chart_of(deck, part):
    x = deck.xml(part)
    title = "".join(t.text or "" for t in x.findall(".//c:title//a:t", NS))
    ser = x.find(".//c:ser", NS)
    cats = [v.text for v in ser.findall("c:cat//c:pt/c:v", NS)]
    vals = [float(v.text) for v in ser.findall("c:val//c:pt/c:v", NS)]
    base, _ = color_of(ser.find("c:spPr/a:solidFill", NS), deck)
    colors = [base] * len(vals)
    for dpt in ser.findall("c:dPt", NS):
        i = int(dpt.find("c:idx", NS).get("val"))
        col, _ = color_of(dpt.find("c:spPr/a:solidFill", NS), deck)
        if col:
            colors[i] = col
    fmt = ser.find("c:dLbls/c:numFmt", NS)
    suffix = "%" if fmt is not None and "%" in fmt.get("formatCode", "") else ""
    gap = x.find(".//c:gapWidth", NS)
    vmin = x.find(".//c:valAx/c:scaling/c:min", NS)
    extra = {"min": float(vmin.get("val"))} if vmin is not None else {}
    return {**extra, "title": title, "cats": cats, "vals": vals, "colors": colors, "suffix": suffix, "gap": int(gap.get("val")) if gap is not None else 150}


def bg_of(tree, deck):
    bg = tree.find(".//p:cSld/p:bg/p:bgPr/a:solidFill", NS)
    if bg is None:
        return None
    col, _ = color_of(bg, deck)
    return col


def notes_of(deck, rels):
    target = next((t for t in rels.values() if "notesSlide" in t), None)
    if not target:
        return []
    x = deck.xml(target)
    paras = []
    for sp in x.findall(".//p:sp", NS):
        ph = ph_of(sp)
        if not ph or ph[0] != "body":
            continue
        for p in sp.findall(".//a:p", NS):
            t = "".join(r.text or "" for r in p.findall(".//a:t", NS)).strip()
            if t:
                paras.append(t)
    return paras


def title_of(elements):
    """The slide's headline: the first large serif text near the top, else the largest text."""
    cands = []
    for e in elements:
        if e["t"] != "shape" or not e.get("text"):
            continue
        for p in e["text"]["paras"]:
            text = "".join(x.get("text", "") for x in p["runs"]).strip()
            big = max((r["sz"] for r in p["runs"] if r.get("text")), default=0)
            if text and len(text) > 3:
                top = e["y"] < 1.5 and big >= 24
                cands.append((0 if top else 1, -big, e["y"], text))
            break
    return sorted(cands)[0][3] if cands else ""


def main():
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    src = Path(sys.argv[1])
    deck = Deck(src)
    pres = deck.xml("ppt/presentation.xml")
    prels = deck.rels("ppt/presentation.xml")
    sz = pres.find("p:sldSz", NS)
    size = {"w": inch(sz.get("cx")), "h": inch(sz.get("cy"))}
    media = set()
    layouts = {}
    slides = []
    for i, sid in enumerate(pres.findall("p:sldIdLst/p:sldId", NS), start=1):
        part = prels[sid.get(R_ID)]
        tree = deck.xml(part)
        rels = deck.rels(part)
        layout_part = next(t for t in rels.values() if "slideLayout" in t)
        if layout_part not in layouts:
            lt = deck.xml(layout_part)
            lrels = deck.rels(layout_part)
            layouts[layout_part] = {
                "bg": bg_of(lt, deck),
                "elements": shapes(lt, deck, layout_part, lrels, media, include_placeholders=False),
                "sldNum": next((s for s in shapes(lt, deck, layout_part, lrels, media) if s.get("ph") == "sldNum"), None),
            }
        lay = layouts[layout_part]
        elements = shapes(tree, deck, part, rels, media)
        slides.append({
            "n": i,
            "layout": Path(layout_part).stem,
            "bg": bg_of(tree, deck) or lay["bg"] or "#FFFFFF",
            "title": title_of(elements),
            "elements": lay["elements"] + elements,
            "notes": notes_of(deck, rels),
            "hidden": tree.get("show") == "0",
        })
        print(f"  slide {i:>2}: {len(elements):>3} elements  {slides[-1]['title'][:70]}")

    MEDIA_DIR.mkdir(parents=True, exist_ok=True)
    for m in media:
        (MEDIA_DIR / Path(m).name).write_bytes(deck.z.read(m))
    OUT_JSON.write_text(renamed(json.dumps({"source": src.name, "size": size, "slides": slides}, ensure_ascii=False, indent=1)))
    copy_with_renames(src, PPTX_COPY)
    print(f"Wrote {OUT_JSON.relative_to(ROOT)} ({len(slides)} slides), {len(media)} media files, and {PPTX_COPY.relative_to(ROOT)}")


if __name__ == "__main__":
    main()

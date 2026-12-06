/**
 * The title, agenda, thank-you and appendix slides, laid out as in the group's PDF deck
 * ("MariBank - Banking on good data (slides).pdf"). The words still come from data/deck.json,
 * so editing the .pptx and re-running scripts/pptx-to-deck.py updates them.
 * PDF pages are 1440 x 810; everything here is that layout scaled to 1280 x 720.
 */
import type { CSSProperties, ReactNode } from "react";
import type { DeckElement, DeckShape, DeckSlide } from "@/components/deck/types";
import { DeckFooter } from "@/components/deck/DeckFooter";
import { SectionHeader } from "@/components/deck/SectionHeader";

const IN = 96;
export const C = {
  orange: "#FF6100",
  deep: "#C74400", // small orange labels on cream
  ink: "#2A211C",
  cream: "#FFFDFC",
  peach: "#FFE9DD",
  taupe: "#EADFD6",
  muted: "#6F665F",
  rule: "#EFE7E0",
};

/** What the cover slides need from the deck: where a PowerPoint slide sits in the web deck, and how to go there. */
export interface CoverNav {
  /** Web-deck slide numbers covered by PowerPoint slides a..b, including mockup scenes inserted among them. */
  webRange: (a: number, b: number) => [number, number];
  go?: (webSlide: number) => void;
}

// ---------- reading the deck --------------------------------------------------
type Shape = DeckShape & { _hidden?: boolean };
export const shapes = (s: DeckSlide) => s.elements.filter((e): e is Shape => e.t === "shape");
export const textOf = (e: DeckElement | undefined) =>
  e && e.t === "shape" && e.text ? e.text.paras.map((p) => p.runs.map((r) => r.text ?? "").join("")).join("\n").trim() : "";
export const run0 = (e: DeckShape) => e.text?.paras[0]?.runs.find((r) => r.text?.trim());
/** First text shape whose first run matches the size (and italic flag, if given). */
export const bySize = (s: DeckSlide, sz: number, italic?: boolean) =>
  shapes(s).find((e) => {
    const r = run0(e);
    return r && r.sz === sz && (italic === undefined || !!r.i === italic);
  });
const picOf = (s: DeckSlide) => s.elements.find((e) => e.t === "pic") as Extract<DeckElement, { t: "pic" }> | undefined;
const names = (s: DeckSlide) =>
  textOf(shapes(s).find((e) => textOf(e).includes("·") && run0(e)?.sz === 15))
    .split("·")
    .map((n) => n.trim())
    .filter(Boolean);
const range = (a: number, b: number) => (a === b ? String(a).padStart(2, "0") : `${String(a).padStart(2, "0")}–${String(b).padStart(2, "0")}`);

// ---------- shared pieces -----------------------------------------------------
export function Frame({ bg, children, className = "" }: { bg: string; children: ReactNode; className?: string }) {
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ width: 1280, height: 720, background: bg, lineHeight: 1.2 }}>
      {children}
    </div>
  );
}

export const abs = (left: number, top: number, extra?: CSSProperties): CSSProperties => ({ position: "absolute", left, top, ...extra });

/** Hand-drawn underline: a bold white stroke and a thin peach one beneath it. `tail: "end"` flicks the end up (thank you). */
export function Swoosh({ left, top, width, tail }: { left: number; top: number; width: number; tail: "start" | "end" }) {
  const w = width;
  const main =
    tail === "start"
      ? `M 6 22 C ${w * 0.35} 14, ${w * 0.7} 12, ${w - 4} 15`
      : `M 4 22 C ${w * 0.3} 14, ${w * 0.65} 13, ${w - 22} 17 C ${w - 12} 18, ${w - 10} 10, ${w - 4} 12`;
  return (
    <svg style={abs(left, top)} width={w} height={44} viewBox={`0 0 ${w} 44`} fill="none" aria-hidden>
      <path d={main} stroke="#FFFFFF" strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M ${w * 0.15} 36 C ${w * 0.4} 32, ${w * 0.65} 31, ${w * 0.85} 33`} stroke="#FFD9C4" strokeWidth={3.5} strokeLinecap="round" />
    </svg>
  );
}

function Names({ list, top, label }: { list: string[]; top: number; label?: string }) {
  return (
    <div style={abs(64, top)} className="font-sans text-white">
      {label && <div style={{ fontSize: 13.5, fontWeight: 700, marginBottom: 8 }}>{label}</div>}
      <div className="flex flex-wrap" style={{ columnGap: 44, rowGap: 6, fontSize: 17, maxWidth: 600 }}>
        {list.map((n) => (
          <span key={n}>{n}</span>
        ))}
      </div>
    </div>
  );
}

/** The deck's shared footer (components/deck/DeckFooter.tsx); `text` null shows the page number only. */
export function Footer({ text, n }: { text?: string | null; n: number }) {
  return <DeckFooter page={n} text={text || null} />;
}

const Eyebrow = ({ children, style }: { children: ReactNode; style?: CSSProperties }) => (
  <div className="font-sans" style={{ fontSize: 14, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase", color: C.deep, ...style }}>
    {children}
  </div>
);

// ---------- 1 · title -----------------------------------------------------------
export function TitleSlide({ slide }: { slide: DeckSlide }) {
  const pic = picOf(slide);
  const line1 = textOf(bySize(slide, 72, false));
  const line2 = textOf(bySize(slide, 72, true));
  const sub = textOf(bySize(slide, 24, true)).split("\n");
  // the course line over the title is dropped; the course code sits with the group name instead
  const label = `ACCT673 - ${textOf(bySize(slide, 12)) || "Group G"}`;
  return (
    <Frame bg={C.orange} className="title-frame">
      {/* the photo's cream backdrop: a circle (centre 1405, 360; radius 705), drawn behind the photo so its edges can fade into it in full screen */}
      {/* drawn as an SVG circle clipped to the slide: an oversized rounded div loses its curve in Chrome's PDF output */}
      <svg aria-hidden className="title-photo" width={1280} height={720} viewBox="0 0 1280 720" style={abs(0, 0)}>
        <circle cx={1405} cy={360} r={705} fill="#FFF8F5" />
      </svg>
      {pic && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="title-photo" src={pic.src} alt={pic.alt || ""} draggable={false} style={abs(pic.x * IN, 0, { width: pic.w * IN, height: 720 })} />
      )}
      <div className="font-serif text-white" style={abs(58, 74, { fontSize: 123, lineHeight: 1, letterSpacing: "-0.01em" })}>
        {line1}
      </div>
      <div className="font-serif text-white" style={abs(58, 192, { fontSize: 123, lineHeight: 1, fontStyle: "italic", letterSpacing: "-0.01em" })}>
        {line2}
      </div>
      <Swoosh left={54} top={294} width={480} tail="start" />
      <div className="font-serif text-white" style={abs(64, 378, { fontSize: 32, lineHeight: 1.15, fontStyle: "italic", fontWeight: 300 })}>
        {sub.map((l) => (
          <div key={l}>{l}</div>
        ))}
      </div>
      <Names list={names(slide)} top={580} label={label} />
    </Frame>
  );
}

// ---------- 2 · agenda ----------------------------------------------------------
const PILLS: { bg: string; fg: string; border?: string }[] = [
  { bg: C.orange, fg: "#FFFFFF" },
  { bg: C.peach, fg: C.ink },
  { bg: C.ink, fg: "#FFFFFF" },
  { bg: C.taupe, fg: C.ink },
];

interface AgendaItem {
  label: string;
  title: string;
  sub: string;
  to: number;
  pill: { bg: string; fg: string; border?: string };
}

/** Agenda rows set by the story deck: slide numbers come from the deck order (by id), so the rows follow the new flow. */
export interface AgendaRow {
  from: number;
  to: number;
  title: string;
  sub: string;
}

function agendaItems(slide: DeckSlide, appendix: DeckSlide | undefined, nav: CoverNav, rows?: AgendaRow[]): AgendaItem[] {
  if (rows) {
    const items: AgendaItem[] = rows.map((r, i) => ({ label: range(r.from, r.to), title: r.title, sub: r.sub, to: r.from, pill: PILLS[i % PILLS.length] }));
    if (appendix) {
      const [from, to] = nav.webRange(appendix.n, Infinity);
      items.push({ label: "+", title: textOf(bySize(appendix, 72, true)) || "Appendix", sub: `Supporting material, slides ${from}–${to}`, to: from, pill: { bg: "transparent", fg: C.muted, border: `1.5px dashed ${C.muted}` } });
    }
    return items;
  }
  const all = shapes(slide);
  const near = (x: number, y: number) => all.find((e) => Math.abs(e.x - x) < 0.05 && Math.abs(e.y - y) < 0.05 && e.text);
  const pills = all.filter((e) => e.geom === "roundRect" && e.fill).sort((a, b) => a.x - b.x || a.y - b.y);
  // a section with no slides left in the deck (the three components, now in the appendix) has no row; colours stay by original position
  const items: AgendaItem[] = pills.flatMap((p, i): AgendaItem[] => {
    const num = textOf(all.find((e) => e !== p && Math.abs(e.x - p.x) < 0.02 && Math.abs(e.y - p.y) < 0.02 && e.text));
    const [a, b = a] = num.split(/[–-]/).map((v) => parseInt(v, 10));
    const [from, to] = nav.webRange(a, b);
    if (!Number.isFinite(from)) return [];
    return [
      {
        label: range(from, to),
        title: textOf(near(p.x + 1.15, p.y - 0.06)),
        sub: textOf(near(p.x + 1.15, p.y + 0.27)),
        to: from,
        pill: PILLS[i % PILLS.length],
      },
    ];
  });
  if (appendix) {
    const [from, to] = nav.webRange(appendix.n, Infinity);
    items.push({
      label: "+",
      title: textOf(bySize(appendix, 72, true)) || "Appendix",
      sub: `Supporting material, slides ${from}–${to}`,
      to: from,
      pill: { bg: "transparent", fg: C.muted, border: `1.5px dashed ${C.muted}` },
    });
  }
  return items;
}

function AgendaIllustration() {
  const shadowCard = "#ECE6E1";
  const coin = (cx: number, cy: number, r: number, face: boolean) => (
    <g transform={`translate(${cx} ${cy})`}>
      <circle cy={r * 0.14} r={r} fill="#E2A21E" />
      <circle r={r} fill="#FFC53A" />
      <circle r={r * 0.8} fill="none" stroke="#FFE08A" strokeWidth={r * 0.09} />
      {face && (
        <>
          <circle cx={-r * 0.3} cy={-r * 0.12} r={r * 0.11} fill={C.ink} />
          <circle cx={r * 0.3} cy={-r * 0.12} r={r * 0.11} fill={C.ink} />
          <ellipse cx={-r * 0.52} cy={r * 0.16} rx={r * 0.14} ry={r * 0.11} fill="#FF9F8A" />
          <ellipse cx={r * 0.52} cy={r * 0.16} rx={r * 0.14} ry={r * 0.11} fill="#FF9F8A" />
          <path d={`M ${-r * 0.24} ${r * 0.12} Q 0 ${r * 0.4} ${r * 0.24} ${r * 0.12}`} stroke={C.ink} strokeWidth={r * 0.09} fill="none" strokeLinecap="round" />
        </>
      )}
    </g>
  );
  const star = (cx: number, cy: number, r: number, fill: string) => {
    const pts = Array.from({ length: 10 }, (_, i) => {
      const a = (Math.PI / 5) * i - Math.PI / 2;
      const rr = i % 2 ? r * 0.45 : r;
      return `${cx + rr * Math.cos(a)},${cy + rr * Math.sin(a)}`;
    }).join(" ");
    return <polygon points={pts} fill={fill} strokeLinejoin="round" />;
  };
  const card = (
    cx: number,
    cy: number,
    rot: number,
    body: string,
    chip: string,
    bar: string,
    dots: [string, string],
    bars: [number, number] = [178, 112],
  ) => (
    <g transform={`translate(${cx} ${cy}) rotate(${rot})`}>
      <rect x={-160} y={-92} width={320} height={204} rx={24} fill={shadowCard} />
      <rect x={-160} y={-104} width={320} height={204} rx={24} fill={body} />
      <rect x={-126} y={-70} width={60} height={44} rx={9} fill={chip} />
      <rect x={-126} y={8} width={bars[0]} height={15} rx={7.5} fill={bar} />
      <rect x={-126} y={38} width={bars[1]} height={15} rx={7.5} fill={bar} />
      <circle cx={88} cy={44} r={25} fill={dots[0]} />
      <circle cx={116} cy={44} r={25} fill={dots[1]} />
    </g>
  );
  return (
    <svg style={abs(904, 195)} width={306} height={396} viewBox="0 0 680 880" aria-hidden className="agenda-art">
      {/* gentle motion: each piece floats on its own rhythm (app/globals.css, .agenda-art) */}
      <g className="ag-shadow">
        <ellipse cx={334} cy={818} rx={300} ry={38} fill={C.peach} />
        <ellipse cx={334} cy={818} rx={195} ry={22} fill="#FFD7C2" />
      </g>
      <g className="ag-float" style={{ animationDuration: "6s", animationDelay: "-1s" }}>{card(330, 182, 8.7, C.ink, "#FFC53A", "#6E625B", ["#6E625B", "#E9B43C"], [180, 112])}</g>
      <g className="ag-float" style={{ animationDuration: "6.8s", animationDelay: "-3s" }}>{card(410, 622, 6.7, C.peach, C.orange, "#F5CDB7", ["#F5CDB7", "#FF6B1A"])}</g>
      <g className="ag-float" style={{ animationDuration: "5.6s", animationDelay: "-2s" }}>{card(237, 410, -11.8, C.orange, C.peach, "#FFFFFF", ["#FFE9DD", "rgba(255,233,221,0.85)"], [176, 112])}</g>
      <g className="ag-twinkle" style={{ animationDelay: "-0.4s" }}><circle cx={52} cy={358} r={9} fill={C.orange} /></g>
      <g className="ag-twinkle" style={{ animationDelay: "-1.6s" }}><circle cx={514} cy={733} r={11} fill="#FFC53A" /></g>
      <g className="ag-twinkle" style={{ animationDelay: "-2.4s" }}><circle cx={595} cy={284} r={13} fill="#FFD7C2" /></g>
      <g className="ag-bob" style={{ animationDuration: "3.6s", animationDelay: "-0.5s" }}>{coin(127, 172, 58, true)}</g>
      <g className="ag-bob" style={{ animationDuration: "4.2s", animationDelay: "-2s" }}>{coin(547, 434, 50, true)}</g>
      <g className="ag-bob" style={{ animationDuration: "3.9s", animationDelay: "-1.2s" }}>{coin(150, 668, 45, false)}</g>
      <g className="ag-spin" style={{ animationDuration: "7s" }}>{star(540, 152, 40, C.orange)}</g>
      <g className="ag-spin" style={{ animationDuration: "9s", animationDelay: "-3s" }}>{star(75, 545, 28, "#FFC53A")}</g>
    </svg>
  );
}

export function AgendaSlide({ slide, appendix, nav, rows }: { slide: DeckSlide; appendix?: DeckSlide; nav: CoverNav; rows?: AgendaRow[] }) {
  const title = textOf(bySize(slide, 28));
  const words = title.split(" ");
  const plain = words.slice(0, -2).join(" ");
  const italic = words.slice(-2).join(" ");
  const footer = textOf(shapes(slide).find((e) => e.y > 6.95 && textOf(e).length > 3));
  const items = agendaItems(slide, appendix, nav, rows);
  const perCol = Math.ceil(items.length / 2);
  const rowH = Math.min(97, 470 / perCol);
  return (
    <Frame bg={C.cream}>
      <SectionHeader label="Agenda" />
      <div className="font-serif" style={abs(62, 72, { fontSize: 38, lineHeight: 1.15, color: C.ink })}>
        {plain} <span style={{ fontStyle: "italic" }}>{italic}</span>
      </div>
      {items.map((it, i) => {
        const col = i < perCol ? 0 : 1;
        const row = col ? i - perCol : i;
        const x = col ? 500 : 64;
        const y = 158 + row * rowH;
        return (
          <button
            key={i}
            type="button"
            onClick={() => nav.go?.(it.to)}
            title={`Go to slide ${it.to}`}
            className="font-sans"
            style={{
              all: "unset",
              position: "absolute",
              left: x,
              top: y,
              width: 398,
              height: rowH,
              cursor: nav.go ? "pointer" : "default",
              borderBottom: row < perCol - 1 || col === 0 ? `1px solid ${C.rule}` : undefined,
            }}
          >
            <span
              style={{
                ...abs(0, rowH / 2 - 17, { width: 77, height: 33, borderRadius: 999 }),
                background: it.pill.bg,
                color: it.pill.fg,
                border: it.pill.border,
                boxSizing: "border-box",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 16,
                fontWeight: 700,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {it.label}
            </span>
            <span style={{ position: "absolute", left: 100, top: 0, width: 292, height: rowH, display: "flex", flexDirection: "column", justifyContent: "center", gap: 3 }}>
              <span style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.2, color: C.ink }}>{it.title}</span>
            </span>
          </button>
        );
      })}
      <AgendaIllustration />
      <Footer text={footer} n={slide.n} />
    </Frame>
  );
}

// ---------- 22 · thank you ------------------------------------------------------
/**
 * The birthday cake on the thank-you phone, lifted out of the photo so it can bounce while confetti rises. Coordinates are the
 * photo's own (640 x 720 at slide scale): a patch of the card's orange hides the static cake, and the cut-out sits on top.
 */
const CONFETTI: { x: number; y: number; dx: number; rot: number; d: number; c: string; w: number; h: number; r: number }[] = [
  { x: 404, y: 206, dx: -18, rot: 220, d: 0.0, c: "#FFFFFF", w: 6, h: 6, r: 3 },
  { x: 420, y: 214, dx: -8, rot: -180, d: 0.5, c: "#FFC93C", w: 4, h: 10, r: 1 },
  { x: 438, y: 210, dx: 6, rot: 260, d: 1.1, c: "#FFD3B5", w: 7, h: 7, r: 4 },
  { x: 456, y: 216, dx: -4, rot: -240, d: 0.3, c: "#2B2420", w: 3, h: 9, r: 1 },
  { x: 470, y: 208, dx: 12, rot: 200, d: 0.8, c: "#FFFFFF", w: 5, h: 5, r: 3 },
  { x: 486, y: 212, dx: 20, rot: -200, d: 1.4, c: "#FFC93C", w: 6, h: 6, r: 3 },
  { x: 496, y: 200, dx: 16, rot: 300, d: 1.8, c: "#FFFFFF", w: 3, h: 10, r: 1 },
  { x: 412, y: 196, dx: -14, rot: -280, d: 2.0, c: "#FFD3B5", w: 4, h: 9, r: 1 },
];
export function CakeOverlay() {
  return (
    <>
      <div style={abs(407, 131, { width: 88, height: 92, background: "#FF6000" })} />
      <div className="cake-shadow" style={abs(424, 209, { width: 60, height: 10, borderRadius: "50%", background: "#E65300", transform: "rotate(-8deg)" })} />
      {CONFETTI.map((p, i) => (
        <span key={i} className="cake-confetti" style={{ ...abs(p.x, p.y, { width: p.w, height: p.h, borderRadius: p.r, background: p.c }), animationDelay: `${p.d}s`, ["--dx" as string]: `${p.dx}px`, ["--rot" as string]: `${p.rot}deg` } as CSSProperties} />
      ))}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img className="cake-bounce" src="/deck-media/thanks-cake.png" alt="" draggable={false} style={abs(410, 128, { width: 85, height: 94 })} />
    </>
  );
}

export function ThankYouSlide({ slide }: { slide: DeckSlide }) {
  const pic = picOf(slide);
  const title = textOf(bySize(slide, 80)) || "Thank you";
  const cut = title.lastIndexOf(" ");
  const sub = textOf(bySize(slide, 24, true)).replace(/^Questions and discussion$/i, "Questions and Discussions");
  const ask = textOf(bySize(slide, 16));
  return (
    <Frame bg={C.orange} className="thanks-frame">
      {pic && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="thanks-photo" src={pic.src} alt={pic.alt || ""} draggable={false} style={abs(pic.x * IN, 0, { width: pic.w * IN, height: 720 })} />
      )}
      {pic && (
        <div className="thanks-photo" aria-hidden style={abs(pic.x * IN, 0, { width: 640, height: 720, transform: `scale(${(pic.w * IN) / 640})`, transformOrigin: "0 0" })}>
          <CakeOverlay />
        </div>
      )}
      <div className="font-serif text-white" style={abs(58, 220, { fontSize: 123, lineHeight: 1, letterSpacing: "-0.01em", whiteSpace: "nowrap" })}>
        {cut > 0 ? title.slice(0, cut) : title} {cut > 0 && <span style={{ fontStyle: "italic" }}>{title.slice(cut + 1)}</span>}
      </div>
      <Swoosh left={60} top={334} width={470} tail="end" />
      <div className="font-serif text-white" style={abs(64, 410, { fontSize: 32, fontStyle: "italic", fontWeight: 300 })}>
        {sub}
      </div>
      <div className="font-sans text-white" style={abs(64, 462, { width: 600, fontSize: 18, lineHeight: 1.45 })}>
        {ask}
      </div>
    </Frame>
  );
}

// ---------- 23 · appendix -------------------------------------------------------
/** One row on the appendix slide. */
export interface AppendixRow {
  letter: string;
  name: string;
  topic: string;
  web: number;
  /** A row for a NEW slide (shown with a NEW tag; see data/slideOrder.ts). */
  isNew?: boolean;
}

export function AppendixSlide({ slide, deck, nav, extra = [] }: { slide: DeckSlide; deck: DeckSlide[]; nav: CoverNav; extra?: AppendixRow[] }) {
  const title = textOf(bySize(slide, 72, true)) || "Appendix";
  const desc = textOf(bySize(slide, 15));
  const all = shapes(slide);
  const rows: AppendixRow[] = all
    .filter((e) => run0(e)?.sz === 28)
    .sort((a, b) => a.y - b.y)
    .map((letter) => {
      const sameRow = all.filter((e) => Math.abs(e.y + e.h / 2 - (letter.y + letter.h / 2)) < 0.2 && e !== letter);
      const name = textOf(sameRow.find((e) => run0(e)?.sz === 18));
      const ref = textOf(sameRow.find((e) => run0(e)?.sz === 12));
      const orig = parseInt(ref.replace(/\D+/g, ""), 10);
      const target = deck.find((s) => s.n === orig);
      // the target slide's section label, e.g. "A  Appendix: pitfalls and root causes" → "Pitfalls and root causes"
      const section = target ? textOf(shapes(target).find((e) => e.y < 0.7 && run0(e)?.sz === 18)) : "";
      const topic = section.replace(/^[\s\S]*?Appendix:\s*/, "");
      const web = Number.isFinite(orig) ? nav.webRange(orig, orig)[0] : NaN;
      const label = topic ? topic[0].toUpperCase() + topic.slice(1) : "";
      return { letter: textOf(letter), name, topic: label.toLowerCase() === name.toLowerCase() ? "" : label, web };
    })
    .filter((r) => Number.isFinite(r.web)) // rows for slides left out of the web deck go
    .concat(extra)
    // in slide order, lettered A, B, C … (scenes placed in the appendix sit among the .pptx slides)
    .sort((a, b) => (Number.isFinite(a.web) ? a.web : 1e9) - (Number.isFinite(b.web) ? b.web : 1e9))
    .map((r, i) => ({ ...r, letter: i < 26 ? String.fromCharCode(65 + i) : "A" + String.fromCharCode(65 + i - 26) }));
  const top = 124;
  const rowH = Math.min(92, (640 - top) / Math.max(rows.length, 1));
  // with both old and NEW slides listed there are too many rows for two lines each: one compact line per row
  const compact = rows.length > 12;
  return (
    <Frame bg={C.cream} className="appendix-frame">
      <div style={abs(0, 0, { width: 576, height: 720, background: C.orange })} />
      <div className="font-serif text-white" style={abs(58, 196, { fontSize: 123, lineHeight: 1, fontStyle: "italic", fontWeight: 300, letterSpacing: "-0.01em" })}>
        {title}
      </div>
      <div style={abs(64, 349, { width: 64, height: 2.5, background: "#FFFFFF", borderRadius: 2 })} />
      <div className="font-sans" style={abs(64, 374, { width: 330, fontSize: 17, lineHeight: 1.45, color: C.ink })}>
        {desc}
      </div>

      <Eyebrow style={abs(640, 94)}>In this appendix</Eyebrow>
      <div style={abs(640, top, { width: 576, height: 1, background: C.rule })} />
      {rows.map((r, i) => (
        <button
          key={r.letter}
          type="button"
          onClick={() => Number.isFinite(r.web) && nav.go?.(r.web)}
          title={Number.isFinite(r.web) ? `Go to slide ${r.web}` : undefined}
          style={{ all: "unset", position: "absolute", left: 640, top: top + i * rowH, width: 576, height: rowH, borderBottom: `1px solid ${C.rule}`, cursor: nav.go ? "pointer" : "default" }}
        >
          {compact ? (
            // one line per row: letter, name and slide number centred on one line in the row
            <span style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center" }}>
              <span style={{ display: "flex", alignItems: "center", width: "100%" }}>
                <span className="font-serif" style={{ width: 48, flexShrink: 0, fontSize: 20, lineHeight: 1, fontWeight: 300, color: C.orange }}>{r.letter}</span>
                <span className="font-serif" style={{ flex: 1, fontSize: 16, lineHeight: 1, color: C.ink, whiteSpace: "nowrap" }}>{r.name}</span>
                {Number.isFinite(r.web) && (
                  <span className="font-sans" style={{ fontSize: 14, lineHeight: 1, fontWeight: 700, color: C.ink, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap", position: "relative", top: 1 }}>Slide {r.web}</span>
                )}
              </span>
            </span>
          ) : (
            <>
              <span className="font-serif" style={abs(0, rowH / 2 - 22, { fontSize: 36, lineHeight: 1, fontWeight: 300, color: C.orange })}>
                {r.letter}
              </span>
              <span className="font-serif" style={abs(80, rowH / 2 - (r.topic ? 22 : 12), { fontSize: 21, lineHeight: 1.1, color: C.ink, whiteSpace: "nowrap" })}>
                {r.name}
              </span>
              {r.topic && (
                <span className="font-sans" style={abs(80, rowH / 2 + 4, { fontSize: 13.5, fontWeight: 600, color: C.deep, whiteSpace: "nowrap" })}>
                  {r.topic}
                </span>
              )}
              {Number.isFinite(r.web) && (
                <span className="font-sans" style={abs(456, rowH / 2 - 11, { width: 120, textAlign: "right", fontSize: 16, fontWeight: 700, color: C.ink, fontVariantNumeric: "tabular-nums" })}>
                  Slide {r.web}
                </span>
              )}
            </>
          )}
        </button>
      ))}
      <Footer n={slide.n} />
    </Frame>
  );
}

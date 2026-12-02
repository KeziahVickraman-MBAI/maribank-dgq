/**
 * Draws one slide from data/deck.json (made by scripts/pptx-to-deck.py).
 * 1 inch = 96 px, 1 pt = 4/3 px, so the 13.333" x 7.5" slide is 1280 x 720.
 */
import type { CSSProperties, ReactNode } from "react";
import { SectionHeader } from "./SectionHeader";
import type { DeckChart, DeckElement, DeckPara, DeckSlide, DeckTable, DeckText } from "./types";

const IN = 96;
const PT = 4 / 3;
const px = (inches: number) => inches * IN;

/**
 * The deck was laid out in Cambria / Calibri; the web deck uses Fraunces / Figtree (the fonts of the group's PDF).
 * Both run wider, so each is drawn at the size that gives the same line length, and lines break where the deck's do.
 */
export const FONT_SCALE = { serif: 0.945, sans: 0.91 } as const;
const fontPx = (pt: number, font?: "serif" | "sans") => pt * PT * FONT_SCALE[font === "serif" ? "serif" : "sans"];

function rgba(hex: string | null | undefined, alpha = 1) {
  if (!hex) return "transparent";
  if (alpha >= 1) return hex;
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${alpha})`;
}

export function PptxSlide({ slide, children }: { slide: DeckSlide; children?: ReactNode }) {
  return (
    <div className="relative overflow-hidden" style={{ width: 1280, height: 720, background: slide.bg, lineHeight: 1.2 }}>
      {slide.elements.map((el, i) => (
        <div key={i} className="deck-el" data-hidden={el._hidden ? "" : undefined}>
          <Element el={el} n={slide.n} />
        </div>
      ))}
      {children}
    </div>
  );
}

/** The section header at (0.6", 0.32"): an 18 pt serif number or letter then a 12 pt sans label, both orange. */
function headerOf(el: DeckElement): { num: string; label: string } | null {
  if (el.t !== "shape" || !el.text || Math.abs(el.x - 0.6) > 0.01 || Math.abs(el.y - 0.32) > 0.01) return null;
  const runs = el.text.paras.flatMap((p) => p.runs);
  if (runs.length !== 2 || runs[0].sz !== 18 || runs[1].sz !== 12 || !runs[1].text?.trim()) return null;
  return { num: (runs[0].text ?? "").trim(), label: runs[1].text.trim() };
}

export function Element({ el, n }: { el: DeckElement; n: number }) {
  const header = headerOf(el);
  if (header) return <SectionHeader num={header.num} label={header.label} />;
  const box: CSSProperties = { position: "absolute", left: px(el.x), top: px(el.y), width: px(el.w), height: px(el.h) };
  if (el.t === "pic") {
    const radius = el.geom === "ellipse" ? "50%" : el.geom === "roundRect" ? px((el.adj ?? 0.16667) * Math.min(el.w, el.h)) : 0;
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={el.src} alt={el.alt || ""} draggable={false} style={{ ...box, objectFit: "fill", borderRadius: radius }} />;
  }
  if (el.t === "table") return <Table el={el} />;
  if (el.t === "chart") return <Chart el={el} />;

  // shapes
  const { geom, fill, line, text } = el;
  if (geom === "line" || geom === "triangle" || geom === "rtTriangle") {
    return (
      <div style={box}>
        <SvgShape el={el} />
        {text && <TextBody text={text} n={n} />}
      </div>
    );
  }
  const lw = line ? Math.max(0.75, line.w * PT) : 0;
  const style: CSSProperties = {
    ...box,
    background: fill ? rgba(fill.color, fill.alpha) : undefined,
    border: line ? `${lw}px ${line.dash === "solid" ? "solid" : line.dash.includes("Dot") || line.dash === "dot" ? "dotted" : "dashed"} ${rgba(line.color, line.alpha)}` : undefined,
    borderRadius: geom === "ellipse" ? "50%" : geom === "roundRect" ? px((el.adj ?? 0.16667) * Math.min(el.w, el.h)) : undefined,
    transform: el.rot ? `rotate(${el.rot}deg)` : undefined,
  };
  return <div style={style}>{text && <TextBody text={text} n={n} inset={lw} />}</div>;
}

function SvgShape({ el }: { el: Extract<DeckElement, { t: "shape" }> }) {
  const w = px(el.w);
  const h = px(el.h);
  const stroke = el.line ? rgba(el.line.color, el.line.alpha) : "none";
  const sw = el.line ? el.line.w * PT : 0;
  const fill = el.fill ? rgba(el.fill.color, el.fill.alpha) : "none";
  const flip = `${el.flipH ? `translate(${w} 0) scale(-1 1)` : ""} ${el.flipV ? `translate(0 ${h}) scale(1 -1)` : ""}`;
  let shape: ReactNode = null;
  if (el.geom === "line") {
    const id = `m${Math.round(el.x * 1000)}${Math.round(el.y * 1000)}`;
    shape = (
      <>
        <defs>
          <marker id={`${id}t`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="4" markerHeight="4" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 Z" fill={stroke} />
          </marker>
        </defs>
        <line
          x1={0}
          y1={0}
          x2={w}
          y2={h}
          stroke={stroke}
          strokeWidth={sw}
          strokeDasharray={el.line?.dash && el.line.dash !== "solid" ? `${sw * 3} ${sw * 2}` : undefined}
          markerEnd={el.line?.tail ? `url(#${id}t)` : undefined}
          markerStart={el.line?.head ? `url(#${id}t)` : undefined}
        />
      </>
    );
  } else if (el.geom === "triangle") {
    const ax = (el.adj ?? 0.5) * w;
    shape = <polygon points={`${ax},0 ${w},${h} 0,${h}`} fill={fill} stroke={stroke} strokeWidth={sw} />;
  } else {
    shape = <polygon points={`0,0 ${w},${h} 0,${h}`} fill={fill} stroke={stroke} strokeWidth={sw} />;
  }
  return (
    <svg width={Math.max(w, 1)} height={Math.max(h, 1)} className="absolute left-0 top-0 overflow-visible">
      <g transform={flip}>{shape}</g>
    </svg>
  );
}

export function TextBody({ text, n, inset = 0 }: { text: DeckText; n: number; inset?: number }) {
  const [l, t, r, b] = text.ins;
  return (
    <div
      className="absolute flex flex-col"
      style={{
        inset: -inset,
        padding: `${px(t)}px ${px(r)}px ${px(b)}px ${px(l)}px`,
        justifyContent: text.anchor === "ctr" ? "center" : text.anchor === "b" ? "flex-end" : "flex-start",
      }}
    >
      <div>
        {text.paras.map((p, i) => (
          <Para key={i} p={p} n={n} />
        ))}
      </div>
    </div>
  );
}

function Para({ p, n }: { p: DeckPara; n: number }) {
  const first = p.runs.find((r) => !r.br && (r.text || r.field));
  const size = fontPx(first?.sz ?? 12, first?.font);
  const style: CSSProperties = {
    textAlign: p.algn === "ctr" ? "center" : p.algn === "r" ? "right" : p.algn === "just" ? "justify" : "left",
    paddingLeft: px(p.marL),
    textIndent: p.bullet ? 0 : px(p.indent),
    marginTop: p.spcBef ? p.spcBef * PT : 0,
    marginBottom: p.spcAft ? p.spcAft * PT : 0,
    lineHeight: p.lnSpc ? 1.2 * p.lnSpc : 1.2,
    position: "relative",
    minHeight: size * 1.2,
    whiteSpace: "pre-wrap",
  };
  return (
    <p style={style}>
      {p.bullet && first && (
        <span
          className={first.font === "serif" ? "font-serif" : "font-sans"}
          style={{ position: "absolute", left: px(p.marL + p.indent), fontSize: size, color: first.color }}
        >
          {p.bullet}
        </span>
      )}
      {p.runs.map((r, i) =>
        r.br ? (
          <br key={i} />
        ) : (
          <span
            key={i}
            className={r.font === "serif" ? "font-serif" : "font-sans"}
            style={{
              fontSize: fontPx(r.sz, r.font),
              fontWeight: r.b ? 600 : 400,
              fontStyle: r.i ? "italic" : "normal",
              textDecoration: r.u ? "underline" : undefined,
              color: r.color,
              letterSpacing: r.spc ? r.spc * PT : undefined,
              verticalAlign: r.baseline ? `${r.baseline}%` : undefined,
            }}
          >
            {r.field === "slidenum" ? n : r.text}
          </span>
        ),
      )}
    </p>
  );
}

function Table({ el }: { el: DeckTable }) {
  const border = (b?: { w: number; color: string | null }) => (b ? `${Math.max(0.75, b.w * PT)}px solid ${b.color}` : "none");
  return (
    <table
      style={{ position: "absolute", left: px(el.x), top: px(el.y), width: px(el.cols.reduce((a, b) => a + b, 0)), tableLayout: "fixed", borderCollapse: "collapse" }}
    >
      <colgroup>
        {el.cols.map((w, i) => (
          <col key={i} style={{ width: px(w) }} />
        ))}
      </colgroup>
      <tbody>
        {el.rows.map((row, ri) => (
          <tr key={ri} style={{ height: px(row.h) }}>
            {row.cells.map((c, ci) =>
              c.hMerge || c.vMerge ? null : (
                <td
                  key={ci}
                  colSpan={c.span}
                  rowSpan={c.rowSpan}
                  style={{
                    background: c.fill ?? undefined,
                    borderLeft: border(c.borders.L),
                    borderRight: border(c.borders.R),
                    borderTop: border(c.borders.T),
                    borderBottom: border(c.borders.B),
                    verticalAlign: c.text?.anchor === "ctr" ? "middle" : c.text?.anchor === "b" ? "bottom" : "top",
                    padding: c.text ? `${px(c.text.ins[1])}px ${px(c.text.ins[2])}px ${px(c.text.ins[3])}px ${px(c.text.ins[0])}px` : 0,
                  }}
                >
                  {c.text?.paras.map((p, i) => (
                    <Para key={i} p={p} n={0} />
                  ))}
                </td>
              ),
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** Clustered column chart, styled as in the deck: no value axis, labels outside the bar ends, category axis at zero. */
function Chart({ el }: { el: DeckChart }) {
  const W = px(el.w);
  const H = px(el.h);
  // plot area measured from PowerPoint's render of this chart
  const top = 70;
  const bottom = H - 56;
  const max = niceMax(Math.max(...el.vals, 0));
  const min = el.min ?? Math.min(0, ...el.vals);
  const y = (v: number) => top + ((max - v) / (max - min)) * (bottom - top);
  const left = 44;
  const right = W - 15;
  const slot = (right - left) / el.vals.length;
  const barW = slot / (1 + el.gap / 100);
  return (
    <svg className="absolute font-sans" style={{ left: px(el.x), top: px(el.y) }} width={W} height={H}>
      <text x={W / 2} y={28} textAnchor="middle" fontSize={fontPx(12)} fill="#2B2420">
        {el.title}
      </text>
      {el.vals.map((v, i) => {
        const cx = left + slot * i + slot / 2;
        const y0 = y(0);
        const yv = y(v);
        return (
          <g key={i}>
            <rect x={cx - barW / 2} y={Math.min(y0, yv)} width={barW} height={Math.max(1, Math.abs(yv - y0))} fill={el.colors[i] ?? "#FF6100"} />
            <text x={cx} y={v >= 0 ? yv - 8 : yv + 8 + fontPx(13) * 0.8} textAnchor="middle" fontSize={fontPx(13)} fill="#2B2420">
              {`${Math.round(v)}${el.suffix}`}
            </text>
          </g>
        );
      })}
      <line x1={left} x2={right} y1={y(0)} y2={y(0)} stroke="#888888" strokeWidth={1.33} />
      {el.vals.map((_, i) => (
        <line key={i} x1={left + slot * i} x2={left + slot * i} y1={y(0)} y2={y(0) + 5} stroke="#888888" strokeWidth={1.33} />
      ))}
      <line x1={right} x2={right} y1={y(0)} y2={y(0) + 5} stroke="#888888" strokeWidth={1.33} />
      {el.cats.map((c, i) => (
        <foreignObject key={i} x={left + slot * i} y={bottom + 12} width={slot} height={50}>
          <div style={{ fontSize: fontPx(11), color: "#2B2420", textAlign: "center", lineHeight: 1.2 }}>{c}</div>
        </foreignObject>
      ))}
    </svg>
  );
}

function niceMax(v: number) {
  if (v <= 0) return 0;
  const step = 15;
  return Math.ceil(v / step) * step;
}

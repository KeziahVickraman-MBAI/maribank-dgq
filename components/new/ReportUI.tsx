"use client";

/**
 * Small building blocks for the report-aligned slides (components/new/Report.tsx, ReportDQ.tsx): a grid table in the
 * deck's style, status tags and a clickable "go to slide" chip. Everything is drawn in px on the 1280 x 720 slide.
 */
import type { CSSProperties, ReactNode } from "react";
import { T, abs } from "./ui";

/** Content starts here: a two-line title ends near y = 150. */
export const TOP = 164;
/** Content must end here on slides with "See more" chips (they sit at y = 650). */
export const END = 640;

export interface Col {
  h: string;
  w: number;
}

/** A table: peach header, one line under each row. Cells are nodes; `bold` makes the first column bold. */
export function Table({
  x,
  y,
  w,
  cols,
  rows,
  fs = 12.5,
  headH = 28,
  pad = "6px 10px",
  rowBg,
  rowStyle,
  boldFirst = true,
  style,
}: {
  x: number;
  y: number;
  w: number;
  cols: Col[];
  rows: ReactNode[][];
  fs?: number;
  headH?: number;
  pad?: string;
  rowBg?: (i: number) => string | undefined;
  rowStyle?: (i: number) => CSSProperties | undefined;
  boldFirst?: boolean;
  style?: CSSProperties;
}) {
  const tpl = cols.map((c) => `${c.w}fr`).join(" ");
  return (
    <div className="font-sans" style={{ ...abs(x, y, w), border: `1px solid ${T.line}`, borderRadius: 10, overflow: "hidden", background: T.white, ...style }}>
      <div style={{ display: "grid", gridTemplateColumns: tpl, background: T.peach, minHeight: headH, alignItems: "center" }}>
        {cols.map((c) => (
          <div key={c.h} style={{ padding: "0 10px", fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: T.deep, lineHeight: 1.15 }}>
            {c.h}
          </div>
        ))}
      </div>
      {rows.map((r, i) => (
        <div key={i} style={{ display: "grid", gridTemplateColumns: tpl, borderTop: `1px solid ${T.line}`, background: rowBg?.(i), ...rowStyle?.(i) }}>
          {r.map((cell, j) => (
            <div key={j} style={{ padding: pad, fontSize: fs, lineHeight: 1.28, fontWeight: boldFirst && j === 0 ? 700 : 400, color: T.ink, display: "flex", flexDirection: "column", justifyContent: "center", gap: 3 }}>
              {cell}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

type Tone = "green" | "amber" | "red" | "sand" | "peach";
const TONES: Record<Tone, { bg: string; fg: string; bd: string }> = {
  green: { bg: T.green.bg, fg: T.green.text, bd: T.green.edge },
  amber: { bg: T.amber.bg, fg: T.amber.text, bd: T.amber.edge },
  red: { bg: T.red.bg, fg: T.red.text, bd: T.red.edge },
  sand: { bg: T.sand, fg: T.ink, bd: T.sand },
  peach: { bg: T.peach, fg: T.deep, bd: "#FFD2B8" },
};
export function Tag({ tone, children, style }: { tone: Tone; children: ReactNode; style?: CSSProperties }) {
  const c = TONES[tone];
  return (
    <span className="font-sans" style={{ display: "inline-block", alignSelf: "flex-start", fontSize: 12, fontWeight: 700, lineHeight: "18px", padding: "0 8px", borderRadius: 999, background: c.bg, color: c.fg, border: `1px solid ${c.bd}`, whiteSpace: "nowrap", ...style }}>
      {children}
    </span>
  );
}

/** A chip that goes to another slide; the slide number is shown next to the label. */
export function GoChip({ label, n, onClick, dark = false }: { label: string; n: number; onClick: () => void; dark?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="font-sans"
      style={{ all: "unset", cursor: "pointer", boxSizing: "border-box", display: "inline-flex", alignItems: "center", gap: 7, fontSize: 13, fontWeight: 600, lineHeight: "26px", padding: "0 6px 0 12px", borderRadius: 999, background: dark ? T.ink : T.white, color: dark ? T.white : T.ink, border: `1px solid ${dark ? T.ink : "#FFD2B8"}`, whiteSpace: "nowrap" }}
    >
      {label}
      <span style={{ fontSize: 12, fontWeight: 700, lineHeight: "18px", padding: "0 7px", borderRadius: 999, background: T.peach, color: T.deep }}>{n}</span>
    </button>
  );
}

/** A plain text block, absolutely placed. */
export function Txt({ x, y, w, h, children, size = 13, color = T.ink, weight = 400, style, italic = false }: { x: number; y: number; w: number; h?: number; children: ReactNode; size?: number; color?: string; weight?: number; style?: CSSProperties; italic?: boolean }) {
  return (
    <div className="font-sans" style={{ ...abs(x, y, w, h), fontSize: size, lineHeight: 1.3, color, fontWeight: weight, fontStyle: italic ? "italic" : "normal", ...style }}>
      {children}
    </div>
  );
}

/** An arrow between boxes. */
export const Arrow = ({ style }: { style?: CSSProperties }) => (
  <span className="font-serif" style={{ color: T.orange, fontSize: 22, lineHeight: 1, ...style }}>→</span>
);

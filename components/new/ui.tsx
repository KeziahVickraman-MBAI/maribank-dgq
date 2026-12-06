"use client";

/**
 * Shared pieces for the NEW slides. Everything is drawn on the 1280 x 720 slide in px; no text is smaller than 12 px.
 * Colours and fonts are the deck's (globals.css): ink, orange, peach, cream, line, muted, with Fraunces / Figtree.
 */
import type { CSSProperties, ReactNode } from "react";
import { SceneSlide } from "@/components/scene/frame";

export const T = {
  ink: "#2B2420",
  orange: "#FF6100",
  deep: "#C74400",
  peach: "#FFE9DD",
  cream: "#F7F4F1",
  sand: "#EADFD6",
  line: "#E3D9D1",
  muted: "#6F665F",
  white: "#FFFFFF",
  // data quality status colours: text, tint, border
  green: { text: "#1F6B49", bg: "#E2F1E8", edge: "#2E7D5B" },
  amber: { text: "#7A5200", bg: "#FCEFC7", edge: "#D9A21B" },
  red: { text: "#A8231B", bg: "#FADBD6", edge: "#C8372D" },
} as const;

export const X0 = 57.6; // left edge of the content (0.6")
export const CW = 1164.8; // content width (12.1")
export const BOTTOM = 664; // keep clear of the footer at 7.05"

export interface NewProps {
  n: number; // page number in the web deck
  num: string; // section number or appendix letter
  label: string;
  /** The course concepts this slide applies, shown top right on the main slides. */
  concept?: string;
  title: string;
  step: number;
  run: number;
  active: boolean;
  setStep: (s: number) => void;
  /** The methodology step, management question and deliverable (main slides only), drawn in the footer. */
  guide?: { step: string; ask: string; out?: string };
}

/** The frame every NEW slide sits in: section header, one-line takeaway title, footer. */
export function Frame({ p, children }: { p: NewProps; children: ReactNode }) {
  return (
    <SceneSlide num={p.num} label={p.label} title={p.title} page={p.n} concept={p.concept} guide={p.guide}>
      {children}
    </SceneSlide>
  );
}

export const abs = (x: number, y: number, w?: number, h?: number, extra?: CSSProperties): CSSProperties => ({ position: "absolute", left: x, top: y, width: w, height: h, ...extra });

/** Small-caps orange label. */
export function Label({ children, color = T.deep, style }: { children: ReactNode; color?: string; style?: CSSProperties }) {
  return (
    <div className="font-sans" style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color, lineHeight: 1.2, ...style }}>
      {children}
    </div>
  );
}

type Tone = "cde" | "rule" | "ref" | "plain" | "dark";
const CHIP: Record<Tone, { bg: string; fg: string; bd: string }> = {
  cde: { bg: T.peach, fg: T.deep, bd: "#FFD2B8" },
  rule: { bg: T.white, fg: T.ink, bd: T.line },
  ref: { bg: T.sand, fg: T.ink, bd: T.sand },
  plain: { bg: T.cream, fg: T.ink, bd: T.line },
  dark: { bg: T.ink, fg: T.white, bd: T.ink },
};
/** CDE id (peach), rule id (white), reference data (sand). */
export function Chip({ children, tone = "cde", style, title }: { children: ReactNode; tone?: Tone; style?: CSSProperties; title?: string }) {
  const c = CHIP[tone];
  return (
    <span title={title} className="font-sans" style={{ display: "inline-block", fontSize: 12, fontWeight: 700, lineHeight: "18px", padding: "0 7px", borderRadius: 999, background: c.bg, color: c.fg, border: `1px solid ${c.bd}`, whiteSpace: "nowrap", ...style }}>
      {children}
    </span>
  );
}

/** Numbered criterion badge: orange ring, as in the report's figures. */
export function Badge({ n, size = 18, fill = false }: { n: number; size?: number; fill?: boolean }) {
  return (
    <span
      className="font-sans"
      style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: size, height: size, borderRadius: "50%", fontSize: 12, fontWeight: 700, lineHeight: 1, border: `1.5px solid ${T.orange}`, color: fill ? T.white : T.deep, background: fill ? T.orange : T.white, flexShrink: 0 }}
    >
      {n}
    </span>
  );
}

export function Pill({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <span className="font-sans" style={{ display: "inline-block", fontSize: 12, fontWeight: 600, lineHeight: "18px", padding: "0 9px", borderRadius: 999, background: T.peach, color: T.deep, whiteSpace: "nowrap", ...style }}>
      {children}
    </span>
  );
}

export function Card({ children, style, tone = "white", dashed = false, className = "", onClick }: { children: ReactNode; style?: CSSProperties; tone?: "white" | "cream" | "peach" | "sand" | "dark"; dashed?: boolean; className?: string; onClick?: () => void }) {
  const bg = { white: T.white, cream: T.cream, peach: T.peach, sand: T.sand, dark: T.ink }[tone];
  return (
    <div
      className={className}
      onClick={onClick}
      style={{ background: bg, color: tone === "dark" ? T.white : T.ink, borderRadius: 10, border: dashed ? `1.5px dashed ${T.muted}` : tone === "white" ? `1px solid ${T.line}` : "1px solid transparent", boxSizing: "border-box", ...style }}
    >
      {children}
    </div>
  );
}

/** Status words with their colours. */
export const STATUS_STYLE = { green: T.green, amber: T.amber, red: T.red } as const;
export function StatusTag({ s }: { s: "green" | "amber" | "red" }) {
  const c = STATUS_STYLE[s];
  return (
    <span className="font-sans" style={{ display: "inline-block", fontSize: 12, fontWeight: 700, lineHeight: "18px", padding: "0 8px", borderRadius: 999, background: c.bg, color: c.text, border: `1px solid ${c.edge}`, textTransform: "capitalize" }}>
      {s}
    </span>
  );
}

/** The dark "key insight" bar. */
export function InsightBar({ children, style, label = "Key insight" }: { children: ReactNode; style?: CSSProperties; label?: string }) {
  return (
    <div style={{ background: T.ink, borderRadius: 10, display: "flex", alignItems: "center", gap: 18, padding: "0 22px", boxSizing: "border-box", ...style }}>
      {label ? <Label color={T.orange} style={{ whiteSpace: "nowrap" }}>{label}</Label> : null}
      <div className="font-serif" style={{ fontSize: 16, lineHeight: 1.3, fontStyle: "italic", color: T.white }}>
        {children}
      </div>
    </div>
  );
}

/** Shield marker for a control gate. */
export function Gate({ n, size = 26 }: { n: 1 | 2; size?: number }) {
  return (
    <span title={`Gate ${n}`} className="font-sans" style={{ position: "relative", display: "inline-flex", width: size, height: size + 3, alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <svg width={size} height={size + 3} viewBox="0 0 24 27" aria-hidden style={{ position: "absolute", inset: 0 }}>
        <path d="M12 1.5 L22 5 V13 C22 19.2 17.6 23.6 12 25.5 C6.4 23.6 2 19.2 2 13 V5 Z" fill={T.orange} stroke={T.orange} strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
      <span style={{ position: "relative", fontSize: 12, fontWeight: 800, color: T.white, lineHeight: 1, marginTop: -2 }}>{n}</span>
    </span>
  );
}

export const tierBorder = (tier: 1 | 2) => (tier === 1 ? T.orange : T.sand);

/** Scrollable area for long tables: sticky header cells use the `.sticky-th` class. */
export function Scroll({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div data-scroll style={{ overflowY: "auto", overflowX: "hidden", ...style }}>
      {children}
    </div>
  );
}

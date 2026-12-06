/**
 * Slide frame for the scenes, matching the deck: 1280 x 720 px = 13.333" x 7.5" (1" = 96 px, 1 pt = 4/3 px).
 * Section label at (0.6", 0.32"), title at (0.6", 0.72"), footer and page number at y 7.05".
 */
import type { CSSProperties, ReactNode } from "react";
import { Route } from "lucide-react";
import { DeckFooter } from "@/components/deck/DeckFooter";
import { SectionHeader } from "@/components/deck/SectionHeader";

export const IN = 96;
export const pt = (n: number) => (n * 4) / 3;

export function SceneSlide({ num, label, title, page, guide, children }: { num: string; label: string; title: string; page: number; concept?: string; guide?: { step: string; ask: string; out?: string }; children: ReactNode }) {
  const step = guide?.step.match(/^Step (\d)/)?.[1];
  return (
    <div className="relative overflow-hidden bg-white text-ink" style={{ width: 1280, height: 720, lineHeight: 1.2 }}>
      <SectionHeader num={num} label={label} />
      {step && <StepIndicator n={step} />}
      <div className="absolute font-serif text-ink" style={{ left: 0.6 * IN, top: 0.72 * IN, width: 12.1 * IN, fontSize: pt(28), lineHeight: 1.17 }}>
        {title}
      </div>
      {children}
      <DeckFooter page={page} />
    </div>
  );
}

/** The methodology step, small and quiet at the top right, level with the section header: a route icon and "03 / 07". */
function StepIndicator({ n }: { n: string }) {
  return (
    <div
      aria-label={`Methodology step ${n} of 7`}
      style={{ position: "absolute", right: 1280 - 12.73 * IN, top: 0.32 * IN + 3, height: 0.36 * IN, display: "flex", alignItems: "center", gap: 7, color: "#F0894A", lineHeight: 1 }}
    >
      <Route size={15} strokeWidth={1.8} aria-hidden />
      <span className="font-sans" style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.06em", fontVariantNumeric: "tabular-nums" }}>
        {n.padStart(2, "0")}
        <span style={{ color: "#E5B595", fontWeight: 500 }}> / 07</span>
      </span>
    </div>
  );
}

/** Absolutely positioned box in inches. */
export function At({ x, y, w, h, children, className = "", style }: { x: number; y: number; w?: number; h?: number; children?: ReactNode; className?: string; style?: CSSProperties }) {
  return (
    <div className={`absolute ${className}`} style={{ left: x * IN, top: y * IN, width: w != null ? w * IN : undefined, height: h != null ? h * IN : undefined, ...style }}>
      {children}
    </div>
  );
}

/** Small caps label: sans bold, uppercase, orange, wide spacing (deck: 11 pt, spc 100). */
export function Caps({ children, className = "", color = "text-orange" }: { children: ReactNode; className?: string; color?: string }) {
  return (
    <div className={`font-sans font-bold uppercase ${color} ${className}`} style={{ fontSize: pt(11), letterSpacing: pt(1) }}>
      {children}
    </div>
  );
}

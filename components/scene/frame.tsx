/**
 * Slide frame for the scenes, matching the deck: 1280 x 720 px = 13.333" x 7.5" (1" = 96 px, 1 pt = 4/3 px).
 * Section label at (0.6", 0.32"), title at (0.6", 0.72"), footer and page number at y 7.05".
 */
import type { CSSProperties, ReactNode } from "react";
import { DeckFooter } from "@/components/deck/DeckFooter";
import { SectionHeader } from "@/components/deck/SectionHeader";

export const IN = 96;
export const pt = (n: number) => (n * 4) / 3;

export function SceneSlide({ num, label, title, page, concept, guide, children }: { num: string; label: string; title: string; page: number; concept?: string; guide?: { step: string; ask: string; out?: string }; children: ReactNode }) {
  return (
    <div className="relative overflow-hidden bg-white text-ink" style={{ width: 1280, height: 720, lineHeight: 1.2 }}>
      <SectionHeader num={num} label={label} />
      {concept ? (
        <div className="absolute font-sans" style={{ right: 0.6 * IN, top: 0.32 * IN + 1, textAlign: "right", lineHeight: 1.3, whiteSpace: "nowrap" }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#6F665F" }}>Concepts applied</div>
          <div style={{ fontSize: 13, fontWeight: 600, color: "#2B2420" }}>{concept}</div>
        </div>
      ) : null}
      <div className="absolute font-serif text-ink" style={{ left: 0.6 * IN, top: 0.72 * IN, width: 12.1 * IN, fontSize: pt(28), lineHeight: 1.17 }}>
        {title}
      </div>
      {children}
      {guide ? (
        <div className="absolute font-sans" style={{ left: 3.45 * IN, right: 1.05 * IN, top: 7.05 * IN, height: 0.3 * IN, display: "flex", alignItems: "center", gap: 10, fontSize: 12, lineHeight: 1.2, color: "#6F665F", whiteSpace: "nowrap" }}>
          <span style={{ fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#FFFFFF", background: "#FF6100", borderRadius: 999, padding: "1px 8px" }}>{guide.step}</span>
          <span style={{ fontWeight: 600, color: "#2B2420", overflow: "hidden", textOverflow: "ellipsis" }}>{guide.ask}</span>
          {guide.out ? (
            <span style={{ marginLeft: "auto", overflow: "hidden", textOverflow: "ellipsis" }}>
              <b style={{ fontWeight: 700, color: "#C74400" }}>Deliverable</b> {guide.out}
            </span>
          ) : null}
        </div>
      ) : null}
      <DeckFooter page={page} />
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

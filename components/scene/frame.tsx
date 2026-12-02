/**
 * Slide frame for the scenes, matching the deck: 1280 x 720 px = 13.333" x 7.5" (1" = 96 px, 1 pt = 4/3 px).
 * Section label at (0.6", 0.32"), title at (0.6", 0.72"), footer and page number at y 7.05".
 */
import type { CSSProperties, ReactNode } from "react";

export const IN = 96;
export const pt = (n: number) => (n * 4) / 3;

export function SceneSlide({ num, label, title, page, children }: { num: string; label: string; title: string; page: number; children: ReactNode }) {
  return (
    <div className="relative overflow-hidden bg-white text-ink" style={{ width: 1280, height: 720, lineHeight: 1.2 }}>
      <div className="absolute" style={{ left: 0.6 * IN, top: 0.32 * IN, width: 9 * IN, height: 0.36 * IN }}>
        <span className="whitespace-pre font-serif text-orange" style={{ fontSize: pt(18) }}>{`${num}  `}</span>
        <span className="font-sans font-bold text-orange" style={{ fontSize: pt(12) }}>
          {label}
        </span>
      </div>
      <div className="absolute font-serif text-ink" style={{ left: 0.6 * IN, top: 0.72 * IN, width: 12.1 * IN, fontSize: pt(28), lineHeight: 1.17 }}>
        {title}
      </div>
      {children}
      <div className="absolute flex items-center whitespace-pre font-sans text-muted" style={{ left: 0.6 * IN, top: 7.05 * IN, height: 0.3 * IN, fontSize: pt(10) }}>
        {"Banking on good data  ·  Group G  ·  ACCT673"}
      </div>
      <div className="absolute flex items-center justify-end font-sans text-muted" style={{ left: 12.2 * IN, top: 7.05 * IN, width: 0.6 * IN, height: 0.3 * IN, fontSize: pt(10) }}>
        {page}
      </div>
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

/** Small caps label: Calibri bold, uppercase, orange, wide spacing (deck: 11 pt, spc 100). */
export function Caps({ children, className = "", color = "text-orange" }: { children: ReactNode; className?: string; color?: string }) {
  return (
    <div className={`font-sans font-bold uppercase ${color} ${className}`} style={{ fontSize: pt(11), letterSpacing: pt(1) }}>
      {children}
    </div>
  );
}

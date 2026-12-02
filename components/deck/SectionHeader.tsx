/**
 * The section header every web slide shares: number or appendix letter (serif) and section label (sans bold),
 * both orange, in the 9" x 0.36" slot at (0.6", 0.32") on the 1280 x 720 slide. Sizes are fixed px (not run
 * through FONT_SCALE) so a header looks the same whether the slide is a deck slide, a scene or a cover.
 */
const IN = 96;

export const HEADER_ORANGE = "#FF6100";

export function SectionHeader({ num, label }: { num?: string; label: string }) {
  return (
    <div
      style={{ position: "absolute", left: 0.6 * IN, top: 0.32 * IN, width: 9 * IN, height: 0.36 * IN, display: "flex", alignItems: "center", color: HEADER_ORANGE, lineHeight: 1.2 }}
    >
      <div style={{ display: "flex", alignItems: "baseline", gap: 12, whiteSpace: "pre" }}>
        {num && (
          <span className="font-serif" style={{ fontSize: 24, fontWeight: 400 }}>
            {num}
          </span>
        )}
        <span className="font-sans" style={{ fontSize: 16, fontWeight: 700 }}>
          {label}
        </span>
      </div>
    </div>
  );
}

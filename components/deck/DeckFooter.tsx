/**
 * The footer every slide shares, drawn exactly as the .pptx footer is drawn by PptxSlide: the deck line at
 * (0.6", 7.05"), 7" x 0.3", and the page number right-aligned in (12.2", 7.05"), 0.6" x 0.3" with a 0.1" inset,
 * both 10 pt sans in muted brown. Scenes and the slides in components/slides use this so they match the rest.
 */
import { FONT_SCALE } from "./PptxSlide";

export const FOOTER_TEXT = "Banking on good data  ·  Group G  ·  ACCT673";

const IN = 96;
const size = 10 * (4 / 3) * FONT_SCALE.sans;
const box = { position: "absolute", top: 7.05 * IN, height: 0.3 * IN, display: "flex", alignItems: "center", fontSize: size, lineHeight: 1.2, color: "#6F665F" } as const;

export function DeckFooter({ page, text = FOOTER_TEXT }: { page: number; text?: string | null }) {
  return (
    <>
      {text && (
        <div className="font-sans" style={{ ...box, left: 0.6 * IN, width: 7 * IN, whiteSpace: "pre" }}>
          {text}
        </div>
      )}
      <div className="font-sans" style={{ ...box, left: 12.2 * IN, width: 0.6 * IN, padding: `0 ${0.1 * IN}px`, boxSizing: "border-box", justifyContent: "flex-end" }}>
        {page}
      </div>
    </>
  );
}

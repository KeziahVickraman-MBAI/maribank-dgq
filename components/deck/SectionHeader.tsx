/**
 * The section header every web slide shares: number or appendix letter (serif) and section label (sans bold),
 * both orange, in the 9" x 0.36" slot at (0.6", 0.32") on the 1280 x 720 slide. Sizes are fixed px (not run
 * through FONT_SCALE) so a header looks the same whether the slide is a deck slide, a scene or a cover.
 */
const IN = 96;

export const HEADER_ORANGE = "#FF6100";

/** Words kept lower case inside a header (they are capitalised at the start and after a colon). */
const SMALL = new Set(["a", "an", "and", "as", "at", "by", "for", "from", "in", "of", "on", "or", "the", "to", "vs", "with"]);

/**
 * Title case for every section header, so they all read the same ("Data Strategy and Financial Value"):
 * each word capitalised, small words lower case, both halves of a hyphenated word capitalised ("Cross-Sell"),
 * and words already in capitals (CDE, AI) left as they are.
 */
export function titleCase(text: string): string {
  let start = true;
  return text
    .split(/(\s+)/)
    .map((w) => {
      if (/^\s+$/.test(w) || !w) return w;
      const lead = w.match(/^[^A-Za-z0-9]*/)?.[0] ?? "";
      const core = w.slice(lead.length);
      const out =
        !start && SMALL.has(core.replace(/[^A-Za-z0-9]/g, "").toLowerCase())
          ? lead + core.toLowerCase()
          : lead + core.split("-").map((part) => (part && part === part.toLowerCase() ? part[0].toUpperCase() + part.slice(1) : part)).join("-");
      start = /:$/.test(w);
      return out;
    })
    .join("");
}

export function SectionHeader({ num, label, concept }: { num?: string; label: string; concept?: string }) {
  return (
    <>
    <div
      style={{ position: "absolute", left: 0.6 * IN, top: (concept ? 0.32 * IN - 11 : 0.32 * IN), width: 9 * IN, height: 0.36 * IN, display: "flex", alignItems: "center", color: HEADER_ORANGE, lineHeight: 1.2 }}
    >
      <div style={{ display: "flex", alignItems: "baseline", gap: 12, whiteSpace: "pre" }}>
        {num && (
          <span className="font-serif" style={{ fontSize: 24, fontWeight: 400 }}>
            {num}
          </span>
        )}
        <span className="font-sans" style={{ fontSize: 16, fontWeight: 700 }}>
          {titleCase(label)}
        </span>
      </div>
    </div>
    {concept && (
      <div className="font-sans" style={{ position: "absolute", left: 0.6 * IN, top: 0.32 * IN + 21, width: 11 * IN, fontSize: 12.5, fontWeight: 500, lineHeight: 1.2, color: "#6F665F", whiteSpace: "nowrap" }}>
        {concept}
      </div>
    )}
    </>
  );
}

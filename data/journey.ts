/**
 * The story deck's "See more" chips (slide 8 onwards). Everything is addressed by slide id (data/slideOrder.ts), never by slide number.
 */
export interface Chip {
  id: string;
  label: string;
}
/** "See more →" chips (bottom right): appendix slides, by id. */
export const SEE_MORE: Record<string, Chip[]> = {
  "new-have-gap": [
    { id: "p26", label: "Shopee data sharing checklist" },
    { id: "new-app-shopee", label: "Shopee design rules" },
  ],
  "new-08": [
    { id: "new-app-register", label: "CDE register" },
    { id: "new-app-scoring", label: "CDE scoring" },
  ],
  "new-glossary": [{ id: "new-app-register", label: "CDE register" }],
  "new-09": [
    { id: "new-app-lineage", label: "Lineage A1" },
    { id: "new-app-lineage-a2", label: "A2" },
    { id: "new-app-lineage-a3", label: "A3" },
    { id: "new-app-architecture", label: "Architecture" },
  ],
  "new-policies": [
    { id: "p21", label: "Controls and remediation" },
    { id: "new-app-shopee", label: "Shopee design rules" },
  ],
  "new-stakeholders": [{ id: "p25", label: "RACI matrix" }],
  "new-answer": [
    { id: "p20", label: "Failure scenarios" },
    { id: "new-app-remediation", label: "Remediation, red rules" },
    { id: "new-app-remediation-amber", label: "Remediation, amber rules" },
  ],
  "new-11": [
    { id: "new-app-rules", label: "All 33 rules" },
    { id: "new-app-costs", label: "Cost of the red rules" },
  ],
  "new-remediate": [
    { id: "new-app-remediation", label: "Remediation, red rules" },
    { id: "new-app-remediation-amber", label: "Remediation, amber rules" },
    { id: "p21", label: "Controls and remediation" },
  ],
};

/** Every appendix slide that a chip links to gets a "← Back to the presentation" chip. */
export const LINKED = new Set(Object.values(SEE_MORE).flatMap((cs) => cs.map((c) => c.id)));
/** Where Back goes when the slide was not reached through a chip: the first slide that links to it. */
export const FIRST_SOURCE: Record<string, string> = {};
for (const [src, cs] of Object.entries(SEE_MORE)) for (const c of cs) if (!FIRST_SOURCE[c.id]) FIRST_SOURCE[c.id] = src;

/** Small notes placed bottom left of a kept slide. */
export const NOTE: Record<string, string> = {
  "new-08": "Grouped by business domain for ownership (this slide); classified by data type to design quality rules (Data Quality Assessment).",
};

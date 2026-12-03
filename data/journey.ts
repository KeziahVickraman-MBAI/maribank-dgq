/**
 * The story deck's journey (slide 8 onwards): nine steps, which slide belongs to which step, where each tracker dot
 * jumps, and the "See more" chips. Everything is addressed by slide id (data/slideOrder.ts), never by slide number.
 */
export const STEPS = [
  { n: 1, label: "Value", name: "Know what we want and what it is worth" },
  { n: 2, label: "Data universe", name: "Map the universe of data" },
  { n: 3, label: "Have vs gap", name: "What MariBank has vs doesn't" },
  { n: 4, label: "Define", name: "Define the data" },
  { n: 5, label: "Policies", name: "Put policies in place" },
  { n: 6, label: "Culture", name: "Build the data culture" },
  { n: 7, label: "Stakeholders", name: "Name the stakeholders" },
  { n: 8, label: "Quality", name: "Profile, assess and control data quality" },
  { n: 9, label: "Remediate", name: "Remediate and prevent" },
] as const;

/** First slide of each step (dots 1 and 2 jump to slides 5 and 7, which are already done). */
export const STEP_FIRST: Record<number, string> = {
  1: "p6",
  2: "p8",
  3: "new-have-gap",
  4: "new-08",
  5: "new-policies",
  6: "new-culture",
  7: "new-stakeholders",
  8: "new-classify",
  9: "new-remediate",
};

/** Slides that carry the tracker, and their step. */
export const STEP_OF: Record<string, number> = {
  "new-have-gap": 3,
  "new-08": 4,
  "new-glossary": 4,
  "new-09": 4,
  "new-policies": 5,
  "new-culture": 6,
  "new-stakeholders": 7,
  "new-classify": 8,
  "new-10": 8,
  "new-11": 8,
  "new-remediate": 9,
};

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
  "new-08": "Grouped by business domain for ownership (this slide); classified by data type to design quality rules (Step 8).",
};

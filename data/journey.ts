/**
 * The story deck's "See more" chips (slide 8 onwards). Everything is addressed by slide id (data/slideOrder.ts), never by slide number.
 */
export interface Chip {
  id: string;
  label: string;
}
/** "See more →" chips (bottom right): appendix slides, by id. */
export const SEE_MORE: Record<string, Chip[]> = {
  "new-cde": [
    { id: "new-app-register", label: "CDE register" },
    { id: "new-app-scoring", label: "CDE scoring" },
    { id: "new-app-docs", label: "Glossary and lifecycle" },
    { id: "new-app-crd", label: "Reference data tables" },
    { id: "new-app-refdata", label: "Escalation triggers" },
  ],
  "new-arch": [
    { id: "new-app-architecture", label: "Architecture" },
    { id: "new-app-lineage", label: "Lineage A1" },
    { id: "new-app-lineage-a2", label: "A2" },
    { id: "new-app-lineage-a3", label: "A3" },
  ],
  "new-dqmethod": [{ id: "new-app-rules", label: "All 33 rules" }],
  "new-results": [
    { id: "new-app-rules", label: "All 33 rules" },
    { id: "p20", label: "Failure scenarios" },
  ],
  "new-culture": [{ id: "new-app-policies", label: "Policy areas" }],
  "new-gaps": [
    { id: "new-app-gaps", label: "Detailed gap assessment" },
    { id: "new-app-shopee", label: "Shopee design rules" },
  ],
  "new-pitfalls": [{ id: "new-app-rootcauses", label: "Root causes of all 12" }],
  "new-rootcause": [{ id: "new-app-rootcauses", label: "Root causes of all 12" }],
  "new-fix": [
    { id: "new-app-remediation", label: "Remediation, red rules" },
    { id: "new-app-remediation-amber", label: "Remediation, amber rules" },
    { id: "new-app-rootcauses", label: "Root causes of all 12" },
    { id: "p21", label: "Controls and remediation" },
  ],
  "new-gov-roles": [{ id: "p25", label: "RACI matrix" }],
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
export const NOTE: Record<string, string> = {};

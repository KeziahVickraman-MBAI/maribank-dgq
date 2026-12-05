/**
 * THE slide order for the web deck: one line per slide, top to bottom.
 *
 *   status "old"  = a slide that existed before the CDE / data quality update (a PowerPoint slide "pN" or a mockup scene "s-…").
 *   status "new"  = a slide added from the teammate's CDE and data quality work; every id starts with "new-".
 *
 * To cut later: delete the line of any slide you no longer want (the old one when its replacement is kept, or the new one
 * when it is not). `replaces` says which old slide a new one could stand in for. Nothing else needs to change.
 * Show modes in the toolbar: "all" = every line, "old only" = status old, "new only" = status new.
 *
 * `after` is the PowerPoint slide a scene or new slide belongs to; it only decides which agenda section the slide counts in.
 *
 * TODO (after cutting): renumber. The agenda, the appendix letters, the scene footers (page numbers set in
 * components/scene/meta.ts) and the "Slide N" links on the appendix divider are only right in "old only" mode while
 * both versions exist. Agenda ranges and divider links are computed, so they follow the order; scene footers are not.
 */
import type { SceneSlug } from "@/components/scene/meta";

export type OrderEntry =
  | { id: string; status: "old"; kind: "pptx"; n: number; appendix?: boolean }
  | { id: string; status: "old"; kind: "scene"; slug: SceneSlug; after: number }
  | { id: string; status: "new"; kind: "new"; after: number; replaces?: string[]; appendix?: boolean }
  | { id: string; status: "new"; kind: "clone"; src: number; after: number; replaces: string[]; appendix?: boolean };

export const ORDER: OrderEntry[] = [
  // ---- opening -------------------------------------------------------------------------------------------
  { id: "p1", status: "old", kind: "pptx", n: 1 }, // title
  { id: "p2", status: "old", kind: "pptx", n: 2 }, // agenda
  { id: "p3", status: "old", kind: "pptx", n: 3 }, // 01 introduction

  // ---- 02 our innovation -----------------------------------------------------------------------------------
  // CUT: { id: "p4", status: "old", kind: "pptx", n: 4 }, // overview ("…the same ten data elements"), replaced by new-04
  { id: "new-04", status: "new", kind: "new", after: 4, replaces: ["p4"] }, // overview, "…the same ten CDE groups"
  // MOVED to the appendix (C, below): p5, data journey, not needed in the presentation flow

  // ---- 03 data strategy and financial value ----------------------------------------------------------------
  { id: "p6", status: "old", kind: "pptx", n: 6 },
  { id: "p7", status: "old", kind: "pptx", n: 7 },
  // PARKED: { id: "p8", status: "old", kind: "pptx", n: 8 }, // data sourcing breakdown (replaced by new-inventory and new-gaps)

  // ---- report-aligned story from slide 7: three questions (final report, 5 Dec) ----------------------------
  { id: "new-approach", status: "new", kind: "new", after: 8 }, // 7: our data management approach, with Daniel
  // 04 What data do I need?
  { id: "new-req", status: "new", kind: "new", after: 8 }, // 8: Table 1
  { id: "new-inventory", status: "new", kind: "new", after: 8, replaces: ["p8"] }, // 9: Table 2
  { id: "new-gaps", status: "new", kind: "new", after: 8 }, // 10: Table 3
  // MERGED into new-gaps: { id: "new-acq" } // Table 4, how data is acquired
  { id: "new-cde", status: "new", kind: "new", after: 8 }, // 11: CDE method, owners, golden sources, tiers (Table 5)
  // MERGED into new-cde: { id: "new-cde-owners" }
  // MOVED to the appendix (new-app-docs): glossary, dictionary, register (C18), lifecycle
  // MOVED to the appendix (new-app-crd): critical reference data and computed fields
  { id: "new-arch", status: "new", kind: "new", after: 9, replaces: ["p9"] }, // 14: five layers, two gates
  // PARKED: { id: "new-flow" } // Daniel's four stages, lineage and technology; the lineage chips now sit on new-arch
  // 05 Is it good enough?
  { id: "new-dqmethod", status: "new", kind: "new", after: 10 }, // 16: method
  { id: "new-controls", status: "new", kind: "new", after: 10, replaces: ["p10"] }, // 17: thresholds and controls
  { id: "new-results", status: "new", kind: "new", after: 11, replaces: ["p11"] }, // 18: results
  { id: "new-pitfalls", status: "new", kind: "new", after: 11 }, // pitfalls ranked by consequence
  { id: "new-rootcause", status: "new", kind: "new", after: 11 }, // root causes are hypotheses
  { id: "new-fix", status: "new", kind: "new", after: 11 }, // remediation and prevention
  // PARKED (replaced by new-fix): { id: "new-remediate" }
  // 06 How do I control it, and who performs the controls?
  { id: "new-culture", status: "new", kind: "new", after: 15 },
  { id: "new-gov-lead", status: "new", kind: "new", after: 15 }, // Head of Data, who decides what
  { id: "new-gov-owners", status: "new", kind: "new", after: 15 }, // data owners and how they are chosen
  { id: "new-gov-roles", status: "new", kind: "new", after: 15, replaces: ["p15"] }, // nine roles, three lines of defence
  // MOVED to the appendix (new-app-policies): the eight policy areas. PARKED: new-stakeholders (replaced by the three new-gov slides)
  // PARKED (replaced by the report-aligned slides above): new-daniel, new-have-gap, new-08, new-glossary, new-09, new-classify, new-10, new-11

  // ---- the three components: the summary slides (CDE-aligned copies new-12 to new-14) now sit at the end of the appendix; the demos moved with them ----
  // CUT: { id: "p12", status: "old", kind: "pptx", n: 12 }, // cross-sell
  // CUT: { id: "p13", status: "old", kind: "pptx", n: 13 }, // targeting
  // CUT: { id: "p14", status: "old", kind: "pptx", n: 14 }, // customer experience

  // ---- rollout, conclusion, thank you ------------------------------------------------------------------------
  { id: "new-rollout", status: "new", kind: "new", after: 17, replaces: ["p16"] }, // phases and success criteria
  { id: "new-conclusion", status: "new", kind: "new", after: 17, replaces: ["p17"] }, // conclusion and recommendation
  // PARKED: { id: "new-answer" } // how the proposal answers project question 2; { id: "p16" }, { id: "p17" } replaced by the two slides above
  { id: "p18", status: "old", kind: "pptx", n: 18 }, // thank you

  // ---- appendix ---------------------------------------------------------------------------------------------
  { id: "p19", status: "old", kind: "pptx", n: 19 }, // appendix divider (lists the NEW appendix slides too)
  { id: "s-ecosystem", status: "old", kind: "scene", slug: "ecosystem", after: 19 }, // A
  { id: "s-business-model", status: "old", kind: "scene", slug: "business-model", after: 19 }, // B
  { id: "p5", status: "old", kind: "pptx", n: 5, appendix: true }, // C: data journey, moved out of the presentation flow
  { id: "s-valuation", status: "old", kind: "scene", slug: "valuation", after: 19 }, // D: valuation workings, linked from the valuation slide
  // PARKED (replaced by new-pitfalls and new-app-rootcauses): { id: "p20", status: "old", kind: "pptx", n: 20 }, // four failure scenarios
  { id: "p21", status: "old", kind: "pptx", n: 21 }, // controls and remediation
  { id: "p22", status: "old", kind: "pptx", n: 22 }, // CDE register (ten elements)
  { id: "p23", status: "old", kind: "pptx", n: 23 }, // all 14 DQ rules
  // CUT: { id: "p24", status: "old", kind: "pptx", n: 24 }, // "Financial assumptions behind the S$2.8m a year": old figures with no basis
  { id: "p25", status: "old", kind: "pptx", n: 25 }, // governance RACI
  { id: "p26", status: "old", kind: "pptx", n: 26 }, // Shopee data sharing
  // ---- NEW appendix slides (lettered after the existing ones) -------------------------------------------------
  { id: "new-app-register", status: "new", kind: "new", after: 26, appendix: true, replaces: ["p22"] },
  { id: "new-app-scoring", status: "new", kind: "new", after: 26, appendix: true },
  { id: "new-app-lineage", status: "new", kind: "new", after: 26, appendix: true },
  { id: "new-app-lineage-a2", status: "new", kind: "new", after: 26, appendix: true },
  { id: "new-app-lineage-a3", status: "new", kind: "new", after: 26, appendix: true },
  { id: "new-app-architecture", status: "new", kind: "new", after: 26, appendix: true }, // the five-layer view, moved off new-09
  { id: "new-app-rules", status: "new", kind: "new", after: 26, appendix: true, replaces: ["p23"] },
  // PARKED: { id: "new-app-costs" } // S$ estimates are not in the final report, which says financial scale needs controlled measurement
  { id: "new-app-rootcauses", status: "new", kind: "new", after: 26, appendix: true }, // root causes of all 12 red and amber rules (report Appendix J)
  { id: "new-app-remediation", status: "new", kind: "new", after: 26, appendix: true, replaces: ["p21"] },
  { id: "new-app-remediation-amber", status: "new", kind: "new", after: 26, appendix: true },
  { id: "new-app-policies", status: "new", kind: "new", after: 26, appendix: true }, // the eight policy areas, moved from section 06
  { id: "new-app-gaps", status: "new", kind: "new", after: 26, appendix: true }, // the full gap assessment (report Table 3, Appendix E)
  { id: "new-app-docs", status: "new", kind: "new", after: 26, appendix: true }, // glossary, dictionary, register and lifecycle, moved from section 04
  { id: "new-app-crd", status: "new", kind: "new", after: 26, appendix: true }, // the four reference tables RD01 to RD04, moved from section 04
  { id: "new-app-refdata", status: "new", kind: "new", after: 26, appendix: true },
  { id: "new-app-shopee", status: "new", kind: "new", after: 26, appendix: true, replaces: ["p26"] },
  // the three components, moved here from sections 06 to 08: each demo (unchanged) then its summary slide (CDE-aligned copy)
  { id: "s-cross-sell", status: "old", kind: "scene", slug: "cross-sell", after: 26 },
  { id: "new-12", status: "new", kind: "clone", src: 12, after: 26, appendix: true, replaces: ["p12"] },
  { id: "s-targeting", status: "old", kind: "scene", slug: "targeting", after: 26 },
  { id: "new-13", status: "new", kind: "clone", src: 13, after: 26, appendix: true, replaces: ["p13"] },
  { id: "s-customer-experience", status: "old", kind: "scene", slug: "customer-experience", after: 26 },
  { id: "new-14", status: "new", kind: "clone", src: 14, after: 26, appendix: true, replaces: ["p14"] },
];

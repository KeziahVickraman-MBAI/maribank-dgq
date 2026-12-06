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

  // ---- the presentation flow from slide 7 (final report, 5 Dec): one argument in three questions; each fact has one home slide ----
  { id: "new-approach", status: "new", kind: "new", after: 8 }, // 7: the hinge from the S$213k to the three questions, with Daniel
  // What data do I need?
  { id: "new-reqdom", status: "new", kind: "new", after: 8, replaces: ["p8"] }, // 8: requirements and data domains (Tables 1 and 2)
  { id: "new-gaps", status: "new", kind: "new", after: 8 }, // 9: gap assessment and acquisition (Tables 3 and 4)
  { id: "new-cde", status: "new", kind: "new", after: 8 }, // 10: CDEs; the only slide with owners per CDE group and golden sources
  // PARKED behind a chip on the CDE slide (new-app-docs): glossary, dictionary, register and lifecycle
  { id: "new-arch", status: "new", kind: "new", after: 9, replaces: ["p9"] }, // 12: five layers; the only slide that explains Gate 1 and Gate 2
  // Is it good enough?
  { id: "new-test", status: "new", kind: "new", after: 10, replaces: ["p10"] }, // 13: how we test (six steps, 33 rules, control vs threshold)
  { id: "new-results", status: "new", kind: "new", after: 11, replaces: ["p11"] }, // 14: what we found; the only slide with the issue counts
  { id: "new-rootcause", status: "new", kind: "new", after: 11 }, // 15: why it happens; the only slide with the MCC walk-back
  { id: "new-fix", status: "new", kind: "new", after: 11 }, // 16: how we fix it and stop it coming back
  // How do I control it, and who performs the controls?
  { id: "new-gov-lead", status: "new", kind: "new", after: 15 }, // 17: operating model, with DCAM as the maturity yardstick
  { id: "new-owners-lines", status: "new", kind: "new", after: 15, replaces: ["p15"] }, // 18: ownership, roles and the three lines of defence
  // PARKED behind chips on the ownership slide: the eight policy areas (new-app-policies) and data culture (new-app-culture)
  // PARKED (merged into the slides above): new-req and new-inventory (new-reqdom), new-dqmethod and new-controls (new-test),
  //   new-pitfalls (new-results), new-gov-owners and new-gov-roles (new-owners-lines). Their full versions are appendix slides below.
  // PARKED earlier: new-flow, new-remediate, new-stakeholders, new-daniel, new-have-gap, new-08, new-glossary, new-09, new-classify, new-10, new-11
  // CUT: p12, p13, p14 (the three component summaries; their CDE-aligned copies are at the end of the appendix)

  // ---- roadmap, conclusion, thank you ------------------------------------------------------------------------
  { id: "new-rollout", status: "new", kind: "new", after: 17, replaces: ["p16"] }, // phases and success criteria
  { id: "new-conclusion", status: "new", kind: "new", after: 17, replaces: ["p17"] }, // conclusion and recommendation
  // PARKED: { id: "new-answer" } // how the proposal answers project question 2; { id: "p16" }, { id: "p17" } replaced by the two slides above
  { id: "p18", status: "old", kind: "pptx", n: 18 }, // thank you

  // ---- appendix ---------------------------------------------------------------------------------------------
  { id: "p19", status: "old", kind: "pptx", n: 19 }, // appendix divider (lists the NEW appendix slides too)
  // REMOVED (appendix trim): { id: "s-ecosystem", status: "old", kind: "scene", slug: "ecosystem", after: 19 }, // ecosystem bank: slide 3 covers it; its title clashed with the data strategy slide
  // REMOVED (appendix trim): { id: "s-business-model", status: "old", kind: "scene", slug: "business-model", after: 19 }, // business model: slide 3 covers it; product rates not in the report
  // REMOVED (appendix trim): { id: "p5", status: "old", kind: "pptx", n: 5, appendix: true }, // old data journey: lists sections that no longer exist
  { id: "s-valuation", status: "old", kind: "scene", slug: "valuation", after: 19 }, // D: valuation workings, linked from the valuation slide
  // PARKED: { id: "p20", status: "old", kind: "pptx", n: 20 }, // four failure scenarios (old figures), superseded by the findings and root-cause slides
  // PARKED: { id: "p21", status: "old", kind: "pptx", n: 21 }, // old controls and remediation, superseded by the fix slide and the remediation appendix
  // PARKED: { id: "p22", status: "old", kind: "pptx", n: 22 }, // CDE register of ten elements (the 24-CDE register replaces it)
  // PARKED: { id: "p23", status: "old", kind: "pptx", n: 23 }, // all 14 data quality rules (the 33-rule appendix replaces it)
  // CUT: { id: "p24", status: "old", kind: "pptx", n: 24 }, // "Financial assumptions behind the S$2.8m a year": old figures with no basis
  { id: "p25", status: "old", kind: "pptx", n: 25 }, // governance RACI
  // governance backup, reached from the ownership slide
  { id: "new-app-owners", status: "new", kind: "new", after: 25, appendix: true }, // proposed owners and the six principles for choosing an owner
  { id: "new-app-policies", status: "new", kind: "new", after: 25, appendix: true }, // the eight policy areas
  { id: "new-app-culture", status: "new", kind: "new", after: 25, appendix: true }, // data culture: four groups of building blocks
  // REMOVED (appendix trim): { id: "p26", status: "old", kind: "pptx", n: 26 }, // Shopee data sharing checklist: repeats the Shopee design rules (new-app-shopee)
  // full versions of the slides merged in the main flow. `after: 25` (the RACI slide, the last PowerPoint appendix slide still in the deck)
  // keeps the appendix divider from listing a removed PowerPoint slide in their place
  { id: "new-app-inventory", status: "new", kind: "new", after: 25, appendix: true }, // full data inventory with golden sources (Table 2)
  { id: "new-app-req", status: "new", kind: "new", after: 25, appendix: true }, // requirements table with the impact of poor data quality (Table 1)
  { id: "new-app-method", status: "new", kind: "new", after: 25, appendix: true }, // one rule (consent timing) through the six steps
  { id: "new-app-controls", status: "new", kind: "new", after: 25, appendix: true }, // opt-out worked example: control vs threshold
  { id: "new-app-pitfalls", status: "new", kind: "new", after: 25, appendix: true }, // the five pitfall cards
  // ---- NEW appendix slides (lettered after the existing ones) -------------------------------------------------
  { id: "new-app-register", status: "new", kind: "new", after: 25, appendix: true, replaces: ["p22"] },
  { id: "new-app-scoring", status: "new", kind: "new", after: 25, appendix: true },
  { id: "new-app-docs", status: "new", kind: "new", after: 25, appendix: true }, // glossary, dictionary, register and lifecycle (the MCC on Daniel's payment)
  { id: "new-app-lineage", status: "new", kind: "new", after: 25, appendix: true },
  { id: "new-app-lineage-a2", status: "new", kind: "new", after: 25, appendix: true },
  { id: "new-app-lineage-a3", status: "new", kind: "new", after: 25, appendix: true },
  { id: "new-app-architecture", status: "new", kind: "new", after: 25, appendix: true }, // the five-layer view, moved off new-09
  { id: "new-app-rules", status: "new", kind: "new", after: 25, appendix: true, replaces: ["p23"] },
  // PARKED: { id: "new-app-costs" } // S$ estimates are not in the final report, which says financial scale needs controlled measurement
  { id: "new-app-rootcauses", status: "new", kind: "new", after: 25, appendix: true }, // root causes of all 12 red and amber rules (report Appendix J)
  { id: "new-app-remediation", status: "new", kind: "new", after: 25, appendix: true, replaces: ["p21"] },
  { id: "new-app-remediation-amber", status: "new", kind: "new", after: 25, appendix: true },
  { id: "new-app-gaps", status: "new", kind: "new", after: 25, appendix: true }, // the full gap assessment (report Table 3, Appendix E)
  { id: "new-app-crd", status: "new", kind: "new", after: 25, appendix: true }, // the four reference tables RD01 to RD04, moved from section 04
  { id: "new-app-refdata", status: "new", kind: "new", after: 25, appendix: true },
  { id: "new-app-shopee", status: "new", kind: "new", after: 25, appendix: true, replaces: ["p26"] },
  // the three components, moved here from sections 06 to 08: each demo (unchanged) then its summary slide (CDE-aligned copy)
  // REMOVED (appendix trim): { id: "s-cross-sell", status: "old", kind: "scene", slug: "cross-sell", after: 26 }, // cross-sell demo: mockup already on the innovation slide; owner clashed with governance
  // REMOVED (appendix trim): { id: "new-12", status: "new", kind: "clone", src: 12, after: 26, appendix: true, replaces: ["p12"] }, // cross-sell summary: nothing links to it; owner clashed with governance
  // REMOVED (appendix trim): { id: "s-targeting", status: "old", kind: "scene", slug: "targeting", after: 26 }, // targeting demo: mockup already on the innovation slide
  // REMOVED (appendix trim): { id: "new-13", status: "new", kind: "clone", src: 13, after: 26, appendix: true, replaces: ["p13"] }, // targeting summary: nothing links to it; owner clashed with governance
  // PARKED: { id: "s-customer-experience", status: "old", kind: "scene", slug: "customer-experience", after: 26 }, // duplicate of the customer experience summary below (new-14)
  // REMOVED (appendix trim): { id: "new-14", status: "new", kind: "clone", src: 14, after: 26, appendix: true, replaces: ["p14"] }, // customer experience summary: nothing links to it; owner clashed with governance
];

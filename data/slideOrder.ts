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

  // ---- 04 the shared data foundation -----------------------------------------------------------------------
  { id: "p8", status: "old", kind: "pptx", n: 8 }, // six groups of data, ten critical elements
  // CUT: { id: "new-08b", status: "new", kind: "new", after: 8, replaces: ["p8"] }, // data sources: six domains
  { id: "new-08", status: "new", kind: "new", after: 8, replaces: ["p8"] }, // which data matters: 24 CDEs in ten groups
  { id: "p9", status: "old", kind: "pptx", n: 9 }, // data flow, four stages
  { id: "new-09", status: "new", kind: "new", after: 9, replaces: ["p9"] }, // how the data flows: seven stages, two gates

  // ---- 05 data quality assessment --------------------------------------------------------------------------
  { id: "p10", status: "old", kind: "pptx", n: 10 }, // thresholds by risk tier
  { id: "new-10", status: "new", kind: "new", after: 10, replaces: ["p10"] }, // how we test: 33 rules, two controls
  { id: "p11", status: "old", kind: "pptx", n: 11 }, // "very good" was not good enough
  { id: "new-11", status: "new", kind: "new", after: 11, replaces: ["p11"] }, // what the test showed: dashboard

  // ---- 06 to 08 the three components: the summary slides (CDE-aligned copies new-12 to new-14) now sit at the end of the appendix; the demos stay here ----
  // CUT: { id: "p12", status: "old", kind: "pptx", n: 12 }, // cross-sell
  { id: "s-cross-sell", status: "old", kind: "scene", slug: "cross-sell", after: 12 }, // demo, unchanged
  // CUT: { id: "p13", status: "old", kind: "pptx", n: 13 }, // targeting
  { id: "s-targeting", status: "old", kind: "scene", slug: "targeting", after: 13 }, // demo, unchanged
  // CUT: { id: "p14", status: "old", kind: "pptx", n: 14 }, // customer experience
  { id: "s-customer-experience", status: "old", kind: "scene", slug: "customer-experience", after: 14 }, // demo, unchanged

  // ---- 09 to 10 governance, rollout, conclusion ------------------------------------------------------------
  { id: "p15", status: "old", kind: "pptx", n: 15 },
  { id: "p16", status: "old", kind: "pptx", n: 16 },
  { id: "p17", status: "old", kind: "pptx", n: 17 },
  { id: "p18", status: "old", kind: "pptx", n: 18 }, // thank you

  // ---- appendix ---------------------------------------------------------------------------------------------
  { id: "p19", status: "old", kind: "pptx", n: 19 }, // appendix divider (lists the NEW appendix slides too)
  { id: "s-ecosystem", status: "old", kind: "scene", slug: "ecosystem", after: 19 }, // A
  { id: "s-business-model", status: "old", kind: "scene", slug: "business-model", after: 19 }, // B
  { id: "p5", status: "old", kind: "pptx", n: 5, appendix: true }, // C: data journey, moved out of the presentation flow
  { id: "s-valuation", status: "old", kind: "scene", slug: "valuation", after: 19 }, // D: valuation workings, linked from the valuation slide
  { id: "p20", status: "old", kind: "pptx", n: 20 }, // pitfalls and root causes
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
  { id: "new-app-costs", status: "new", kind: "new", after: 26, appendix: true },
  { id: "new-app-remediation", status: "new", kind: "new", after: 26, appendix: true, replaces: ["p21"] },
  { id: "new-app-remediation-amber", status: "new", kind: "new", after: 26, appendix: true },
  { id: "new-app-refdata", status: "new", kind: "new", after: 26, appendix: true },
  { id: "new-app-shopee", status: "new", kind: "new", after: 26, appendix: true, replaces: ["p26"] },
  // the three component summary slides (cross-sell, targeting, customer experience), moved here from sections 06 to 08
  { id: "new-12", status: "new", kind: "clone", src: 12, after: 26, appendix: true, replaces: ["p12"] },
  { id: "new-13", status: "new", kind: "clone", src: 13, after: 26, appendix: true, replaces: ["p13"] },
  { id: "new-14", status: "new", kind: "clone", src: 14, after: 26, appendix: true, replaces: ["p14"] },
];

/**
 * The scenes. SCENE_ORDER is the order of the standalone routes (← / →). Section and page numbers follow
 * the web deck: each mockup right after its component slide (06 Cross-sell, 07 Targeting, 08 Customer
 * experience), then the ecosystem (A) and the business model (B) as the first two appendix slides. The business
 * model has no standalone route, so it is not in SCENE_ORDER.
 */
export type SceneSlug = "ecosystem" | "business-model" | "valuation" | "overview" | "cross-sell" | "customer-experience" | "targeting";

export const SCENE_ORDER: SceneSlug[] = ["ecosystem", "overview", "cross-sell", "customer-experience", "targeting"];

export const SCENE_META: Record<
  SceneSlug,
  {
    num: string;
    label: string;
    title: string;
    page: number;
    steps: number;
    auto?: Record<number, number>;
    exportName: string;
    short: string;
    /** For a scene in the appendix: its row on the appendix slide. */
    appendix?: string;
  }
> = {
  ecosystem: {
    num: "A",
    label: "Appendix: ecosystem banking",
    title: "MariBank is an ecosystem bank, and monetising data is the main benefit",
    page: 22,
    appendix: "MariBank as an ecosystem bank",
    steps: 1,
    exportName: "00-ecosystem",
    short: "Ecosystem",
  },
  "business-model": {
    num: "B",
    label: "Appendix: business model",
    title: "MariBank Singapore’s business model",
    page: 23,
    steps: 1,
    exportName: "00-business-model",
    short: "Business model",
    appendix: "MariBank Singapore’s business model",
  },
  valuation: {
    num: "D",
    label: "Appendix: financial value",
    title: "Income Approach estimates the data-driven hyperpersonalisation to generate S$213,000 a year in incremental revenue",
    page: 0,
    steps: 1,
    exportName: "00-valuation",
    short: "Financial value calculations",
    appendix: "Financial value calculations",
  },
  overview: {
    num: "02",
    label: "Our innovation",
    title: "Hyperpersonalisation for MariBank’s consumer banking",
    page: 4,
    steps: 1,
    exportName: "0-overview",
    short: "Overview",
  },
  "cross-sell": {
    num: "W",
    label: "Appendix: cross-sell demo",
    appendix: "Cross-sell demo",
    title: "Cross-sell: the right product, triggered by what the customer just did",
    page: 12,
    steps: 5,
    // home → transaction → checks → nudge play by themselves; step 5 ("See my plan") waits for a tap
    auto: { 1: 1400, 2: 1600, 3: 2600 },
    exportName: "1-cross-sell",
    short: "Cross-sell",
  },
  "customer-experience": {
    num: "AA",
    label: "Appendix: customer experience demo",
    appendix: "Customer experience demo",
    title: "Customer experience: small personal moments that build loyalty",
    page: 16,
    steps: 4,
    auto: { 2: 1500 }, // "Claim my code" and "See my spending" wait for a tap; the insight follows the code by itself
    exportName: "2-customer-experience",
    short: "Customer experience",
  },
  targeting: {
    num: "Y",
    label: "Appendix: targeting demo",
    appendix: "Targeting demo",
    title: "Data-driven targeting: one relevant offer for the customer, every angle for the bank",
    page: 14,
    steps: 1,
    exportName: "3-targeting",
    short: "Targeting",
  },
};

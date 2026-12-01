/**
 * The four scenes, in presentation order. Section numbers and page numbers follow the deck,
 * with the component order 1 Cross-sell, 2 Customer experience, 3 Data-driven consumer targeting.
 */
export type SceneSlug = "overview" | "cross-sell" | "customer-experience" | "targeting";

export const SCENE_ORDER: SceneSlug[] = ["overview", "cross-sell", "customer-experience", "targeting"];

export const SCENE_META: Record<
  SceneSlug,
  { num: string; label: string; title: string; page: number; steps: number; auto?: Record<number, number>; exportName: string; short: string }
> = {
  overview: {
    num: "02",
    label: "Our innovation",
    title: "Hyperpersonalisation in three components, all running on the same ten data elements",
    page: 4,
    steps: 1,
    exportName: "0-overview",
    short: "Overview",
  },
  "cross-sell": {
    num: "06",
    label: "Component 1: Cross-sell",
    title: "Cross-sell: the right product, triggered by what the customer just did",
    page: 12,
    steps: 4,
    auto: { 1: 1300, 2: 1500 }, // home → new transaction → nudge; step 4 on tap
    exportName: "1-cross-sell",
    short: "Cross-sell",
  },
  "customer-experience": {
    num: "07",
    label: "Component 2: Customer experience",
    title: "Customer experience: small, personal moments that build loyalty",
    page: 13,
    steps: 3,
    auto: { 2: 1400 }, // code reveal is a tap; the insight follows by itself
    exportName: "2-customer-experience",
    short: "Customer experience",
  },
  targeting: {
    num: "08",
    label: "Component 3: Data-driven consumer targeting",
    title: "Data-driven targeting: the customer sees one relevant offer; the bank sees every angle",
    page: 14,
    steps: 1,
    exportName: "3-targeting",
    short: "Targeting",
  },
};

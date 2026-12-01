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
    num: "02",
    label: "Component 1: Cross-sell",
    title: "Cross-sell: the right product, triggered by what the customer just did",
    page: 5,
    steps: 5,
    // home → transaction → checks → nudge play by themselves; step 5 ("See my plan") waits for a tap
    auto: { 1: 1400, 2: 1600, 3: 2600 },
    exportName: "1-cross-sell",
    short: "Cross-sell",
  },
  "customer-experience": {
    num: "02",
    label: "Component 2: Customer experience",
    title: "Customer experience: small personal moments that build loyalty",
    page: 6,
    steps: 4,
    auto: { 2: 1500 }, // "Claim my code" and "See my spending" wait for a tap; the insight follows the code by itself
    exportName: "2-customer-experience",
    short: "Customer experience",
  },
  targeting: {
    num: "02",
    label: "Component 3: Data-driven consumer targeting",
    title: "Data-driven targeting: one relevant offer for the customer, every angle for the bank",
    page: 7,
    steps: 1,
    exportName: "3-targeting",
    short: "Targeting",
  },
};

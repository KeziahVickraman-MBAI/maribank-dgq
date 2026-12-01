/**
 * The four scenes, in presentation order. Section and page numbers follow the web deck, where each
 * mockup sits right after its component slide: 06 Cross-sell, 07 Targeting, 08 Customer experience.
 */
export type SceneSlug = "overview" | "cross-sell" | "customer-experience" | "targeting";

export const SCENE_ORDER: SceneSlug[] = ["overview", "cross-sell", "targeting", "customer-experience"];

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
    page: 13,
    steps: 5,
    // home → transaction → checks → nudge play by themselves; step 5 ("See my plan") waits for a tap
    auto: { 1: 1400, 2: 1600, 3: 2600 },
    exportName: "1-cross-sell",
    short: "Cross-sell",
  },
  "customer-experience": {
    num: "08",
    label: "Component 3: Customer experience",
    title: "Customer experience: small personal moments that build loyalty",
    page: 17,
    steps: 4,
    auto: { 2: 1500 }, // "Claim my code" and "See my spending" wait for a tap; the insight follows the code by itself
    exportName: "2-customer-experience",
    short: "Customer experience",
  },
  targeting: {
    num: "07",
    label: "Component 2: Data-driven consumer targeting",
    title: "Data-driven targeting: one relevant offer for the customer, every angle for the bank",
    page: 15,
    steps: 1,
    exportName: "3-targeting",
    short: "Targeting",
  },
};

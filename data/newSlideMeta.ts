/**
 * Titles, section labels, step settings and speaker notes for the NEW slides (ids as in slideOrder.ts).
 * Report labels (Appendix E, Appendix F) are for the notes only: they never appear on a slide.
 * Sources: trimmed report (Sections 03-04) first, her PPTX second, v16 only for appendix detail or where the trimmed report is silent.
 */
export interface NewMeta {
  /** Section number shown in the header (appendix slides take their letter from the deck order). */
  num: string;
  label: string;
  /** Course concepts applied on this slide (main slides only): shown small, top right. */
  concept?: string;
  title: string;
  /** In-slide steps: states 0..steps. Right arrow or a click moves on; R replays. */
  steps?: number;
  /** After reaching step n, go to n + 1 by itself after ms. */
  auto?: Record<number, number>;
  notes: string[];
  /** Main slides only: the methodology step, the management question the slide answers, and its deliverable for the next step. */
  guide?: Guide;
}

export interface Guide {
  step: string;
  ask: string;
  out?: string;
}

const S04 = { num: "04", label: "The shared data foundation" };

export const NEW_META: Record<string, NewMeta> = {
  "new-04": {
    num: "02",
    label: "Our innovation",
    title: "Hyperpersonalisation for MariBank’s consumer banking",
    notes: [],
  },
  "new-08b": {
    ...S04,
    title: "The engine runs on six data domains, five of them MariBank’s own",
    notes: [],
  },
  "new-08": {
    num: "04",
    label: "The Shared Data Foundation",
    title: "24 CDEs were identified based on 8 selection criteria from 40 inventoried data fields",
    notes: [],
  },
  "new-09": {
    num: "04",
    label: "The Shared Data Foundation",
    title: "Governed Data Flow from Golden Sources to AI and Customer Delivery",
    steps: 7,
    notes: [],
  },
  "new-10": {
    num: "07",
    label: "Data Quality Assessment",
    title: "Data Quality Dashboard – When “Very Good” is not Enough",
    steps: 2,
    auto: { 0: 700, 1: 2600 },
    notes: [],
  },
  "new-11": {
    num: "07",
    label: "Data Quality Assessment",
    title: "Data Rules Flag “Customer Consent” for Immediate Attention",
    notes: [],
  },
  "new-12": { num: "", label: "Appendix: cross-sell summary", title: "Cross-sell earns the most, so a stale or wrong field costs the most", notes: [] },
  "new-13": { num: "", label: "Appendix: targeting summary", title: "Targeting decides who is contacted, so identity and consent carry the strictest rules", notes: [] },
  "new-14": { num: "", label: "Appendix: customer experience summary", title: "The dashboard earns the least, but it shows our data errors to the customer", notes: [] },
  "new-approach": {
    num: "04",
    label: "Our data management approach",
    concept: "Data management approach · Data as an asset",
    title: "Realising the value of hyperpersonalisation requires a structured approach to data management",
    guide: { step: "Approach", ask: "How should MariBank prepare and govern its data for hyperpersonalisation?", out: "Seven steps, each feeding the next" },
    notes: [],
  },
  "new-req": {
    num: "04",
    label: "What data do I need?",
    title: "Working backwards from business objectives, six business questions define the data the engine needs",
    notes: [],
  },
  "new-inventory": {
    num: "04",
    label: "What data do I need?",
    title: "The AI engine draws from 5 internal domains with daily profiles to real-time responses; Shopee data is used conditionally.",
    notes: [],
  },
  "new-gaps": {
    num: "05",
    label: "What data do we need, and how do we prepare it?",
    concept: "Gap assessment · Data acquisition",
    title: "MariBank’s existing data provides a starting point, with potential gaps to address",
    guide: { step: "Step 2", ask: "Do we have that data today, and who fixes it when it breaks?", out: "Gap assessment, used in Step 3" },
    notes: [],
  },
  "new-cde": {
    num: "05",
    label: "What data do we need, and how do we prepare it?",
    concept: "Critical data elements · Tiering · Data ownership · Golden sources",
    title: "Prioritising critical data elements focuses resources on areas of greatest business impact",
    guide: { step: "Step 3", ask: "Which data deserves the tightest control?", out: "CDE register, used in Step 4" },
    notes: [],
  },
  "new-app-gaps": {
    num: "",
    label: "Appendix: detailed gap assessment",
    title: "Detailed gap assessment: what is available, where the gaps are and what we propose",
    notes: [],
  },
  "new-app-docs": {
    num: "",
    label: "Appendix: glossary, dictionary and register",
    title: "Each CDE is defined once in a glossary, a dictionary and a register, and managed across its lifecycle",
    notes: [],
  },
  "new-app-crd": {
    num: "",
    label: "Appendix: reference data tables",
    title: "Criticality follows business consequence, so four reference tables are governed like CDEs",
    notes: [],
  },
  "new-arch": {
    num: "05",
    label: "What data do we need, and how do we prepare it?",
    concept: "Data architecture · Capture, Curate, Consume · Control points",
    title: "An integrated data architecture transforms trusted customer data into personalised recommendations",
    guide: { step: "Step 5", ask: "How does data reach an offer, and where do we stop bad data?", out: "Data flow and lineage, used in Step 6" },
    notes: [],
  },
  "new-flow": {
    num: "04",
    label: "What data do I need?",
    title: "Daniel’s transaction passes four stages, and three key outputs trace back to golden-source CDEs",
    notes: [],
  },
  "new-dqmethod": {
    num: "05",
    label: "Is it good enough?",
    title: "We ran a simulated month through 33 data quality rules to show how the method works",
    steps: 0,
    notes: [],
  },
  "new-controls": {
    num: "05",
    label: "Is it good enough?",
    title: "Data controls stop a bad record reaching the customer; DQ thresholds show when the data falls short",
    steps: 2,
    auto: { 0: 700, 1: 2600 },
    notes: [],
  },
  "new-results": {
    num: "06",
    label: "How do we ensure the data is fit for purpose?",
    concept: "DQ measurement and reporting · Dashboards · Prioritising by consequence",
    title: "A risk-based monitoring and reporting framework helps MariBank focus on the most critical data quality issues",
    guide: { step: "Step 6", ask: "Where should management act first?", out: "DQ dashboard, used in Step 7" },
    notes: [],
  },
  "new-have-gap": {
    num: "04",
    label: "The Shared Data Foundation",
    title: "MariBank already holds most of the data, but five gaps would break the first campaign",
    notes: [],
  },
  "new-glossary": {
    num: "04",
    label: "The Shared Data Foundation",
    title: "Each 24 CDEs requires a single established meaning, definition and owner",
    notes: [],
  },
  "new-app-policies": {
    num: "",
    label: "Appendix: policy areas",
    title: "Eight policy areas make these controls mandatory, and every one has a named owner",
    notes: [],
  },
  "new-culture": {
    num: "06",
    label: "How do I control it, and who performs the controls?",
    concept: "Data culture",
    title: "Culture makes the controls last: it starts at the top and is built into daily work, tools and recognition",
    notes: [],
  },
  "new-gov-lead": {
    num: "07",
    label: "How do we control the data, and who is responsible?",
    concept: "Data governance operating model · DCAM · Centralised vs federated",
    title: "A centrally coordinated, business-owned governance model is proposed for MariBank",
    guide: { step: "Governance", ask: "Who leads data management, and how should it evolve?", out: "Operating model, staffed by named owners" },
    notes: [],
  },
  "new-gov-owners": {
    num: "07",
    label: "Data Governance and Stakeholder Responsibilities",
    title: "Each CDE has an assigned owner chosen across 6 principles, spanning data proximity to decision-making authority",
    notes: [],
  },
  "new-gov-roles": {
    num: "07",
    label: "Data Governance and Stakeholder Responsibilities",
    title: "Data owners hold accountability, stewards and system owners execute the controls, and 3 lines of defence provide oversight",
    notes: [],
  },
  "new-classify": {
    num: "07",
    label: "Data Quality Assessment",
    title: "Quality checks determined by each CDE’s data type",
    notes: [],
  },
  "new-pitfalls": {
    num: "06",
    label: "Remediation and prevention",
    title: "Rank data quality issues by consequence, not by count: contained is not harmless",
    notes: [],
  },
  "new-rootcause": {
    num: "06",
    label: "How do we ensure the data is fit for purpose?",
    concept: "Root cause analysis · Investigation evidence · Five root-cause categories · Business impact assessment",
    title: "An evidence-based investigation helps MariBank identify the root cause and business impact of data defects",
    guide: { step: "Step 7", ask: "Why did the data fail, and what does it cost the bank?", out: "Root cause and impact, used to plan the fix" },
    notes: [],
  },
  "new-fix": {
    num: "06",
    label: "How do we ensure the data is fit for purpose?",
    concept: "Remediation · Preventive, detective and corrective controls",
    title: "MariBank should address immediate data defects while strengthening controls to prevent recurrence",
    guide: { step: "Step 7", ask: "How do we fix it, and keep it fixed?", out: "Remediation plan, monitored under governance" },
    notes: [],
  },
  "new-app-rootcauses": {
    num: "",
    label: "Appendix: pitfalls and root causes of all 12 red and amber rules",
    title: "From failed rule to pitfall to root cause: all 12 red and amber rules",
    notes: [],
  },
  "new-remediate": {
    num: "05",
    label: "Is it good enough?",
    title: "All failures must undergo root-cause remediation by an assigned owner and pass mandatory retesting",
    notes: [],
  },
  "new-daniel": {
    num: "",
    label: "Our running example",
    title: "Follow Daniel, one customer, from his payment to his offer",
    notes: [],
  },
  "new-rollout": {
    num: "07",
    label: "Implementation and conclusion",
    concept: "Implementation roadmap · Success criteria",
    title: "Fix the foundations first, pilot with a holdout group, and scale only when the controls hold",
    notes: [],
  },
  "new-conclusion": {
    num: "08",
    label: "Conclusion",
    concept: "Data-driven platform (ACCT673) · Proposed target state",
    title: "Beyond hyperpersonalisation: Building a data-driven MariBank for sustainable growth",
    guide: { step: "Conclusion", ask: "What does a trusted data foundation give MariBank?" },
    notes: [],
  },
  "new-answer": {
    num: "07",
    label: "Implementation and Conclusion",
    title: "How our proposal answers the project question",
    notes: [],
  },
  "new-docs": {
    num: "05",
    label: "What data do we need, and how do we prepare it?",
    concept: "Business glossary · Data dictionary · CDE register · Data lifecycle",
    title: "Consistent data definitions and standards enable reliable use of data for hyperpersonalisation",
    guide: { step: "Step 4", ask: "Does everyone mean the same thing by each data element?", out: "Data catalogue, used in Step 5" },
    notes: [],
  },
  "new-policies": {
    num: "06",
    label: "How do I control it, and who performs the controls?",
    concept: "Data policies",
    title: "Eight policy areas make the controls mandatory, and every one has a named owner",
    notes: [],
  },  "new-policy-culture": {
    num: "07",
    label: "How do we control the data, and who is responsible?",
    concept: "Data policies · Data culture building blocks",
    title: "Hyperpersonalisation provides an opportunity to strengthen MariBank’s policies and embed a data-driven culture",
    guide: { step: "Governance", ask: "What makes the controls mandatory, and makes them last?", out: "Policies and culture, the trusted foundation" },
    notes: [],
  },

  "new-reqdom": {
    num: "05",
    label: "What data do we need, and how do we prepare it?",
    concept: "Data requirements · Data domains",
    title: "Business objectives and customer use cases should drive MariBank’s data requirements",
    guide: { step: "Step 1", ask: "What data does each hyperpersonalised offer need?", out: "Data inventory, used in Step 2" },
    notes: [],
  },
  "new-test": {
    num: "06",
    label: "How do we ensure the data is fit for purpose?",
    concept: "DQ lifecycle · Profiling · Classification · DQ rules · Controls vs thresholds",
    title: "Business requirements determine the data quality rules and controls embedded within our proposed architecture",
    guide: { step: "Step 6", ask: "What does good-quality data look like, and how do we keep it that way?", out: "DQ rules, thresholds and controls, used in the case study" },
    notes: [],
  },
  "new-owners-lines": {
    num: "07",
    label: "How do we control the data, and who is responsible?",
    concept: "Data ownership · Stakeholder roles · Three lines of defence",
    title: "Effective hyperpersonalisation requires clear accountability for data quality, controls and AI-driven decisions",
    guide: { step: "Governance", ask: "Who is accountable for each piece of data, and who checks?", out: "Ownership and three lines, written into policy" },
    notes: [],
  },
  "new-app-inventory": {
    num: "",
    label: "Appendix: full data inventory",
    title: "Full data inventory: example elements, golden source, use and freshness for each domain",
    notes: [],
  },
  "new-app-req": {
    num: "",
    label: "Appendix: requirements from business objectives",
    title: "Working backwards from business objectives, six business questions define the data the engine needs",
    notes: [],
  },
  "new-app-method": {
    num: "",
    label: "Appendix: one rule through the six steps",
    title: "Following one rule, consent timing, through the six assessment steps",
    steps: 0,
    notes: [],
  },
  "new-app-controls": {
    num: "",
    label: "Appendix: opt-out worked example",
    title: "Data controls stop a bad record reaching the customer; DQ thresholds show when the data falls short",
    steps: 2,
    auto: { 0: 700, 1: 2600 },
    notes: [],
  },
  "new-app-pitfalls": {
    num: "",
    label: "Appendix: the five pitfalls",
    title: "Rank data quality issues by consequence, not by count: contained is not harmless",
    notes: [],
  },
  "new-app-register": { num: "", label: "Appendix: CDE register", title: "The CDE register: 24 CDEs, each with one owner", notes: [] },
  "new-app-scoring": { num: "", label: "Appendix: CDE scoring", title: "CDE scoring matrix: 24 CDEs against the eight criteria", notes: [] },
  "new-app-lineage": { num: "", label: "Appendix: lineage A1", title: "Lineage A1: the offer eligibility flag", notes: [] },
  "new-app-lineage-a2": { num: "", label: "Appendix: lineage A2", title: "Lineage A2: what drives the Next Best Action", notes: [] },
  "new-app-lineage-a3": { num: "", label: "Appendix: lineage A3", title: "Lineage A3: where campaign ROI comes from", notes: [] },
  "new-app-architecture": { num: "", label: "Appendix: architecture", title: "Proposed architecture: five layers and two control gates", notes: [] },
  "new-app-rules": { num: "", label: "Appendix: all 33 rules", title: "All 33 data quality rules, thresholds and November results", notes: [] },
  "new-app-costs": { num: "", label: "Appendix: cost of the red rules", title: "What the red rules cost, and whether they are contained", notes: [] },
  "new-app-remediation": { num: "", label: "Appendix: remediation plan for the five priority issues", title: "Fix now, fix for good, then prove it: the five priority issues", notes: [] },
  "new-app-remediation-amber": { num: "", label: "Appendix: remediation, amber rules", title: "Remediation plan: the six amber rules, contained and owned", notes: [] },
  "new-app-refdata": { num: "", label: "Appendix: reference data", title: "Critical reference data and when a Tier 2 defect escalates", notes: [] },
  "new-app-shopee": { num: "", label: "Appendix: Shopee design rules", title: "Rules that bound the Shopee design", notes: [] },
};

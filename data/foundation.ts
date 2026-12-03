/**
 * Data foundation content for the NEW slides: data domains, the CDE selection funnel, the ten CDE groups, the
 * seven-stage flow and its walkthrough, the Shopee conditions, and the appendix tables (register, scoring matrix,
 * lineage, architecture, reference data, escalation triggers, rules that bound the Shopee design).
 * Sources: trimmed report s.03 (Table 1, Figure 1, domains, funnel, Shopee) first; v16 App. B, C, A, F, G for the appendix.
 */

export const CRITERIA = [
  { n: 1, name: "Regulatory" },
  { n: 2, name: "Information security and privacy" },
  { n: 3, name: "Reporting level" },
  { n: 4, name: "Reputational" },
  { n: 5, name: "Financial" },
  { n: 6, name: "Enterprise performance" },
  { n: 7, name: "Operational risk" },
  { n: 8, name: "Risk management" },
] as const;

export const SELECTION_RULE = "A field is a CDE if it meets at least 3 of the 8 criteria, and one of them is 1 Regulatory, 2 Privacy or 5 Financial.";

/** The funnel, in the trimmed report's wording. */
export const FUNNEL = [
  { big: "~40", text: "inventoried fields, broken into atomic fields with one definition and one golden source" },
  { big: "22", text: "meet at least three of the eight criteria, including 1, 2 or 5" },
  { big: "+2", text: "by owner override: C10 consent effective time, C14 rule version" },
  { big: "24", text: "CDEs in ten groups: 15 Tier 1, 9 Tier 2, each signed off by its owner" },
] as const;

export const TIER_LEGEND = {
  1: "One wrong identity, income, arrears, consent, holding, eligibility or dispatch value can send an offer to the wrong person or breach PDPA or MAS rules, so a failing record is blocked at once.",
  2: "Transactions, savings and responses: one error is diluted, but a systematic one escalates.",
} as const;

/** The six data domains (trimmed report s.03). */
export const DOMAINS = [
  { name: "Customer profile and product ownership", refresh: "Daily", fields: "Customer ID, NRIC/FIN token, date of birth, income, KYC status, products held, account status", source: "Customer master (CIF), from MyInfo at onboarding", usedFor: "identity, eligibility, segments, birthday trigger", conditional: false },
  { name: "Card transactions and spending", refresh: "Near real time", fields: "Transaction ID, amount, currency, MCC, merchant country, credit limit, days past due", source: "Card platform (Mari Credit and Debit Card)", usedFor: "travel, dining and home spend; FX use; card cross-sell", conditional: false },
  { name: "Savings balances and deposits", refresh: "End of day", fields: "End-of-day balance, salary and PayNow inflows, outflows, Fixed Deposit maturity", source: "Core banking deposit ledger", usedFor: "idle-cash and payday triggers for Mari Invest", conditional: false },
  { name: "In-app behaviour", refresh: "Real time", fields: "Product page views, click-throughs, notification opens, session time", source: "App event stream", usedFor: "intent signals and timing of prompts", conditional: false },
  { name: "Marketing responses and consent", refresh: "Real time", fields: "Offer ID, impression, click, application, dismissal; consent by channel and purpose", source: "Consent and campaign management platforms", usedFor: "suppression, frequency caps, feedback loop, ROI", conditional: false },
  { name: "Shopee data (conditional)", refresh: "Daily", fields: "Account-link flag, Instant Checkout usage, purchase category", source: "Shopee, through a governed API under a data-sharing agreement", usedFor: "richer intent for card and Instant Loan offers", conditional: true },
] as const;
export const SHOPEE_LINE = "Shopee data is useful but not necessary, so the engine launches on MariBank data alone.";
export const DOMAINS_NOTE = "Reference data (ISO code lists, the MCC-to-category map, FX and cashback rates) and the credit bureau support every domain.";

export interface CdeGroup {
  key: string;
  name: string;
  tier: 1 | 2;
  ids: string;
  cdes: { id: string; name: string; def: string }[];
  source: string;
  owner: string;
  criteria: number[];
  why: string;
}
/** Table 1 of the trimmed report: ten groups, 24 CDEs. Atomic definitions are Table 1's group definitions split per CDE. */
export const GROUPS: CdeGroup[] = [
  { key: "identity", name: "Customer identity", tier: 1, ids: "C01-C03", cdes: [{ id: "C01", name: "Customer ID", def: "Permanent ID" }, { id: "C02", name: "NRIC/FIN token", def: "Token of the verified NRIC/FIN" }, { id: "C03", name: "Date of birth", def: "Verified birth date" }], source: "CIF (MyInfo or KYC documents)", owner: "Consumer Banking; KYC Ops", criteria: [1, 2, 4, 6, 7, 8], why: "Joins every record" },
  { key: "income", name: "Income", tier: 1, ids: "C04-C05", cdes: [{ id: "C04", name: "Annual income", def: "Verified annual income in SGD" }, { id: "C05", name: "Income verification date", def: "Date the income was last verified" }], source: "Credit application system", owner: "Head of Credit Risk", criteria: [1, 2, 4, 5, 8], why: "MAS income floor for cards" },
  { key: "credit", name: "Credit standing", tier: 1, ids: "C06", cdes: [{ id: "C06", name: "Days past due", def: "Days the oldest minimum payment is overdue" }], source: "Card platform; loan servicing", owner: "Head of Credit Risk", criteria: [1, 3, 4, 5, 8], why: "No credit offer in arrears" },
  { key: "consent", name: "Marketing consent", tier: 1, ids: "C07-C10", cdes: [{ id: "C07", name: "Permission", def: "Y or N per channel and purpose" }, { id: "C08", name: "Channel", def: "One of five channels" }, { id: "C09", name: "Purpose", def: "One of four purposes" }, { id: "C10", name: "Effective time", def: "Time a withdrawal takes effect" }], source: "Consent management platform", owner: "Head of Marketing; DPO", criteria: [1, 2, 4, 5, 7], why: "One late opt-out is a PDPA breach" },
  { key: "holding", name: "Product holding", tier: 1, ids: "C11-C12", cdes: [{ id: "C11", name: "Product code", def: "Products held" }, { id: "C12", name: "Account status", def: "Account status" }], source: "CIF product record, reconciled daily", owner: "Head of Consumer Banking", criteria: [3, 4, 5, 6], why: "No offer for a held product" },
  { key: "eligibility", name: "Offer eligibility", tier: 1, ids: "C13-C14", cdes: [{ id: "C13", name: "Eligibility flag", def: "Y or N per customer per offer" }, { id: "C14", name: "Rule version", def: "The approved rule set used" }], source: "Offer decisioning rules engine", owner: "NBA product owner", criteria: [1, 4, 5, 7], why: "The decision; MAS audit trail" },
  { key: "dispatch", name: "Prompt dispatch", tier: 1, ids: "C23", cdes: [{ id: "C23", name: "Dispatch timestamp", def: "Time the gateway dispatched the prompt (server clock, SGT)" }], source: "Messaging gateway log", owner: "Head of Marketing", criteria: [1, 4, 5, 7], why: "Cap; opt-out evidence" },
  { key: "card", name: "Card transaction", tier: 2, ids: "C15-C18", cdes: [{ id: "C15", name: "Transaction ID", def: "Posted transaction" }, { id: "C16", name: "Amount", def: "Original amount" }, { id: "C17", name: "Currency", def: "ISO 4217 currency" }, { id: "C18", name: "MCC", def: "ISO 18245 merchant category code" }], source: "Card platform", owner: "Head of Cards", criteria: [1, 3, 4, 5, 6, 7, 8], why: "Travel signal, cashback, ROI" },
  { key: "savings", name: "Savings", tier: 2, ids: "C19", cdes: [{ id: "C19", name: "End-of-day balance", def: "Ledger balance at 23:59 SGT, in SGD" }], source: "Core banking deposit ledger", owner: "Head of Deposits", criteria: [1, 3, 4, 5, 6], why: "Mari Invest trigger" },
  { key: "response", name: "Offer response", tier: 2, ids: "C20-C22, C24", cdes: [{ id: "C20", name: "Event ID", def: "One event per response" }, { id: "C21", name: "Offer ID", def: "Offer shown" }, { id: "C22", name: "Outcome", def: "Shown, clicked, applied, approved or dismissed" }, { id: "C24", name: "Receipt time", def: "Server receipt time" }], source: "App events; campaign platform", owner: "Head of Marketing", criteria: [3, 5, 6], why: "ROI and model training" },
];

/** Figure 1 of the trimmed report: seven stages with their CDE and rule chips, exactly as drawn. */
export const FLOW_STAGES = [
  { n: 1, name: "Data sources", text: "Card, core banking, CIF, consent and app systems", cde: "C01-C22", rules: "", ref: "", note: "at their golden sources", gate: 0 },
  { n: 2, name: "Customer ID matching", text: "NRIC/FIN token links every record to one Customer ID", cde: "C01-C02", rules: "R1-R5", ref: "", note: "", gate: 0 },
  { n: 3, name: "Data quality checks", text: "Gate 1 format checks; failures quarantined", cde: "C15-C18", rules: "R15-R19", ref: "", note: "", gate: 1 },
  { n: 4, name: "Customer 360", text: "Feature store: MCC to category, SGD conversion, 90-day features", cde: "C15-C19", rules: "", ref: "RD01, RD02", note: "", gate: 0 },
  { n: 5, name: "AI engine", text: "Gate 2 consent and eligibility, then model ranking", cde: "C04-C14", rules: "R8-R14, R22-R25", ref: "", note: "", gate: 2 },
  { n: 6, name: "Prompts and insights", text: "Prompt dispatched; insights to teams", cde: "C23", rules: "R31, R33", ref: "", note: "", gate: 0 },
  { n: 7, name: "Feedback loop", text: "Responses feed ROI and retraining", cde: "C20-C22, C24", rules: "R26-R27, R32", ref: "", note: "", gate: 0 },
] as const;

/**
 * The walkthrough: one beat per stage, in the figure's order (the teammate confirmed the figure is right and her
 * paragraph's order is wrong: Customer ID matching comes before Gate 1). Customer "Daniel" (a Mari Savings customer
 * with no credit card) replaces Priya, who already holds a card in the targeting demo.
 * TODO: later align the targeting demo so one customer runs through the whole deck.
 */
export const WALKTHROUGH = {
  who: "Daniel",
  intro: "Daniel is a Mari Savings customer with no credit card. Follow his next payment from source to screen.",
  beats: [
    { stage: 1, text: "Daniel’s Mari Debit Card payment posts on the card platform with MCC 4511 (airlines) in JPY.", chips: ["C15-C18"] },
    { stage: 2, text: "The record is joined to Daniel’s Customer ID through his NRIC/FIN token, so every later check is about one person.", chips: ["C01", "C02"] },
    { stage: 3, text: "Gate 1 checks the MCC against ISO 18245 and the currency against ISO 4217. A failing record is quarantined, not sent on.", chips: ["C17", "C18"] },
    { stage: 4, text: "The category map turns 4511 into “Travel”, the amount is converted to SGD, and his 90-day overseas-spend share updates.", chips: ["RD01", "RD02", "C16"] },
    { stage: 5, text: "Gate 2 confirms consent, verified age and income under the MAS card rules, no card held and no arrears. The model then ranks the card offer first.", chips: ["C07-C10", "C03-C05", "C11-C12", "C06", "C13"] },
    { stage: 6, text: "The 14-day cap is checked, and the 0% FX prompt is dispatched and logged.", chips: ["C23"] },
    { stage: 7, text: "His tap or dismissal is logged and joins the responses that feed ROI and retraining.", chips: ["C20-C22", "C24"] },
  ],
} as const;

export const SHOPEE_STRIP = {
  title: "Shopee data: a conditional proposal",
  items: ["Purpose-specific consent in the MariBank app", "Intra-group data-sharing agreement", "Purchase categories, not baskets", "Tokenised join key", "Opt-out within one business day", "Signed-off impact assessment"],
};
export const FLOW_INSIGHT = "A prompt is only as reliable as the critical data behind it: define each element once, give it one owner, and check it before the customer sees it.";
export const TEST_INSIGHT = "The dashboard shows how healthy the data is; only record-level controls stop bad data reaching the customer.";

export const METHOD = [
  { n: 1, name: "Understand and profile", text: "Profile each golden source for nulls, ranges, defaults, permitted values and patterns." },
  { n: 2, name: "Classify", text: "Classify each CDE by data type, which decides the rule types that apply." },
  { n: 3, name: "Design rules", text: "Write 33 business and technical rules; each blocks a failing Tier 1 record at once." },
  { n: 4, name: "Measure and report", text: "Agree thresholds (11 at 100%), measure daily in November 2026, report exceptions." },
] as const;

/* ------------------------------ appendix data ------------------------------ */

export interface RegisterRow { id: string; group: string; name: string; tier: 1 | 2; def: string; source: string; owner: string; override?: boolean }
/** v16 Table C2 (24 rows). Definitions are condensed to one line from the full register. */
export const REGISTER: RegisterRow[] = [
  { id: "C01", group: "Customer identity", name: "Customer ID", tier: 1, def: "Permanent identifier across all products; never reused", source: "Customer master (CIF)", owner: "Head of Consumer Banking" },
  { id: "C02", group: "Customer identity", name: "NRIC/FIN token", tier: 1, def: "Irreversible token of the verified NRIC/FIN, used only to match records", source: "CIF (MyInfo or KYC-checked document)", owner: "Head of Operations (KYC)" },
  { id: "C03", group: "Customer identity", name: "Date of birth", tier: 1, def: "Verified date of birth, with a precision indicator", source: "CIF (MyInfo or KYC-checked document)", owner: "Head of Operations (KYC)" },
  { id: "C04", group: "Income", name: "Annual income", tier: 1, def: "Assessable annual income in SGD, as on the verification evidence", source: "Credit application system", owner: "Head of Credit Risk" },
  { id: "C05", group: "Income", name: "Income verification date", tier: 1, def: "Date the income in C04 was last verified", source: "Credit application system", owner: "Head of Credit Risk" },
  { id: "C06", group: "Credit standing", name: "Days past due", tier: 1, def: "Days the oldest unpaid minimum payment is overdue, per credit account", source: "Card platform; loan servicing system", owner: "Head of Credit Risk" },
  { id: "C07", group: "Marketing consent", name: "Permission value", tier: 1, def: "Current Y or N for one channel and one purpose", source: "Consent management platform", owner: "Head of Marketing" },
  { id: "C08", group: "Marketing consent", name: "Channel", tier: 1, def: "One of five approved channels: in-app, push, email, SMS, voice", source: "Consent management platform", owner: "Head of Marketing" },
  { id: "C09", group: "Marketing consent", name: "Purpose", tier: 1, def: "One of four approved purposes: cards, invest, loans, general", source: "Consent management platform", owner: "Head of Marketing" },
  { id: "C10", group: "Marketing consent", name: "Effective timestamp", tier: 1, def: "When the latest grant or withdrawal takes effect (by override)", source: "Consent management platform", owner: "Head of Marketing", override: true },
  { id: "C11", group: "Product holding", name: "Product code held", tier: 1, def: "Catalogue code of each product the customer holds", source: "CIF product-relationship record", owner: "Head of Consumer Banking" },
  { id: "C12", group: "Product holding", name: "Account status", tier: 1, def: "Active, dormant, blocked or closed", source: "CIF product-relationship record", owner: "Head of Consumer Banking" },
  { id: "C13", group: "Offer eligibility", name: "Eligibility flag", tier: 1, def: "Y or N per customer per offer, produced by the approved rules", source: "Offer decisioning rules engine", owner: "NBA product owner" },
  { id: "C14", group: "Offer eligibility", name: "Rule version", tier: 1, def: "Identifier of the approved rule set that produced C13 (by override)", source: "Offer decisioning rules engine", owner: "NBA product owner", override: true },
  { id: "C15", group: "Card transaction", name: "Transaction ID", tier: 2, def: "Unique ID of a posted card transaction, matching its settlement record", source: "Card platform", owner: "Head of Cards" },
  { id: "C16", group: "Card transaction", name: "Amount", tier: 2, def: "Posted amount in the original currency", source: "Card platform", owner: "Head of Cards" },
  { id: "C17", group: "Card transaction", name: "Currency code", tier: 2, def: "ISO 4217 code of the amount in C16", source: "Card platform", owner: "Head of Cards" },
  { id: "C18", group: "Card transaction", name: "MCC", tier: 2, def: "Four-digit card-scheme code for the merchant’s business (ISO 18245)", source: "Card platform (code as received)", owner: "Head of Cards" },
  { id: "C19", group: "Savings", name: "End-of-day balance", tier: 2, def: "Ledger balance of the Mari Savings Account at 23:59 SGT, in SGD", source: "Core banking deposit ledger", owner: "Head of Deposits" },
  { id: "C20", group: "Offer response", name: "Event ID", tier: 2, def: "Unique ID the app generates once for each response event", source: "App event stream", owner: "Head of Marketing" },
  { id: "C21", group: "Offer response", name: "Offer ID", tier: 2, def: "ID of the offer shown, from the campaign catalogue", source: "Campaign management platform", owner: "Head of Marketing" },
  { id: "C22", group: "Offer response", name: "Outcome code", tier: 2, def: "Shown, clicked, applied, approved or dismissed", source: "Campaign management platform", owner: "Head of Marketing" },
  { id: "C23", group: "Prompt dispatch", name: "Dispatch timestamp", tier: 1, def: "Time the messaging gateway dispatched the prompt (server clock, SGT)", source: "Messaging gateway dispatch log", owner: "Head of Marketing" },
  { id: "C24", group: "Offer response", name: "Receipt timestamp", tier: 2, def: "Time the app event server received the response (server clock, SGT)", source: "App event stream", owner: "Head of Marketing" },
];

/** v16 Table B1: criteria met by each CDE (1-8). C10 and C14 are CDEs by owner override. */
export const SCORING: Record<string, number[]> = {
  C01: [1, 2, 4, 6, 7, 8], C02: [1, 2, 4, 7, 8], C03: [1, 2, 4, 7], C04: [1, 2, 4, 5, 8], C05: [1, 5, 8], C06: [1, 3, 4, 5, 8],
  C07: [1, 2, 4, 5, 7], C08: [1, 2, 7], C09: [1, 2, 4], C10: [1, 2], C11: [3, 4, 5, 6], C12: [4, 5, 6],
  C13: [1, 4, 5, 7], C14: [1, 7], C15: [1, 5, 8], C16: [1, 3, 5, 6, 8], C17: [1, 5, 6], C18: [4, 5, 6, 7, 8],
  C19: [1, 3, 4, 5, 6], C20: [3, 5, 6], C21: [3, 5, 6], C22: [3, 5, 6], C23: [1, 4, 5, 7], C24: [3, 5, 6],
};
/** Fields scored but kept as monitor-only (v16 Table B1, last three rows): not shown in the matrix, named in the notes. */
export const MONITOR_ONLY = ["Credit-limit utilisation (criteria 3, 8; not a Gate 2 input)", "Device type (criterion 2)", "Raw merchant name (criterion 4)"];

export interface LNode { name: string; sub?: string; crit?: number[]; kind: "cde" | "calc" | "out" | "ref" }
export interface Lineage { key: string; tab: string; title: string; rows: LNode[][]; foot: string }
/** v16 Figures A1-A3, read bottom-up (the first row is the output). Controls: v16 Table A2. */
export const LINEAGE: Lineage[] = [
  {
    key: "A1", tab: "Offer eligibility flag", title: "Five checks on golden-source CDEs decide whether a card offer may be shown",
    rows: [
      [{ name: "Offer eligibility flag", sub: "Mari Credit Card invite, Y/N per customer. Y only if all five checks pass", crit: [1, 4, 5, 7], kind: "out" }],
      [
        { name: "Contactable", sub: "consent = Y for in-app card offers", crit: [1, 2, 4], kind: "calc" },
        { name: "Age eligible", sub: "age from DOB at or above the product minimum", crit: [1, 4], kind: "calc" },
        { name: "Income eligible", sub: "income at or above the card rule threshold", crit: [1, 5, 8], kind: "calc" },
        { name: "Not a cardholder", sub: "no active Mari Credit Card held", crit: [4, 5, 6], kind: "calc" },
        { name: "Good standing", sub: "0 days past due on all products", crit: [4, 5, 8], kind: "calc" },
      ],
      [
        { name: "Consent flag", sub: "consent platform", crit: [1, 2, 4, 5, 7], kind: "cde" },
        { name: "Date of birth", sub: "CIF (verified)", crit: [1, 2, 4, 7], kind: "cde" },
        { name: "Annual income", sub: "credit application system", crit: [1, 2, 4, 5, 8], kind: "cde" },
        { name: "Product holding", sub: "core and card", crit: [3, 4, 5, 6], kind: "cde" },
        { name: "Credit standing", sub: "card and loan systems", crit: [1, 3, 4, 5, 8], kind: "cde" },
      ],
      [
        { name: "Customer ID", sub: "customer master (CIF); assigned once, never reused", crit: [1, 2, 4, 6, 7, 8], kind: "cde" },
        { name: "NRIC/FIN token", sub: "CIF, verified ID; match key for Customer ID", crit: [1, 2, 4, 7, 8], kind: "cde" },
      ],
    ],
    foot: "Control on the computation: versioned rules approved by Risk and Compliance, with a regression test on each change.",
  },
  {
    key: "A2", tab: "Next Best Action", title: "Card and savings CDEs drive which offer the engine picks",
    rows: [
      [{ name: "Next Best Action", sub: "one offer shown per customer per day: the highest score among eligible offers", crit: [4, 5, 6], kind: "out" }],
      [
        { name: "Card offer score", sub: "propensity model on overseas and travel spend share", crit: [4, 5, 6], kind: "calc" },
        { name: "Eligibility flag", sub: "per offer, built in Figure A1", crit: [1, 4, 5, 7], kind: "cde" },
        { name: "Invest score", sub: "propensity model on idle cash", crit: [4, 5, 6], kind: "calc" },
      ],
      [
        { name: "Overseas share", sub: "FX spend ÷ all spend, 90 days", crit: [4, 6], kind: "calc" },
        { name: "Travel share", sub: "travel spend ÷ all spend, 90 days", crit: [4, 6], kind: "calc" },
        { name: "Idle cash", sub: "average balance above the threshold", crit: [4, 5, 6], kind: "calc" },
      ],
      [
        { name: "Spend in SGD", sub: "amount × FX rate, keeps the FX flag", crit: [3, 5, 6], kind: "calc" },
        { name: "Spend category", sub: "MCC looked up in the category map", crit: [4, 6], kind: "calc" },
        { name: "30-day average", sub: "mean of daily EOD balances", crit: [3, 5, 6], kind: "calc" },
      ],
      [
        { name: "Amount + currency", sub: "card platform", crit: [1, 3, 5, 6, 8], kind: "cde" },
        { name: "MCC", sub: "card platform", crit: [4, 5, 6, 7, 8], kind: "cde" },
        { name: "Category map", sub: "reference data: MCC to category", kind: "ref" },
        { name: "EOD balance", sub: "deposit ledger", crit: [1, 3, 4, 5, 6], kind: "cde" },
        { name: "Customer ID · NRIC/FIN token", sub: "every record joined on Customer ID", crit: [1, 2, 4, 6, 7, 8], kind: "cde" },
      ],
    ],
    foot: "Controls: FX rate source fixed and daily total reconciled to the card ledger; every valid MCC must map, with unmapped MCCs reported daily; the 30-day average recomputed from the ledger.",
  },
  {
    key: "A3", tab: "Campaign ROI", title: "Campaign ROI traces back to card and offer-response CDEs",
    rows: [
      [{ name: "Campaign ROI", sub: "board and management KPI: (revenue − cost) ÷ cost", crit: [3, 5, 6], kind: "out" }],
      [
        { name: "Incremental revenue", sub: "spend uplift × card revenue rate (interchange and interest)", crit: [3, 5, 6], kind: "calc" },
        { name: "Promotion cost", sub: "cashback paid + vouchers and welcome rewards", crit: [3, 5], kind: "calc" },
      ],
      [
        { name: "Spend uplift", sub: "mean spend of prompted customers minus the random holdout (never prompted)", crit: [3, 5, 6], kind: "calc" },
        { name: "Cashback paid", sub: "eligible spend × cashback rate", crit: [3, 4, 5, 7], kind: "calc" },
      ],
      [
        { name: "Campaign group", sub: "prompted vs random holdout", crit: [3, 6], kind: "calc" },
        { name: "Spend in SGD", sub: "Σ amount × FX rate, per customer", crit: [3, 5, 6], kind: "calc" },
        { name: "Eligible spend", sub: "SGD spend less excluded MCCs", crit: [4, 5, 7], kind: "calc" },
      ],
      [
        { name: "Offer response", sub: "campaign platform", crit: [3, 5, 6], kind: "cde" },
        { name: "Amount + currency", sub: "card platform", crit: [1, 3, 5, 6, 8], kind: "cde" },
        { name: "MCC", sub: "card platform", crit: [4, 5, 6, 7, 8], kind: "cde" },
        { name: "Cashback rates", sub: "reference data: product terms", kind: "ref" },
        { name: "Customer ID · NRIC/FIN token", sub: "every record joined on Customer ID", crit: [1, 2, 4, 6, 7, 8], kind: "cde" },
      ],
    ],
    foot: "Controls: a holdout assigned at random before any prompt, so self-selection cannot inflate uplift; one conversion per customer per offer within 30 days of C23; cashback recalculated against the amount posted.",
  },
];

/** v16 Figure F1 and Table F1: the proposed five-layer architecture, moved off the main flow slide to the appendix. */
export const ARCH_LAYERS = [
  { n: 1, name: "Sources", boxes: [["Core banking", "CIF and ledgers"], ["Card platform", "card txns, limits"], ["MariBank app", "views and clicks"], ["Consent + CRM", "consents, offers"], ["MyInfo", "identity, income"], ["Credit bureau", "credit history"], ["Reference data", "MCC and ISO codes"], ["Shopee", "only if consent and contract"]], gate: [] as number[], control: "Golden source named per CDE; mandatory fields at entry" },
  { n: 2, name: "Capture", boxes: [["Streaming and CDC", "ledger, card, app events"], ["API and batch", "MyInfo, bureau, files"], ["Gate 1 · DQ checks", "schema, mandatory fields, valid MCC, NRIC tokenised"]], gate: [2], control: "Gate 1: schema, mandatory-field and valid-value checks; NRIC tokenised; failures quarantined" },
  { n: 3, name: "Curate", boxes: [["Raw zone", "as received, read-only"], ["Customer 360", "one golden record per ID, cleansed, standardised"], ["Feature store", "batch: 90-day spend mix; live: balance, last txn"]], gate: [], control: "Reconciliation of balances to the GL; ID-match exceptions to stewards" },
  { n: 4, name: "Decide (Next Best Action engine)", boxes: [["Gate 2 · eligible?", "consent, age, income, credit standing, holdings"], ["Propensity models", "score each eligible offer per customer"], ["Arbitration", "one best action, capped frequency, approved rules"]], gate: [0], control: "Gate 2: consent, age, income, credit standing and holdings checked against the approved rule version" },
  { n: 5, name: "Deliver", boxes: [["In-app prompt", "pop-up, push, offer tile"], ["Business insights", "dashboards, campaign ROI"], ["Human review", "exceptions, rule changes"]], gate: [], control: "Prompt, reason code and rule version logged per customer" },
] as const;
export const ARCH_GOVERNANCE = "Governance across all five layers: data catalogue and glossary · lineage · DQ rules and dashboard · reference data · access control and tokenisation · model monitoring";

/** v16 Tables B4 and B5: critical reference data and its measurable controls. */
export const REF_DATA = [
  { id: "RD01", item: "MCC-to-category map", owner: "Head of Cards", wrong: "Every transaction with that MCC lands in the wrong spend category", check: "Coverage (R19) daily; a steward checks a sample of 200 mapped codes monthly and on every change; weekly drift check", pass: "As R19; all 200 correct; no category moves more than 20% without a known cause", fails: "Treated as systematic: freeze the affected category’s features the same day; Head of Cards informed" },
  { id: "RD02", item: "FX rate table", owner: "Head of Finance", wrong: "Every foreign-currency transaction that day is misstated in features and ROI", check: "Compare each rate with a second, independent source daily, before the feature run", pass: "Every currency within ±1% (illustrative)", fails: "Hold the feature run for that currency; Head of Finance informed the same day" },
  { id: "RD03", item: "Cashback rate table", owner: "Head of Cards", wrong: "Customers are paid the wrong cashback; promotion cost is misstated", check: "Rates equal the published product terms (on every change); recalculated cashback equals posted (monthly)", pass: "100% match", fails: "Stop cashback posting for the affected category; Head of Cards; customer remediation" },
  { id: "RD04", item: "Eligibility rule parameters", owner: "NBA product owner; Risk and Compliance approve", wrong: "Every decision under that rule version is wrong", check: "Production parameters equal the approved version (checksum); boundary test pack (R24), daily and on every change", pass: "100% match; all 12 boundary cases correct", fails: "Suspend the rule version; NBA product owner and Risk informed the same day" },
];
/** Tier 2 defects get Tier 1 handling at once if any of these apply (trimmed report: "escalated if a defect is shared, large or repeated"; v16 s.1.2 lists the five). */
export const TRIGGERS = [
  "It comes from a shared mapping, code table, feed or release rather than one record.",
  "It affects more than 0.5% of customers' features in one run, or a whole MCC or product.",
  "It misstates one transaction by S$5,000 or more, or one balance by S$1,000 or more (illustrative materiality levels).",
  "The same rule is red on two consecutive daily runs.",
  "The affected features feed offers being sent that day.",
];
export const TIER1_HANDLING = "Tier 1 handling: affected features frozen at their last good values, affected offers suspended, owner told the same day.";

/** v16 Table G1 and Appendix G: the rules that bound the Shopee design. */
export const SHOPEE_RULES = [
  { rule: "PDPA (consent, purpose limitation, Do Not Call)", requires: "Consent CDE checked at Gate 2 before every prompt; DNC check for calls and SMS" },
  { rule: "MAS Guidelines on AI Risk Management (issued 7 Oct 2026)", requires: "NBA engine listed in the AI inventory; controls over data governance, testing, human oversight, monitoring and change management" },
  { rule: "MAS FEAT principles (2018)", requires: "Fairness testing on model features; a reason code logged for each prompt" },
  { rule: "MAS Technology Risk Management Guidelines", requires: "Role-based access, encryption and tokenisation of PII, segregation from Shopee systems" },
];
export const SHOPEE_WHY = "MariBank tells customers that what they do on the MariBank platform, even when reached from the Shopee app, is kept separate from Shopee. Flows in either direction therefore need their own basis.";

/* ------------------------------ story deck (slides 8 onwards) ------------------------------ */

export type DataType = "External reference" | "Internal reference" | "Unique identifier" | "Date" | "Amount" | "Other";
/** v16 Table C2, "Data type" column, for all 24 CDEs. C07 and C13 are typed "Other (indicator)". */
export const DATA_TYPE: Record<string, DataType> = {
  C01: "Unique identifier", C02: "Unique identifier", C03: "Date", C04: "Amount", C05: "Date", C06: "Amount",
  C07: "Other", C08: "Internal reference", C09: "Internal reference", C10: "Date", C11: "Internal reference", C12: "Internal reference",
  C13: "Other", C14: "Internal reference", C15: "Unique identifier", C16: "Amount", C17: "External reference", C18: "External reference",
  C19: "Amount", C20: "Unique identifier", C21: "Internal reference", C22: "Internal reference", C23: "Date", C24: "Date",
};

export type Obtained = "Collected" | "Received" | "Bought" | "Shared";
/**
 * How each CDE is obtained, worked out from its golden source in the register (v16 Table C2).
 * Collected: the golden source is a MariBank system and the value originates there.
 * Received: the value originates outside the bank (MyInfo or a KYC document; the card scheme's settlement).
 * Bought (credit bureau) and Shared (Shopee): no CDE has such a golden source, so both are 0.
 * C04 income is Received by decision: verified income comes from MyInfo, so the bank cannot fix it at source.
 * C05 (verification date) is recorded by the bank's own system, so it is Collected.
 */
export const OBTAINED: Record<string, Obtained> = {
  C01: "Collected", C02: "Received", C03: "Received", C04: "Received", C05: "Collected", C06: "Collected",
  C07: "Collected", C08: "Collected", C09: "Collected", C10: "Collected", C11: "Collected", C12: "Collected",
  C13: "Collected", C14: "Collected", C15: "Received", C16: "Received", C17: "Received", C18: "Received",
  C19: "Collected", C20: "Collected", C21: "Collected", C22: "Collected", C23: "Collected", C24: "Collected",
};
export const OBTAINED_COUNTS = (["Collected", "Received", "Bought", "Shared"] as const).map((k) => ({ k, n: Object.values(OBTAINED).filter((v) => v === k).length }));

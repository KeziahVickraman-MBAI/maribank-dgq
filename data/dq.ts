/**
 * Data quality content for the NEW slides: the 33 rules, thresholds, November 2026 results, the dashboard
 * (heatmap) layout, the red-rule table, costs and remediation, and the text of the three component copies.
 * Sources: trimmed report s.04 (Table 2, Figure 2, gaps and priorities) first; v16 App. D (Tables D2, D6, D8-D12)
 * for everything the trimmed report does not carry. Counts are illustrative, not MariBank data.
 */
import { POPULATION as P } from "./config";

export type Status = "green" | "amber" | "red";
export type Dimension = "Accuracy" | "Completeness" | "Conformity" | "Consistency" | "Coverage" | "Timeliness" | "Uniqueness";

/**
 * TODO: confirm order of tied dimensions with teammate. The slide no longer shows the dimension strip, but the heatmap
 * column order follows her Figure 2 (alphabetical). Counts: Accuracy 11, Completeness 5, Consistency 5, Conformity 4,
 * Timeliness 4, Uniqueness 3, Coverage 1 = 33.
 */
export const DIMENSIONS: Dimension[] = ["Accuracy", "Completeness", "Conformity", "Consistency", "Coverage", "Timeliness", "Uniqueness"];

export interface Rule {
  id: string; // "R12"
  group: string; // CDE group name (see foundation.ts)
  cde: string; // "C07"
  dim: Dimension;
  kind: "B" | "T"; // business (meaning) or technical (form) rule
  rule: string; // one line
  green: number; // green at or above (%)
  red: number; // red below (%)
  assessed: number;
  failed: number;
  /** Displayed pass rate (Figure 2), where it differs from plain rounding (">99.99%"). */
  shown?: string;
  control: string; // record-level decision control
  ifFails: string;
}

// Assessed counts from v16 Table D6. Those equal to a population figure read from POPULATION.
// TODO: all counts are the teammate's synthetic sample; update with POPULATION when she confirms.
const RULES_RAW: Rule[] = [
  { id: "R1", group: "Customer identity", cde: "C01", dim: "Uniqueness", kind: "T", rule: "No NRIC/FIN token is linked to more than one Customer ID", green: 99.99, red: 99.9, assessed: P.customers, failed: 140, control: "Block offers to both IDs until they are merged", ifFails: "Treats one person as two; conflicting offers" },
  { id: "R2", group: "Customer identity", cde: "C01", dim: "Completeness", kind: "T", rule: "Every account, card and transaction record carries a Customer ID", green: 100, red: 99.9, assessed: 1_450_000, failed: 0, control: "Exclude the record from features; send to the steward", ifFails: "Leaves spend out of the profile" },
  { id: "R3", group: "Customer identity", cde: "C01", dim: "Consistency", kind: "B", rule: "The Customer ID on each card matches the CIF record for that card", green: 99.9, red: 99.5, assessed: P.activeCards, failed: 48, control: "Exclude that card’s transactions from features", ifFails: "Joins spend to the wrong customer" },
  { id: "R4", group: "Customer identity", cde: "C02", dim: "Conformity", kind: "T", rule: "NRIC/FIN passes format and checksum before tokenising", green: 100, red: 100, assessed: 8_000, failed: 0, control: "Onboarding stops until corrected", ifFails: "Cannot match identity data; KYC gap" },
  { id: "R5", group: "Customer identity", cde: "C02", dim: "Accuracy", kind: "B", rule: "The stored token equals the token of the verified identity source", green: 100, red: 100, assessed: P.customers, failed: 0, control: "Block all offers; KYC review", ifFails: "Builds the profile on the wrong identity" },
  { id: "R6", group: "Customer identity", cde: "C03", dim: "Accuracy", kind: "B", rule: "The stored date of birth equals the verified source, at the evidence’s precision", green: 100, red: 100, assessed: P.customers, failed: 0, control: "Block credit offers", ifFails: "Puts the customer in the wrong age band for MAS card rules" },
  { id: "R7", group: "Customer identity", cde: "C03", dim: "Conformity", kind: "T", rule: "ISO date, age 16-100; default-looking dates must carry a precision flag", green: 99.9, red: 99.5, assessed: P.customers, failed: 400, control: "Block credit offers until confirmed", ifFails: "Breaks the age check and the birthday trigger" },
  { id: "R8", group: "Income", cde: "C04", dim: "Completeness", kind: "B", rule: "Income present for every customer in the credit-offer population; no 0 or 99,999 placeholders", green: 99.5, red: 98, assessed: 50_000, failed: 1_200, control: "Exclude from credit offers (fail-closed)", ifFails: "Eligible customers left out of card offers" },
  { id: "R28", group: "Income", cde: "C04", dim: "Accuracy", kind: "B", rule: "The recorded income equals its verification evidence", green: 100, red: 100, assessed: 48_800, failed: 0, control: "Block credit offers", ifFails: "Offers credit below the MAS income floor" },
  { id: "R9", group: "Income", cde: "C05", dim: "Timeliness", kind: "B", rule: "Income verified within 12 months of the decision that uses it", green: 98, red: 95, assessed: 40_000, failed: 1_440, control: "Block the credit offer; request a MyInfo refresh", ifFails: "Approves an offer on outdated income" },
  { id: "R22", group: "Credit standing", cde: "C06", dim: "Accuracy", kind: "B", rule: "Days past due, recomputed from due and payment dates, equals the stored value", green: 99.9, red: 99.5, assessed: 60_000, failed: 30, control: "Block credit offers", ifFails: "Offers credit to a customer in arrears" },
  { id: "R23", group: "Credit standing", cde: "C06", dim: "Timeliness", kind: "T", rule: "Days past due refreshed before each daily Gate 2 run", green: 100, red: 100, assessed: 30, failed: 0, control: "Pause credit offers for the day", ifFails: "Uses stale arrears at Gate 2" },
  { id: "R30", group: "Marketing consent", cde: "C08-C09", dim: "Accuracy", kind: "T", rule: "Channel is one of the five approved values and purpose one of the four", green: 100, red: 100, assessed: 4_000_000, failed: 0, control: "The permission is treated as N", ifFails: "An unknown channel could escape the Do Not Call check" },
  { id: "R10", group: "Marketing consent", cde: "C07-C09", dim: "Completeness", kind: "T", rule: "A Y or N exists for every customer, channel and purpose combination", green: 100, red: 99.9, assessed: 4_000_000, failed: 960, control: "A missing value is treated as N", ifFails: "Misses customers who agreed; no breach" },
  { id: "R33", group: "Marketing consent", cde: "C10, C23", dim: "Consistency", kind: "B", rule: "No prompt was dispatched after the withdrawal’s effective time in the consent platform", green: 100, red: 100, assessed: P.promptsDispatched, failed: 7, shown: ">99.99%", control: "Detective only in November; prevented once the send-time check is live", ifFails: "Each failure is a prompt sent after an opt-out: a potential PDPA breach" },
  { id: "R12", group: "Marketing consent", cde: "C07", dim: "Consistency", kind: "T", rule: "The feature-store permission equals the consent platform, per combination", green: 100, red: 100, assessed: 4_000_000, failed: 640, control: "No prompt for that customer until the copies match", ifFails: "Decides at Gate 2 on a stale copy; customers blocked" },
  { id: "R11", group: "Marketing consent", cde: "C10", dim: "Timeliness", kind: "B", rule: "The engine’s copy of consent is updated within 24 hours of the withdrawal request", green: 100, red: 100, assessed: 3_000, failed: 18, control: "November: none (daily copy). Proposed: a send-time check against the consent platform", ifFails: "Lets stale permissions reach Gate 2" },
  { id: "R13", group: "Product holding", cde: "C11-C12", dim: "Accuracy", kind: "T", rule: "Product code and status are on the approved reference lists", green: 100, red: 99.9, assessed: 320_000, failed: 0, control: "Block offers for that customer", ifFails: "Misreads who holds what" },
  { id: "R14", group: "Product holding", cde: "C12", dim: "Consistency", kind: "B", rule: "No posted transactions after an account’s closure date, other than refunds and reversals", green: 99.9, red: 99.5, assessed: 5_000, failed: 15, control: "Block offers; operations review", ifFails: "Offers a product already held or closed" },
  { id: "R24", group: "Offer eligibility", cde: "C13", dim: "Accuracy", kind: "B", rule: "An independent Risk calculation gives the same outcome as the flag (1,000 daily samples and 12 boundary cases)", green: 100, red: 100, assessed: 30_360, failed: 0, control: "Suspend that rule version (sampled assurance, not per-record blocking)", ifFails: "Shows offers to ineligible customers" },
  { id: "R25", group: "Offer eligibility", cde: "C14", dim: "Completeness", kind: "T", rule: "Every eligibility decision carries an approved rule version and timestamp", green: 100, red: 100, assessed: 30_000_000, failed: 0, control: "The prompt is not sent", ifFails: "Leaves no audit trail for MAS or a complaint" },
  { id: "R31", group: "Prompt dispatch", cde: "C23", dim: "Accuracy", kind: "T", rule: "The dispatch timestamp equals the messaging gateway log within 60 seconds", green: 99.9, red: 99.5, assessed: P.promptsDispatched, failed: 600, control: "Count the customer as contacted; exclude the prompt from attribution", ifFails: "Breaks the frequency cap and weakens consent evidence" },
  { id: "R16", group: "Card transaction", cde: "C16-C17", dim: "Accuracy", kind: "B", rule: "Each posted transaction matches its scheme settlement record on amount and currency", green: 99.95, red: 99.5, assessed: P.cardTransactions, failed: 120, control: "Exclude mismatched transactions; a mismatch of S$5,000 or more triggers suspension", ifFails: "Misstates spend features and ROI" },
  { id: "R17", group: "Card transaction", cde: "C15", dim: "Completeness", kind: "T", rule: "Every scheme settlement record has a posted transaction with the same ID", green: 100, red: 99.9, assessed: P.cardTransactions, failed: 0, control: "Hold the feature run if below the red line", ifFails: "Under-counts spend" },
  { id: "R15", group: "Card transaction", cde: "C17", dim: "Conformity", kind: "T", rule: "Currency code is on the ISO 4217 list; decimals match the currency", green: 99.9, red: 99.5, assessed: P.cardTransactions, failed: 240, control: "Exclude the transaction from features", ifFails: "Distorts SGD spend and FX share" },
  { id: "R18", group: "Card transaction", cde: "C18", dim: "Conformity", kind: "T", rule: "Four-digit code is on the ISO 18245 list; not 0000", green: 99.5, red: 98, assessed: P.cardTransactions, failed: 4_800, control: "Exclude from category features", ifFails: "Misclassifies spend; cashback errors" },
  { id: "R19", group: "Card transaction", cde: "C18", dim: "Coverage", kind: "B", rule: "Every valid MCC maps to a spend category in the category map (RD01)", green: 99.5, red: 98, assessed: 1_195_200, failed: 34_661, control: "Exclude unmapped spend; a whole unmapped category triggers suspension", ifFails: "Travel spend left uncategorised; card offers missed" },
  { id: "R29", group: "Card transaction", cde: "C15", dim: "Uniqueness", kind: "T", rule: "Each transaction ID is stored once on the card platform", green: 99.99, red: 99.9, assessed: P.cardTransactions, failed: 60, shown: ">99.99%", control: "Drop the second copy before features and cashback", ifFails: "Double-counts spend and cashback" },
  { id: "R20", group: "Savings", cde: "C19", dim: "Accuracy", kind: "B", rule: "Each account’s balance equals the previous balance plus posted movements", green: 100, red: 99.95, assessed: 6_000_000, failed: 0, control: "Use the last good balance; block invest prompts for that customer", ifFails: "Prompts invest offers on cash the customer does not have" },
  { id: "R21", group: "Savings", cde: "C19", dim: "Timeliness", kind: "T", rule: "The end-of-day snapshot is in the feature store by 06:00 SGT", green: 100, red: 93.3, assessed: 30, failed: 1, control: "Use the previous snapshot; pause invest prompts if it is over 24 hours old", ifFails: "Nudges after the money has left" },
  { id: "R26", group: "Offer response", cde: "C20", dim: "Uniqueness", kind: "T", rule: "Each event ID is stored once; a second copy is a defect (repeat clicks with new IDs are valid)", green: 99.9, red: 99, assessed: 900_000, failed: 11_700, control: "November: detective only, the report used raw events. Proposed: drop duplicate copies before reporting and training", ifFails: "Double-counts conversions; overstates ROI" },
  { id: "R27", group: "Offer response", cde: "C21-C22", dim: "Accuracy", kind: "T", rule: "The offer ID is in the campaign catalogue and the outcome code is on the approved list", green: 99.5, red: 98, assessed: 888_300, failed: 2_665, control: "Exclude the event from ROI", ifFails: "Attributes results to the wrong campaign" },
  { id: "R32", group: "Offer response", cde: "C24", dim: "Consistency", kind: "B", rule: "Each response receipt timestamp is not earlier than its prompt’s dispatch timestamp", green: 99.9, red: 99.5, assessed: 888_300, failed: 355, control: "Exclude the response from attribution", ifFails: "Credits a response to a prompt the customer had not yet seen" },
];

export const passRate = (r: Rule) => ((r.assessed - r.failed) / r.assessed) * 100;
export const statusOf = (r: Rule): Status => {
  const p = passRate(r);
  return p >= r.green - 1e-9 ? "green" : p < r.red - 1e-9 ? "red" : "amber";
};
/** Pass rate as shown on the dashboard: two decimals, ">99.99%" where rounding would show 100.00% for a failing rule. */
export const resultText = (r: Rule) => {
  if (r.shown) return r.shown;
  const t = passRate(r).toFixed(2);
  return `${t === "100.00" && r.failed > 0 ? ">99.99" : t === "100.00" ? "100" : t}%`;
};
export const thresholdText = (r: Rule) => `${r.green}% / ${r.red}%`;
export const isZeroTolerance = (r: Rule) => r.green === 100 && r.red === 100;

export const RULES: Rule[] = RULES_RAW;
export const RULE = (id: string) => {
  const r = RULES_RAW.find((x) => x.id === id);
  if (!r) throw new Error(`unknown rule ${id}`);
  return r;
};

// Self-check on load, in dev: the report's headline counts.
export const COUNTS = {
  rules: RULES.length,
  red: RULES.filter((r) => statusOf(r) === "red").length,
  amber: RULES.filter((r) => statusOf(r) === "amber").length,
  green: RULES.filter((r) => statusOf(r) === "green").length,
  zeroTolerance: RULES.filter(isZeroTolerance).length,
};

/**
 * Figure 2 (trimmed report): rows are the ten CDE groups, columns the seven dimensions. Each cell lists its rules in the
 * order the report shows them ("worst rule shown first").
 */
export const HEAT_ROWS: { group: string; ids: string; tier: 1 | 2; cells: Partial<Record<Dimension, string[]>> }[] = [
  { group: "Customer identity", ids: "C01-C03", tier: 1, cells: { Accuracy: ["R5", "R6"], Completeness: ["R2"], Conformity: ["R7", "R4"], Consistency: ["R3"], Uniqueness: ["R1"] } },
  { group: "Income", ids: "C04-C05", tier: 1, cells: { Accuracy: ["R28"], Completeness: ["R8"], Timeliness: ["R9"] } },
  { group: "Credit standing", ids: "C06", tier: 1, cells: { Accuracy: ["R22"], Timeliness: ["R23"] } },
  { group: "Marketing consent", ids: "C07-C10", tier: 1, cells: { Accuracy: ["R30"], Completeness: ["R10"], Consistency: ["R33", "R12"], Timeliness: ["R11"] } },
  { group: "Product holding", ids: "C11-C12", tier: 1, cells: { Accuracy: ["R13"], Consistency: ["R14"] } },
  { group: "Offer eligibility", ids: "C13-C14", tier: 1, cells: { Accuracy: ["R24"], Completeness: ["R25"] } },
  { group: "Prompt dispatch", ids: "C23", tier: 1, cells: { Accuracy: ["R31"] } },
  { group: "Card transaction", ids: "C15-C18", tier: 2, cells: { Accuracy: ["R16"], Completeness: ["R17"], Conformity: ["R15", "R18"], Coverage: ["R19"], Uniqueness: ["R29"] } },
  { group: "Savings", ids: "C19", tier: 2, cells: { Accuracy: ["R20"], Timeliness: ["R21"] } },
  { group: "Offer response", ids: "C20-C22, C24", tier: 2, cells: { Accuracy: ["R27"], Consistency: ["R32"], Uniqueness: ["R26"] } },
];

/** Table 2 (trimmed report): the six red rules, as five rows (R11 and R33 are one consent issue). */
export const RED_TABLE: { rules: string[]; cde: string; cdeName: string; type: string; text: string; threshold: string; nov: string; effect: string }[] = [
  { rules: ["R11", "R33"], cde: "C10, C23", cdeName: "Consent timing", type: "Date · Timeliness and consistency", text: "R11 consent copy updated within 24 h of a withdrawal; R33 no prompt after its effective time", threshold: "100% / 100%", nov: "R11 99.40% · R33 >99.99%", effect: "Prompts reach customers who opted out: potential PDPA breach" },
  { rules: ["R26"], cde: "C20", cdeName: "Response event ID", type: "Identifier · Uniqueness", text: "R26 each event ID is stored once", threshold: "99.9% / 99%", nov: "98.70%", effect: "Conversions double-counted; ROI overstated; model mistrained" },
  { rules: ["R19"], cde: "C18", cdeName: "Merchant category code", type: "External reference · Coverage", text: "R19 every valid MCC maps to a spend category", threshold: "99.5% / 98%", nov: "97.10%", effect: "Travel spend left uncategorised; card offers missed" },
  { rules: ["R12"], cde: "C07", cdeName: "Consent permission", type: "Indicator · Consistency", text: "R12 feature-store value equals the consent platform", threshold: "100% / 100%", nov: "99.98%", effect: "Decision on a stale copy; customers blocked" },
  { rules: ["R8"], cde: "C04", cdeName: "Annual income", type: "Amount · Completeness", text: "R8 income present, no placeholders, for credit offers", threshold: "99.5% / 98%", nov: "97.60%", effect: "Eligible customers left out of card offers" },
];

/** "Gaps and priorities" (trimmed report), ranked by exposure, not failure count. */
export const GAPS = [
  { n: 1, title: "Consent", line: "Fewest failures, but nothing contained it: each late prompt is a potential PDPA breach.", tag: "Uncontained" },
  { n: 2, title: "Duplicate response events", line: "Campaign ROI reported at 72.8% against 58.4% corrected.", tag: "Uncontained" },
  { n: 3, title: "Unmapped MCCs", line: "Missed cross-selling; the financial scale needs controlled measurement.", tag: "Contained" },
  { n: 4, title: "Missing income", line: "Eligible customers excluded; the financial scale needs controlled measurement.", tag: "Contained" },
];

/** Appendix: what the red rules cost (v16 Tables D8-D10). TODO: confirm the population-dependent counts with the teammate. */
export const COSTS = [
  { issue: "Prompts after opt-out", rules: "R11, R33", customers: "5 customers received 7 prompts; 18 withdrawals were delayed", exposure: "Potential PDPA penalty of up to S$1 million or 10% of Singapore turnover, whichever is higher (a maximum exposure, not an expected loss)", range: "", contained: false, control: "No send-time check; R33 detective only", next: "Shared suppression list and send-time check" },
  { issue: "Duplicate response events", rules: "R26", customers: "None directly; board reporting and model training affected", exposure: "Campaign ROI overstated by 14 points", range: "8 to 24 points across scenarios", contained: false, control: "Report built on raw events", next: "De-duplicate and restate ROI" },
  { issue: "Unmapped MCCs", rules: "R19", customers: "About 1,500 now; 4,250 a year", exposure: "About S$20,400 a year of missed contribution", range: "S$6,800 low · S$40,800 high", contained: true, control: "Unmapped spend excluded", next: "Map the missing codes" },
  { issue: "Consent copy mismatch", rules: "R12", customers: "640 customer-channel-purpose combinations blocked from prompts", exposure: "Small: missed prompts only", range: "", contained: true, control: "Affected customers blocked", next: "Intraday refresh" },
  { issue: "Missing income", rules: "R8", customers: "1,200 now; 2,850 a year excluded from card offers", exposure: "About S$4,100 a year of missed contribution", range: "S$1,400 low · S$8,200 high", contained: true, control: "Excluded from credit offers", next: "MyInfo income prompt before a card invite" },
];
/** v16 Table D9/D10 assumptions behind the estimates. */
export const COST_BASIS = `Estimates assume S$120 of first-year contribution per active cardholder. R26: ${P.roiPrompted.toLocaleString("en-US")} customers prompted and a random holdout of ${P.roiHoldout.toLocaleString("en-US")}; reported ROI 72.8% against 58.4% corrected. Low case 2% conversion and S$80; high case 6% and S$160.`;

/** v16 Tables D11 and D12. Target dates: TODO confirm; some fall before the 7 Dec 2026 presentation. */
export const REMEDIATION_RED = [
  { priority: 1, rules: "R11, R33 Consent", cause: "Email unsubscribes reach the consent platform in a nightly batch, and the engine had no send-time check", owner: "Head of Marketing; DPO oversees", tactical: "Write each withdrawal to a shared suppression list at once, post it to the consent platform in real time, add a send-time check; contact the 5 customers and log the incidents with the DPO", strategic: "Real-time consent API called by Gate 2", target: "4 Dec 2026 (tactical) · 31 Jan 2027 (strategic)", retest: "R33 at 100% and R11 at 100% for 14 consecutive days" },
  { priority: 2, rules: "R26 Event uniqueness", cause: "The app resends the same event after a network timeout; delivery is not idempotent", owner: "Head of Marketing; app engineering supports", tactical: "De-duplicate on event ID in the Curate layer and restate November ROI", strategic: "Idempotent event delivery in the next app release", target: "9 Dec 2026 (tactical) · 15 Jan 2027 (strategic)", retest: "Duplicates at or below 0.1% for two consecutive weeks; restated ROI signed off by Finance" },
  { priority: 3, rules: "R19 MCC coverage", cause: "New MCCs from a card-scheme update were not added to the category map (RD01)", owner: "Head of Cards", tactical: "Map the missing codes and rebuild features", strategic: "Map updates under change control for each scheme release, with a daily unmapped-code alert", target: "9 Dec 2026 (tactical) · 31 Jan 2027 (strategic)", retest: "At or above 99.5% for three consecutive weekly runs; no code unmapped for more than 7 days" },
  { priority: 4, rules: "R12 Consent consistency", cause: "The feature store copies consent once a day, so intraday changes lag", owner: "Head of Marketing", tactical: "Intraday refresh, with mismatched records blocked meanwhile", strategic: "The same consent API as R11", target: "11 Dec 2026 (tactical) · 31 Jan 2027 (strategic)", retest: "100% match for 14 consecutive days" },
  { priority: 5, rules: "R8 Income completeness", cause: "The savings-only onboarding journey does not request income from MyInfo", owner: "Head of Credit Risk", tactical: "Ask for MyInfo income before a card invite", strategic: "Request income at onboarding where the customer consents", target: "31 Dec 2026 (tactical) · 31 Mar 2027 (strategic)", retest: "At or above 99.5% for one full month" },
];
export const REMEDIATION_AMBER = [
  { rule: "R1 Customer ID uniqueness", cause: "Customers re-onboarding after closing an account receive a new ID", why: "Both IDs are blocked from offers, so no wrong offer is sent", action: "Merge duplicates and reuse IDs on re-onboarding", owner: "Head of Consumer Banking", target: "31 Dec 2026" },
  { rule: "R7 Date of birth plausibility", cause: "Some manually onboarded customers' documents show only the year of birth, and 1 January was recorded without the precision flag", why: "R6 verifies these dates to the year only; credit offers stay blocked until the date is confirmed", action: "Set the precision flag and ask the customers to confirm their full date", owner: "Head of Operations (KYC)", target: "31 Dec 2026" },
  { rule: "R9 Income timeliness", cause: "Income not refreshed after 12 months", why: "Offers are blocked and a refresh is requested; only revenue is lost", action: "Automated MyInfo refresh reminder", owner: "Head of Credit Risk", target: "31 Jan 2027" },
  { rule: "R10 Consent completeness", cause: "A new purpose was added without default records for existing customers", why: "A missing value counts as N, so there is no breach", action: "Back-fill N records for new purposes", owner: "Head of Marketing", target: "31 Dec 2026" },
  { rule: "R14 Account status consistency", cause: "Late merchant credits the rule does not yet recognise", why: "Fifteen accounts, each reviewed by operations", action: "Refine the rule’s exclusions", owner: "Head of Consumer Banking", target: "31 Dec 2026" },
  { rule: "R21 Snapshot timeliness", cause: "One overrun of the end-of-day batch", why: "The previous snapshot is used, and invest prompts pause if it is over 24 hours old", action: "Batch-overrun alert", owner: "Head of Deposits", target: "31 Dec 2026" },
];

/** What each component copy shows (slides new-12 to new-14). Wording from the trimmed report's Table 2 and Figure 2 where it covers the rule, v16 otherwise. */
export const COMPONENT_COPY = {
  crossSell: {
    // TODO: "Credit bureau grade (bought)" has no equivalent CDE in the teammate's work; kept from the old slide.
    // TODO: "Wrong offer terms: S$50 shown, not S$5" (and the offer-table EUC root cause and fix) has no equivalent in her work; kept from the old slide.
    dataUsed: ["Account status", "Transaction amount", "Savings end-of-day balance", "Income and verified date", "Consent and effective time", "Flag and rule version", "Credit bureau grade (bought) ~~illustrative~~"],
    wrong: "**1,200 credit-offer customers have no income on file.** The savings snapshot ran late **once in 30 runs**, and an offer showed **S$50 instead of S$5** ~~illustrative~~.",
    root: "Root cause (hypothesis): savings-only onboarding does not ask for income; one batch overrun; EUC (offer table in a spreadsheet)",
    fix: ["Tactical: **Leave missing-income customers out of credit offers.** Use the previous savings snapshot; pause invest prompts if it is over 24 hours old.", "Strategic: **Ask for MyInfo income before a card invite.** Alert on batch overruns; move the offer table into a controlled system."],
    control: ["**Tier 1, blocked at once.** Income present: **red** (97.60%). Income under 12 months old: **amber** (96.40%). No posting after account closure: **amber** (99.70%).", "**Tier 2.** Savings snapshot ready by 06:00: **amber** (96.67%)."],
  },
  targeting: {
    dataUsed: ["Customer ID", "NRIC/FIN token", "Date of birth", "Consent permission value", "Consent effective time", "Account status", "Prompt dispatch time", "Response event ID"],
    wrong: "**7 prompts reached 5 customers who had already opted out.** 18 opt-outs took over 24 hours to apply. Duplicate response events inflated ROI: **72.8% reported against 58.4%**.",
    root: "Root cause (hypothesis): unsubscribes reach the consent platform in a nightly batch; the app resends events after a timeout.",
    fix: ["Tactical: **Write each withdrawal to a shared suppression list straight away**, check it again at send time, and remove duplicate events and restate ROI.", "Strategic: **Real-time consent API at Gate 2**, and idempotent event delivery."],
    control: ["**Tier 1, blocked at once.** Consent copied within 24 h (99.40%), no prompt after opt-out (>99.99%) and consent copies match (99.98%) are all **red**.", "One ID per NRIC/FIN token: **amber** (99.93%).", "**Tier 2.** Response event ID stored once: **red** (98.70%)."],
    bar: "7 prompts reached 5 customers after they opted out, because no send-time check was in place.",
  },
  experience: {
    // TODO: "Not marketing: no consent needed to show own data" has no equivalent in the teammate's work; kept from the old slide.
    dataUsed: ["Customer ID", "Transaction amount and currency", "Merchant category code", "MCC-to-category map", "Savings end-of-day balance", "Date of birth (birthday treat)", "Not marketing: no consent needed to show own data"],
    wrong: "Only **97.10% of transactions map to a category**, so 34,661 drop out of “spend by category”. **400 dates of birth are invalid**, which holds back the birthday treat.",
    root: "Root cause (hypothesis): new MCCs from a card-scheme update were not added to the category map (RD01).",
    fix: ["Tactical: **Show unmapped spend as “Uncategorised”**, never a guess. Map the missing codes and confirm full dates of birth.", "Strategic: **Put map updates under change control** for every card-scheme release, with a daily alert for unmapped codes."],
    control: ["**Tier 2.** Every valid MCC maps to a category: **red** (97.10%). Valid ISO 18245 code: **green** (99.60%).", "**Tier 1.** Date of birth valid: **amber** (99.80%).", "The category map owner checks 200 mapped codes each month."],
    // TODO: a wrong mapping still passes R19, so each mapping also needs a correctness check (v16 Table B5).
    bar: "A wrong MCC mapping still passes the coverage rule, so the category map also gets a correctness check.",
  },
};

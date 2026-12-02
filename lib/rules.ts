/**
 * The data quality gate: risk-tiered rules, mirroring slide 10.
 *   Tier 1 (100%):  Customer ID, NRIC, consent, card status, offer terms
 *   Tier 2 (99.5%): date of birth, transaction amount, balance as-of time
 *   Tier 3 (97.5%): merchant category code (moved to Tier 2 for the dashboard)
 * Thresholds are population pass rates. In the demo each rule is applied to one record,
 * and a Tier 1 failure is a hard stop: the prompt is held, never guessed.
 */
import {
  APPROVED_OFFERS,
  DEMO_NOW,
  MCC_TABLE,
  MERCHANT_NAME_HINTS,
  type ComponentId,
  type CustomerRecord,
  type GoldenSources,
  type Offer,
  type Transaction,
} from "@/data/scenarios";

export type Tier = 1 | 2 | 3;
export const TIER_THRESHOLD: Record<Tier, string> = { 1: "100%", 2: "99.5%", 3: "97.5%" };

export type FieldKey =
  | "customerId"
  | "nric"
  | "consent"
  | "cardStatus"
  | "offerTerms"
  | "dateOfBirth"
  | "transactionAmount"
  | "balanceAsOf"
  | "merchantCode";

export const FIELDS: Record<FieldKey, { label: string; tier: Tier }> = {
  customerId: { label: "Customer ID", tier: 1 },
  nric: { label: "NRIC / FIN", tier: 1 },
  consent: { label: "Consent", tier: 1 },
  cardStatus: { label: "Card status", tier: 1 },
  offerTerms: { label: "Offer terms", tier: 1 },
  dateOfBirth: { label: "Date of birth", tier: 2 },
  transactionAmount: { label: "Transaction amount", tier: 2 },
  balanceAsOf: { label: "Balance as-of time", tier: 2 },
  merchantCode: { label: "Merchant code", tier: 3 },
};

/** Criticality is judged through the lens of the data consumer. */
export function tierFor(field: FieldKey, component: ComponentId): Tier {
  if (field === "merchantCode" && component === "dashboard") return 2;
  return FIELDS[field].tier;
}

/** Service levels: the engine refuses a field older than this. */
export const SERVICE_LEVEL_HOURS = { cardStatus: 1, savingsBalance: 24 };

/** Results from our synthetic test (slide 11), shown as tooltips. */
export const TEST_RESULTS: Partial<Record<FieldKey, string>> = {
  customerId: "99.20%",
  consent: "99.76%",
  dateOfBirth: "99.02%",
  balanceAsOf: "95.73%",
  merchantCode: "99.48% pass; 2.8% hidden errors",
  offerTerms: "97.50%",
};

export type CheckStatus = "pass" | "fail" | "fixed";
export interface Check {
  field: FieldKey;
  label: string;
  tier: Tier;
  status: CheckStatus;
  detail: string;
}

const hoursOld = (iso: string) => (new Date(DEMO_NOW).getTime() - new Date(iso).getTime()) / 3_600_000;
const fmtAge = (h: number) => (h < 1 ? `${Math.round(h * 60)} min old` : `${Math.round(h)} h old`);

function check(field: FieldKey, component: ComponentId, status: CheckStatus, detail: string): Check {
  return { field, label: FIELDS[field].label, tier: tierFor(field, component), status, detail };
}

// Individual rules ------------------------------------------------------------

export function ruleCustomerIdUnique(rec: CustomerRecord, all: CustomerRecord[], c: ComponentId, gateOn: boolean): Check {
  const sameNric = all.filter((r) => r.nricHash === rec.nricHash);
  if (sameNric.length <= 1) return check("customerId", c, "pass", "One ID per hashed NRIC");
  return check(
    "customerId",
    c,
    gateOn ? "fixed" : "fail",
    gateOn ? `${sameNric.length} IDs, one NRIC: merged` : `${sameNric.length} IDs share one NRIC`,
  );
}

export function ruleConsent(rec: CustomerRecord, golden: GoldenSources, c: ComponentId): Check {
  const reg = golden.consentRegister.flag;
  if (rec.consent.flag == null) return check("consent", c, "fail", "Blank: default deny");
  if (reg !== rec.consent.flag) return check("consent", c, "fail", `Register says ${reg}, copy says ${rec.consent.flag}`);
  if (reg !== "Y") return check("consent", c, "fail", "No marketing consent");
  return check("consent", c, "pass", "Register read at send time: Y");
}

export function ruleCardStatusFresh(rec: CustomerRecord, c: ComponentId): Check {
  const h = hoursOld(rec.cardStatus.asOf);
  if (h > SERVICE_LEVEL_HOURS.cardStatus)
    return check("cardStatus", c, "fail", `${fmtAge(h)}; service level ${SERVICE_LEVEL_HOURS.cardStatus} h`);
  return check("cardStatus", c, "pass", `${rec.cardStatus.value}, ${fmtAge(h)}`);
}

export function ruleOfferTerms(offer: Offer, c: ComponentId): Check {
  const approved = APPROVED_OFFERS[offer.offerId];
  if (!approved) return check("offerTerms", c, "fail", "Offer not in approved catalogue");
  if (approved.voucherSGD !== offer.voucherSGD)
    return check("offerTerms", c, "fail", `Table S$${offer.voucherSGD}; approved S$${approved.voucherSGD}`);
  return check("offerTerms", c, "pass", "Matches approved catalogue");
}

export function ruleDobMatchesMyInfo(rec: CustomerRecord, golden: GoldenSources, c: ComponentId): Check {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(rec.dateOfBirth) || rec.dateOfBirth === "1900-01-01")
    return check("dateOfBirth", c, "fail", "Missing or default value");
  if (rec.dateOfBirth !== golden.myInfoDob) return check("dateOfBirth", c, "fail", "Does not match MyInfo");
  return check("dateOfBirth", c, "pass", "Matches MyInfo");
}

export function ruleTransactionAmount(txns: Transaction[], c: ComponentId): Check {
  const bad = txns.filter((t) => !(typeof t.amount === "number" && t.amount > 0));
  if (bad.length) return check("transactionAmount", c, "fail", `${bad.length} missing or zero`);
  return check("transactionAmount", c, "pass", `${txns.length} transaction${txns.length === 1 ? "" : "s"} valid`);
}

export function ruleBalanceFresh(rec: CustomerRecord, c: ComponentId): Check {
  const h = hoursOld(rec.savingsBalance.asOf);
  if (h > SERVICE_LEVEL_HOURS.savingsBalance)
    return check("balanceAsOf", c, "fail", `${fmtAge(h)}; service level ${SERVICE_LEVEL_HOURS.savingsBalance} h`);
  return check("balanceAsOf", c, "pass", fmtAge(h));
}

/** Is this one transaction's merchant code trustworthy? */
export function mccProblem(t: Transaction): string | null {
  const entry = MCC_TABLE[t.mcc];
  if (!/^\d{4}$/.test(t.mcc)) return "missing or invalid code";
  if (!entry) return `code ${t.mcc} not in mapping table`;
  const hint = MERCHANT_NAME_HINTS.find((h) => h.pattern.test(t.merchant));
  if (hint && hint.category !== entry.category) return `${t.mcc} is ${entry.category.toLowerCase()}; name says ${hint.category.toLowerCase()}`;
  if (entry.generic) return `generic code ${t.mcc}`;
  return null;
}

export function ruleMerchantCodes(txns: Transaction[], c: ComponentId): Check {
  const bad = txns.filter((t) => mccProblem(t));
  if (bad.length) return check("merchantCode", c, "fail", `${bad.length} suspect: ${mccProblem(bad[0])}`);
  return check("merchantCode", c, "pass", `${txns.length} codes valid`);
}

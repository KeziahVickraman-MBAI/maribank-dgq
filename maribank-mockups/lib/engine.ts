/**
 * A toy Next Best Action engine. It only chooses among pre-approved offers.
 * Steps: (1) integrate records (the gate merges duplicates), (2) find triggers in
 * behaviour, (3) eligibility rules, (4) pick at most ONE prompt per customer per day,
 * (5) data quality gate: hold the prompt if any rule fails.
 */
import {
  DEMO_NOW,
  DEMO_TODAY,
  MCC_TABLE,
  PEER_DINING_GAP,
  type ComponentId,
  type CustomerRecord,
  type Offer,
  type Scenario,
  type Snapshot,
  type Transaction,
} from "@/data/scenarios";
import {
  mccProblem,
  ruleBalanceFresh,
  ruleCardStatusFresh,
  ruleConsent,
  ruleCustomerIdUnique,
  ruleDobMatchesMyInfo,
  ruleMerchantCodes,
  ruleOfferTerms,
  ruleTransactionAmount,
  type Check,
} from "@/lib/rules";

export type DataMode = "clean" | "dirty";

export interface Prompt {
  customerId: string;
  offerId: string;
  product: Offer["product"];
  kind: "loan" | "travel" | "invest" | "birthday" | "activation";
  headline: string;
  body: string;
  cta: string;
  campaignId?: string;
  context: { label: string; value: string }; // the row under the card, e.g. the purchase
}

export interface DashboardCategory {
  name: string;
  amount: number;
  uncategorised?: boolean;
  merchants: string[];
}
export interface Dashboard {
  total: number;
  categories: DashboardCategory[];
  ageGroup: string;
  diningGap: number;
  balance: { value: number; asOf: string };
}

export type Outcome = "correct" | "wrong" | "held" | "fixed";

export interface EngineResult {
  firstName: string;
  prompts: Prompt[]; // what the customer sees today
  dashboard?: Dashboard;
  checks: Check[];
  gateOn: boolean;
  outcome: Outcome;
  caption: string;
}

// ---------------------------------------------------------------------------

const LARGE_PURCHASE = 1_500;
const IDLE_CASH = 10_000;
const LOAN_MONTHS = 12;
const hoursOld = (iso: string) => (new Date(DEMO_NOW).getTime() - new Date(iso).getTime()) / 3_600_000;
const money = (n: number) => n.toLocaleString("en-SG", { maximumFractionDigits: 0 });

/** 10% holdout group, chosen by a stable hash of the customer ID. */
export function inHoldout(customerId: string) {
  let h = 0;
  for (const ch of customerId) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return h % 10 === 0;
}

function fill(text: string, vars: Record<string, string | number>) {
  return text.replace(/\{(\w+)\}/g, (_, k) => String(vars[k] ?? `{${k}}`));
}

function makePrompt(rec: CustomerRecord, offer: Offer, kind: Prompt["kind"], vars: Record<string, string | number>, context: Prompt["context"]): Prompt {
  return {
    customerId: rec.customerId,
    offerId: offer.offerId,
    product: offer.product,
    kind,
    headline: offer.headline,
    body: fill(offer.body, vars),
    cta: offer.cta,
    campaignId: offer.campaignId,
    context,
  };
}

/** Steps 2 to 4: triggers, eligibility, and the one best prompt for this record. */
function decide(component: ComponentId, rec: CustomerRecord, snap: Snapshot): { prompt: Prompt; offer: Offer; txns: Transaction[] } | null {
  const offer = (id: string) => snap.offerTable.find((o) => o.offerId === id)!;
  const txns = snap.transactions.filter((t) => t.customerId === rec.customerId || t.customerId === rec.customerId.replace(/-B$/, ""));
  const recent = txns.filter((t) => hoursOld(t.time) <= 72);

  if (component === "crosssell") {
    // Ranked: loan after a large purchase > travel card prompt > invest.
    const big = recent.find((t) => t.amount > LARGE_PURCHASE && !MCC_TABLE[t.mcc]?.travel);
    if (big && rec.cardStatus.value === "active" && !rec.latePayment && rec.consent.flag === "Y") {
      const o = offer("OFR-LOAN-12");
      return { offer: o, txns: [big], prompt: makePrompt(rec, o, "loan", { amount: money(big.amount), merchant: big.merchant, months: LOAN_MONTHS }, { label: "Card purchase, yesterday", value: `${big.merchant} · S$${money(big.amount)}` }) };
    }
    const travel = recent.filter((t) => MCC_TABLE[t.mcc]?.travel);
    if (travel.length && rec.cardStatus.value === "active" && rec.consent.flag === "Y") {
      const o = offer("OFR-CARD-TRAVEL");
      const total = travel.reduce((s, t) => s + t.amount, 0);
      return { offer: o, txns: travel, prompt: makePrompt(rec, o, "travel", { voucher: o.voucherSGD ?? 0 }, { label: "Travel bookings, this week", value: `Flights and hotel · S$${money(total)}` }) };
    }
    if (rec.savingsBalance.value > IDLE_CASH && rec.consent.flag === "Y") {
      const o = offer("OFR-INVEST-IDLE");
      return { offer: o, txns: [], prompt: makePrompt(rec, o, "invest", { balance: money(rec.savingsBalance.value) }, { label: "Mari Savings Account", value: `S$${money(rec.savingsBalance.value)}` }) };
    }
    return null;
  }

  if (component === "targeting") {
    if (inHoldout(rec.customerId) || rec.consent.flag !== "Y") return null;
    if (rec.dateOfBirth.slice(5) === DEMO_TODAY.slice(5) && rec.cardStatus.value === "active") {
      const o = offer("OFR-BDAY");
      return { offer: o, txns: [], prompt: makePrompt(rec, o, "birthday", {}, { label: "Birthday code", value: "••••  ••••" }) };
    }
    if (rec.cardStatus.value === "inactive") {
      const o = offer("OFR-ACTIVATE");
      return { offer: o, txns: [], prompt: makePrompt(rec, o, "activation", {}, { label: "Mari Credit Card", value: "Not activated yet" }) };
    }
  }
  return null;
}

/** Step 5: the checks a prompt depends on. */
function checksFor(component: ComponentId, kind: Prompt["kind"] | "dashboard", rec: CustomerRecord, snap: Snapshot, offer: Offer | null, txns: Transaction[], gateOn: boolean): Check[] {
  const c = component;
  const id = ruleCustomerIdUnique(rec, snap.records, c, gateOn);
  switch (kind) {
    case "loan":
      return [id, ruleConsent(rec, snap.golden, c), ruleCardStatusFresh(rec, c), ruleTransactionAmount(txns, c), ruleOfferTerms(offer!, c)];
    case "travel":
      return [id, ruleConsent(rec, snap.golden, c), ruleCardStatusFresh(rec, c), ruleMerchantCodes(txns, c), ruleOfferTerms(offer!, c)];
    case "invest":
      return [id, ruleConsent(rec, snap.golden, c), ruleBalanceFresh(rec, c), ruleOfferTerms(offer!, c)];
    case "birthday":
      return [id, ruleConsent(rec, snap.golden, c), ruleDobMatchesMyInfo(rec, snap.golden, c), ruleCardStatusFresh(rec, c), ruleOfferTerms(offer!, c)];
    case "activation":
      return [id, ruleConsent(rec, snap.golden, c), ruleCardStatusFresh(rec, c), ruleOfferTerms(offer!, c)];
    case "dashboard":
      return [id, ruleTransactionAmount(snap.transactions, c), ruleMerchantCodes(snap.transactions, c), ruleBalanceFresh(rec, c)];
  }
}

function ageGroup(dob: string) {
  const [y, m, d] = dob.split("-").map(Number);
  const [ty, tm, td] = DEMO_TODAY.split("-").map(Number);
  const age = ty - y - (tm < m || (tm === m && td < d) ? 1 : 0);
  const lo = Math.floor(age / 5) * 5;
  return `${lo}–${lo + 4}`;
}

function buildDashboard(rec: CustomerRecord, txns: Transaction[], gateOn: boolean): Dashboard {
  const map = new Map<string, DashboardCategory>();
  for (const t of txns) {
    const suspect = gateOn && mccProblem(t);
    const name = suspect ? "Uncategorised" : (MCC_TABLE[t.mcc]?.category ?? "Shopping"); // without the gate, unknown codes fall to the default bucket
    const cat = map.get(name) ?? { name, amount: 0, merchants: [], uncategorised: !!suspect };
    cat.amount += t.amount;
    cat.merchants.push(t.merchant);
    map.set(name, cat);
  }
  const categories = [...map.values()].sort((a, b) => b.amount - a.amount);
  return {
    total: categories.reduce((s, c) => s + c.amount, 0),
    categories,
    ageGroup: ageGroup(rec.dateOfBirth),
    diningGap: PEER_DINING_GAP.percentLess,
    balance: rec.savingsBalance,
  };
}

const promptKey = (ps: Prompt[]) => ps.map((p) => `${p.offerId}|${p.body}`).join("§");

export function runScenario(scenario: Scenario, mode: DataMode, gateOn: boolean): EngineResult {
  const snap = mode === "clean" ? scenario.clean : scenario.dirty;
  const component = scenario.component;

  // Step 1: integrate. The gate merges records that share a hashed NRIC.
  const people = gateOn
    ? snap.records.filter((r, i, all) => all.findIndex((x) => x.nricHash === r.nricHash) === i)
    : snap.records;
  const primary = people[0];

  if (component === "dashboard") {
    const checks = checksFor(component, "dashboard", primary, snap, null, [], gateOn);
    const dashboard = buildDashboard(primary, snap.transactions, gateOn);
    const anyFail = checks.some((c) => c.status === "fail");
    const outcome: Outcome = mode === "clean" ? "correct" : gateOn ? "fixed" : anyFail ? "wrong" : "correct";
    return { firstName: primary.firstName, prompts: [], dashboard, checks, gateOn, outcome, caption: captionFor(scenario, mode, gateOn) };
  }

  // Steps 2 to 5, per customer record. At most one prompt per record per day.
  const prompts: Prompt[] = [];
  let checks: Check[] = [];
  for (const rec of people) {
    const d = decide(component, rec, snap);
    if (!d) continue;
    const cs = checksFor(component, d.prompt.kind, rec, snap, d.offer, d.txns, gateOn);
    if (!checks.length) checks = cs;
    const blocked = gateOn && cs.some((c) => c.status === "fail");
    if (!blocked) prompts.push(d.prompt);
  }

  // Compare with what the engine does on the clean data (the truth for this customer).
  let outcome: Outcome;
  if (mode === "clean") outcome = "correct";
  else if (gateOn && checks.some((c) => c.status === "fail")) outcome = "held";
  else if (gateOn && checks.some((c) => c.status === "fixed")) outcome = "fixed";
  else {
    const truth = runScenario(scenario, "clean", false).prompts;
    const truthOk = sameAsTruth(scenario, prompts, truth);
    outcome = truthOk ? "correct" : "wrong";
  }
  return { firstName: primary.firstName, prompts, checks, gateOn, outcome, caption: captionFor(scenario, mode, gateOn) };
}

/** The dirty world has its own truth (golden sources). A prompt is wrong if the golden sources contradict it. */
function sameAsTruth(scenario: Scenario, shown: Prompt[], cleanPrompts: Prompt[]) {
  const g = scenario.dirty.golden;
  const rec = scenario.dirty.records[0];
  if (shown.length > 1) return false; // same person prompted twice
  if (g.consentRegister.flag !== "Y" && shown.length) return false;
  if (g.myInfoDob !== rec.dateOfBirth && shown.some((p) => p.kind === "birthday")) return false;
  if (g.cardSystem.status !== rec.cardStatus.value && shown.length) return false;
  if (g.coreBankingBalance !== rec.savingsBalance.value && shown.some((p) => p.kind === "invest")) return false;
  return promptKey(shown) === promptKey(cleanPrompts);
}

function captionFor(s: Scenario, mode: DataMode, gateOn: boolean) {
  if (mode === "clean") return s.caption.clean;
  return gateOn ? s.caption.gated : s.caption.dirty;
}

/**
 * ALL DEMO DATA LIVES HERE. Everything is synthetic: no real customers.
 *
 * How it works
 * ------------
 * Each scenario has two "worlds":
 *   - clean: the engine's copy of the data matches the golden sources.
 *   - dirty: something changed (or was typed wrong) and the engine's copy did not keep up.
 * The same Next Best Action engine (lib/engine.ts) runs on both. The data quality
 * gate (lib/rules.ts) can be switched on to check the engine's copy before a prompt is sent.
 *
 * To edit copy, amounts, dates or names: change the values below and save.
 * The phone, the checks list and the caption all update from this file.
 */

// The demo clock: presentation day, 9:41am Singapore time.
export const DEMO_NOW = "2026-12-07T09:41:00+08:00";
export const DEMO_TODAY = "2026-12-07";

export type ComponentId = "crosssell" | "targeting" | "dashboard";
export type CardStatus = "active" | "inactive" | "blocked";

/** A value plus the time it was last refreshed (field-level as-of time). */
export interface Timed<T> {
  value: T;
  asOf: string;
}

/** One customer record in the engine's Customer 360 copy (never a golden source). */
export interface CustomerRecord {
  customerId: string;
  nricHash: string; // hashed NRIC / FIN, synthetic
  firstName: string;
  dateOfBirth: string; // YYYY-MM-DD, engine's copy
  cardStatus: Timed<CardStatus>;
  savingsBalance: Timed<number>;
  consent: { flag: "Y" | "N" | null; at: string | null }; // engine's copy of the marketing consent
  latePayment: boolean;
  bureauGrade: string; // bought from the credit bureau
}

export interface Transaction {
  id: string;
  customerId: string;
  time: string;
  merchant: string;
  amount: number; // S$
  mcc: string; // merchant category code, from Mastercard
}

/** What the golden sources say right now. The gate reads these at send time. */
export interface GoldenSources {
  myInfoDob: string; // Singpass MyInfo
  consentRegister: { flag: "Y" | "N"; at: string };
  cardSystem: { status: CardStatus; changedAt: string };
  coreBankingBalance: number;
}

/** An offer row. `voucherSGD` is the term most likely to be mistyped. */
export interface Offer {
  offerId: string;
  product: "Instant Loan" | "Mari Credit Card" | "Mari Invest";
  headline: string;
  /** {amount} {merchant} {voucher} {balance} {months} are filled in by the engine. */
  body: string;
  cta: string;
  voucherSGD: number | null;
  campaignId?: string;
}

// ---------------------------------------------------------------------------
// OFFER TABLE
// APPROVED_OFFERS = the controlled catalogue (maker-checker, approved by Compliance).
// The engine reads its own copy (`offerTable` in each snapshot), which in the dirty
// world can be a spreadsheet with a typo.
// ---------------------------------------------------------------------------
export const APPROVED_OFFERS: Record<string, Offer> = {
  "OFR-LOAN-12": {
    offerId: "OFR-LOAN-12",
    product: "Instant Loan",
    headline: "Spread the cost",
    body: "Spread your S${amount} {merchant} purchase over {months} months with Instant Loan.",
    cta: "See my plan",
    voucherSGD: null,
  },
  "OFR-CARD-TRAVEL": {
    offerId: "OFR-CARD-TRAVEL",
    product: "Mari Credit Card",
    headline: "Travelling soon?",
    body: "Use your Mari Credit Card overseas and get a S${voucher} travel voucher on your first overseas spend.",
    cta: "Claim my voucher",
    voucherSGD: 5,
  },
  "OFR-INVEST-IDLE": {
    offerId: "OFR-INVEST-IDLE",
    product: "Mari Invest",
    headline: "Put idle cash to work",
    body: "S${balance} has sat in your savings for 30 days. See how Mari Invest works.",
    cta: "Explore Mari Invest",
    voucherSGD: null,
  },
  "OFR-BDAY": {
    offerId: "OFR-BDAY",
    product: "Mari Credit Card",
    headline: "Happy birthday!",
    body: "Claim your birthday code for Shopee spend with Mari Credit Card here!",
    cta: "Claim my code",
    voucherSGD: 5,
    campaignId: "CMP-BDAY-2612",
  },
  "OFR-ACTIVATE": {
    offerId: "OFR-ACTIVATE",
    product: "Mari Credit Card",
    headline: "Your card is ready",
    body: "Activate your Mari Credit Card in one tap and start earning cashback.",
    cta: "Activate my card",
    voucherSGD: null,
    campaignId: "CMP-ACT-2612",
  },
};

const offers = () => Object.values(APPROVED_OFFERS).map((o) => ({ ...o }));

// ---------------------------------------------------------------------------
// MERCHANT CATEGORY CODES -> dashboard categories (the mapping table)
// `generic: true` marks codes that are valid but tell us nothing (rules treat them as suspect).
// ---------------------------------------------------------------------------
export const MCC_TABLE: Record<string, { category: string; description: string; generic?: boolean; travel?: boolean }> = {
  "5411": { category: "Groceries", description: "Grocery stores, supermarkets" },
  "5812": { category: "Dining", description: "Restaurants" },
  "5814": { category: "Dining", description: "Fast food" },
  "4121": { category: "Transport", description: "Taxis and ride-hailing" },
  "4111": { category: "Transport", description: "Local commuter transport" },
  "5311": { category: "Shopping", description: "Department stores" },
  "5722": { category: "Shopping", description: "Household appliance stores" },
  "5999": { category: "Shopping", description: "Miscellaneous retail", generic: true },
  "7399": { category: "Shopping", description: "Business services, not elsewhere classified", generic: true },
  "8062": { category: "Health", description: "Hospitals" },
  "8011": { category: "Health", description: "Doctors" },
  "4511": { category: "Travel", description: "Airlines", travel: true },
  "7011": { category: "Travel", description: "Hotels and lodging", travel: true },
};

/** Merchant-name check: words in a merchant name that contradict a retail code. */
export const MERCHANT_NAME_HINTS: { pattern: RegExp; category: string }[] = [
  { pattern: /hospital|medical|clinic|health/i, category: "Health" },
  { pattern: /airline|airways|hotel/i, category: "Travel" },
];

export const DASHBOARD_CATEGORIES = ["Dining", "Groceries", "Transport", "Shopping", "Health", "Travel", "Bills"];

// ---------------------------------------------------------------------------
// SCENARIOS
// ---------------------------------------------------------------------------
export interface Snapshot {
  records: CustomerRecord[]; // the engine's copy; duplicates possible
  transactions: Transaction[];
  offerTable: Offer[]; // the engine's copy of the offer table
  golden: GoldenSources; // the truth in this world
}

export interface Scenario {
  id: string;
  component: ComponentId;
  chip: string; // short label on the scenario switcher
  title: string; // one line: the trigger
  clean: Snapshot;
  dirty: Snapshot;
  /** Caption under the phone. One sentence each; keep under ~120 characters. */
  caption: { clean: string; dirty: string; gated: string };
}

// Base records ---------------------------------------------------------------
const fresh = (time = "2026-12-07T09:32:00+08:00") => time;

const jack: CustomerRecord = {
  customerId: "C-104827",
  nricHash: "a91f…3c2e",
  firstName: "Jack",
  dateOfBirth: "1994-12-07",
  cardStatus: { value: "active", asOf: fresh() },
  savingsBalance: { value: 3_420, asOf: fresh() },
  consent: { flag: "Y", at: "2025-03-02T11:15:00+08:00" },
  latePayment: false,
  bureauGrade: "AA",
};
const jackGolden: GoldenSources = {
  myInfoDob: "1994-12-07",
  consentRegister: { flag: "Y", at: "2025-03-02T11:15:00+08:00" },
  cardSystem: { status: "active", changedAt: "2025-03-05T10:00:00+08:00" },
  coreBankingBalance: 3_420,
};

const aisha: CustomerRecord = {
  customerId: "C-220419",
  nricHash: "5be0…91aa",
  firstName: "Aisha",
  dateOfBirth: "1988-05-21",
  cardStatus: { value: "active", asOf: fresh() },
  savingsBalance: { value: 1_850, asOf: fresh() },
  consent: { flag: "Y", at: "2024-11-18T20:41:00+08:00" },
  latePayment: false,
  bureauGrade: "BB",
};
const aishaGolden: GoldenSources = {
  myInfoDob: "1988-05-21",
  consentRegister: { flag: "Y", at: "2024-11-18T20:41:00+08:00" },
  cardSystem: { status: "active", changedAt: "2024-11-20T09:00:00+08:00" },
  coreBankingBalance: 1_850,
};
const aishaTxns: Transaction[] = [
  { id: "T-9001", customerId: "C-220419", time: "2026-12-06T14:05:00+08:00", merchant: "Courts", amount: 2_400, mcc: "5722" },
  { id: "T-9002", customerId: "C-220419", time: "2026-12-06T19:30:00+08:00", merchant: "Hawker centre", amount: 9.5, mcc: "5814" },
];

const daniel: CustomerRecord = {
  customerId: "C-318265",
  nricHash: "77c3…0d41",
  firstName: "Daniel",
  dateOfBirth: "1991-09-02",
  cardStatus: { value: "active", asOf: fresh() },
  savingsBalance: { value: 6_100, asOf: fresh() },
  consent: { flag: "Y", at: "2025-06-09T08:02:00+08:00" },
  latePayment: false,
  bureauGrade: "AA",
};
const danielGolden: GoldenSources = {
  myInfoDob: "1991-09-02",
  consentRegister: { flag: "Y", at: "2025-06-09T08:02:00+08:00" },
  cardSystem: { status: "active", changedAt: "2025-06-10T09:00:00+08:00" },
  coreBankingBalance: 6_100,
};
const danielTxns: Transaction[] = [
  { id: "T-9101", customerId: "C-318265", time: "2026-12-05T21:14:00+08:00", merchant: "Airline booking", amount: 684, mcc: "4511" },
  { id: "T-9102", customerId: "C-318265", time: "2026-12-05T21:20:00+08:00", merchant: "Hotel booking, Tokyo", amount: 912, mcc: "7011" },
];

const meiLing: CustomerRecord = {
  customerId: "C-402753",
  nricHash: "c4d2…7e18",
  firstName: "Mei Ling",
  dateOfBirth: "1985-02-14",
  cardStatus: { value: "active", asOf: fresh() },
  savingsBalance: { value: 18_200, asOf: fresh() },
  consent: { flag: "Y", at: "2025-01-22T13:30:00+08:00" },
  latePayment: false,
  bureauGrade: "AA",
};
const meiLingGolden: GoldenSources = {
  myInfoDob: "1985-02-14",
  consentRegister: { flag: "Y", at: "2025-01-22T13:30:00+08:00" },
  cardSystem: { status: "active", changedAt: "2025-01-25T09:00:00+08:00" },
  coreBankingBalance: 18_200,
};

const priya: CustomerRecord = {
  customerId: "C-517331",
  nricHash: "0e9b…b2f7",
  firstName: "Priya",
  dateOfBirth: "1997-08-30",
  cardStatus: { value: "inactive", asOf: fresh() },
  savingsBalance: { value: 2_240, asOf: fresh() },
  consent: { flag: "Y", at: "2026-11-19T10:12:00+08:00" },
  latePayment: false,
  bureauGrade: "BB",
};
const priyaGolden: GoldenSources = {
  myInfoDob: "1997-08-30",
  consentRegister: { flag: "Y", at: "2026-11-19T10:12:00+08:00" },
  cardSystem: { status: "inactive", changedAt: "2026-11-19T10:15:00+08:00" },
  coreBankingBalance: 2_240,
};

const siti: CustomerRecord = {
  customerId: "C-608142",
  nricHash: "f13a…6c90",
  firstName: "Siti",
  dateOfBirth: "1993-04-18",
  cardStatus: { value: "active", asOf: fresh() },
  savingsBalance: { value: 4_960, asOf: fresh() },
  consent: { flag: "N", at: "2025-08-01T09:00:00+08:00" }, // dashboard needs no marketing consent
  latePayment: false,
  bureauGrade: "AA",
};
const sitiGolden: GoldenSources = {
  myInfoDob: "1993-04-18",
  consentRegister: { flag: "N", at: "2025-08-01T09:00:00+08:00" },
  cardSystem: { status: "active", changedAt: "2025-08-02T09:00:00+08:00" },
  coreBankingBalance: 4_960,
};
const sitiTxns = (hospitalMcc: string): Transaction[] => [
  { id: "T-9301", customerId: "C-608142", time: "2026-12-01T12:40:00+08:00", merchant: "Kopi place", amount: 18.4, mcc: "5812" },
  { id: "T-9302", customerId: "C-608142", time: "2026-12-02T19:05:00+08:00", merchant: "Neighbourhood supermarket", amount: 86.3, mcc: "5411" },
  { id: "T-9303", customerId: "C-608142", time: "2026-12-03T08:20:00+08:00", merchant: "Ride-hailing", amount: 23.6, mcc: "4121" },
  { id: "T-9304", customerId: "C-608142", time: "2026-12-03T20:10:00+08:00", merchant: "Eastside Medical Centre (hospital)", amount: 1_280, mcc: hospitalMcc },
  { id: "T-9305", customerId: "C-608142", time: "2026-12-04T13:00:00+08:00", merchant: "Dim sum restaurant", amount: 64.2, mcc: "5812" },
  { id: "T-9306", customerId: "C-608142", time: "2026-12-05T17:45:00+08:00", merchant: "Department store", amount: 95, mcc: "5311" },
  { id: "T-9307", customerId: "C-608142", time: "2026-12-06T10:15:00+08:00", merchant: "Supermarket", amount: 55.7, mcc: "5411" },
  { id: "T-9308", customerId: "C-608142", time: "2026-12-06T21:30:00+08:00", merchant: "Ride-hailing", amount: 18.9, mcc: "4121" },
  { id: "T-9309", customerId: "C-608142", time: "2026-12-07T08:05:00+08:00", merchant: "MRT and bus", amount: 4.2, mcc: "4111" },
];

/** Dashboard comparison figure (synthetic peer benchmark, by age group). */
export const PEER_DINING_GAP = { percentLess: 12 };

// The scenarios --------------------------------------------------------------
export const SCENARIOS: Scenario[] = [
  // 1. CROSS-SELL (owner: Head of Cards) -------------------------------------
  {
    id: "loan",
    component: "crosssell",
    chip: "Big purchase",
    title: "Card purchase above S$1,500 → Instant Loan instalment prompt",
    clean: { records: [aisha], transactions: aishaTxns, offerTable: offers(), golden: aishaGolden },
    dirty: {
      // Card blocked yesterday 4:20pm. Today's batch failed, so the engine's copy is from 2am yesterday.
      records: [{ ...aisha, cardStatus: { value: "active", asOf: "2026-12-06T02:00:00+08:00" } }],
      transactions: aishaTxns,
      offerTable: offers(),
      golden: { ...aishaGolden, cardSystem: { status: "blocked", changedAt: "2026-12-06T16:20:00+08:00" } },
    },
    caption: {
      clean: "Clean data: S$2,400 purchase, card active as of 9:32am. Instant Loan prompt is correct.",
      dirty: "Dirty data: card was blocked yesterday, but the batch is 32 hours old. A loan prompt goes to a blocked card.",
      gated: "Gate ON: card status is older than its 1-hour service level (Tier 1). Prompt held, not guessed.",
    },
  },
  {
    id: "travel",
    component: "crosssell",
    chip: "Travel spend",
    title: "Airline and hotel spend → Mari Credit Card overseas prompt",
    clean: { records: [daniel], transactions: danielTxns, offerTable: offers(), golden: danielGolden },
    dirty: {
      // Offer table kept in a spreadsheet: S$5 typed as S$50.
      records: [daniel],
      transactions: danielTxns,
      offerTable: offers().map((o) => (o.offerId === "OFR-CARD-TRAVEL" ? { ...o, voucherSGD: 50 } : o)),
      golden: danielGolden,
    },
    caption: {
      clean: "Clean data: airline and hotel codes trigger the travel prompt with the approved S$5 voucher.",
      dirty: "Dirty data: the offer spreadsheet says S$50, not S$5. The bank must now honour S$50.",
      gated: "Gate ON: offer terms do not match the approved catalogue (Tier 1). Prompt held.",
    },
  },
  {
    id: "invest",
    component: "crosssell",
    chip: "Idle cash",
    title: "Savings balance above S$10,000 for 30 days → Mari Invest prompt",
    clean: { records: [meiLing], transactions: [], offerTable: offers(), golden: meiLingGolden },
    dirty: {
      // S$17,580 moved out yesterday; balance copy is three days old.
      records: [{ ...meiLing, savingsBalance: { value: 18_200, asOf: "2026-12-04T02:00:00+08:00" } }],
      transactions: [],
      offerTable: offers(),
      golden: { ...meiLingGolden, coreBankingBalance: 620 },
    },
    caption: {
      clean: "Clean data: S$18,200 idle, balance refreshed 9:32am. Mari Invest prompt is correct.",
      dirty: "Dirty data: balance is three days old. “Invest your idle cash” appears after the cash has left.",
      gated: "Gate ON: balance is older than its 24-hour service level (Tier 2). Prompt held.",
    },
  },

  // 2. DATA-DRIVEN CONSUMER TARGETING (owner: Head of Marketing) --------------
  {
    id: "birthday-duplicate",
    component: "targeting",
    chip: "Duplicate record",
    title: "Birthday treat for cardholders, measured against a 10% holdout",
    clean: { records: [jack], transactions: [], offerTable: offers(), golden: jackGolden },
    dirty: {
      // Exception onboarding created a second customer ID for the same NRIC.
      records: [jack, { ...jack, customerId: "C-104827-B" }],
      transactions: [],
      offerTable: offers(),
      golden: jackGolden,
    },
    caption: {
      clean: "Clean data: one record for Jack, birthday today, consent Y. One birthday prompt.",
      dirty: "Dirty data: Jack has two customer IDs, so the engine sends the same prompt twice.",
      gated: "Gate ON: both IDs share one hashed NRIC (Tier 1). Records merged; one prompt sent.",
    },
  },
  {
    id: "birthday-consent",
    component: "targeting",
    chip: "Consent withdrawn",
    title: "Birthday treat for cardholders, measured against a 10% holdout",
    clean: { records: [jack], transactions: [], offerTable: offers(), golden: jackGolden },
    dirty: {
      // Jack withdrew consent in the app 3 days ago; the engine's copy was never synchronised.
      records: [jack],
      transactions: [],
      offerTable: offers(),
      golden: { ...jackGolden, consentRegister: { flag: "N", at: "2026-12-04T18:02:00+08:00" } },
    },
    caption: {
      clean: "Clean data: consent Y in the register and in the engine. Birthday prompt is correct.",
      dirty: "Dirty data: consent withdrawn 3 days ago, but the engine's copy still says Y. Prompt sent.",
      gated: "Gate ON: the register is read at send time and says N (Tier 1). Default deny: prompt suppressed.",
    },
  },
  {
    id: "birthday-dob",
    component: "targeting",
    chip: "Wrong birthday",
    title: "Birthday treat for cardholders, measured against a 10% holdout",
    clean: { records: [jack], transactions: [], offerTable: offers(), golden: jackGolden },
    dirty: {
      // Real birthday 12 July. Day and month swapped on manual entry: 07/12 read as 7 December.
      records: [{ ...jack, dateOfBirth: "1994-12-07" }],
      transactions: [],
      offerTable: offers(),
      golden: { ...jackGolden, myInfoDob: "1994-07-12" },
    },
    caption: {
      clean: "Clean data: date of birth matches MyInfo (7 December). Birthday prompt is correct.",
      dirty: "Dirty data: Jack's birthday is 12 July, but day and month were swapped. Treat sent in December.",
      gated: "Gate ON: date of birth does not match MyInfo (Tier 2). Prompt held.",
    },
  },
  {
    id: "activation",
    component: "targeting",
    chip: "Card activation",
    title: "Card issued but not used for 14+ days → activation nudge",
    clean: { records: [priya], transactions: [], offerTable: offers(), golden: priyaGolden },
    dirty: {
      // Priya activated her card last night; the engine's copy still says inactive.
      records: [{ ...priya, cardStatus: { value: "inactive", asOf: "2026-12-06T02:00:00+08:00" } }],
      transactions: [],
      offerTable: offers(),
      golden: { ...priyaGolden, cardSystem: { status: "active", changedAt: "2026-12-06T20:10:00+08:00" } },
    },
    caption: {
      clean: "Clean data: card issued 18 days ago, still inactive. Activation nudge is correct.",
      dirty: "Dirty data: Priya activated her card last night, but the copy is 32 hours old. She is told to activate it.",
      gated: "Gate ON: card status is older than its 1-hour service level (Tier 1). Prompt held.",
    },
  },

  // 3. CUSTOMER EXPERIENCE: DASHBOARD (owner: Head of Digital Experience) ----
  {
    id: "spending",
    component: "dashboard",
    chip: "Hospital bill",
    title: "“My spending this month”, with “Fix this category” and “Set a budget”",
    clean: { records: [siti], transactions: sitiTxns("8062"), offerTable: offers(), golden: sitiGolden },
    dirty: {
      // The hospital's bank set a generic retail code (5999).
      records: [siti],
      transactions: sitiTxns("5999"),
      offerTable: offers(),
      golden: sitiGolden,
    },
    caption: {
      clean: "Clean data: hospital code 8062 maps to Health. Every insight has an action button.",
      dirty: "Dirty data: the hospital bill arrives with a generic retail code, so it shows as “Shopping”.",
      gated: "Gate ON: generic code fails the merchant-name check (Tier 2 here). Shown as “Uncategorised”, never a guess.",
    },
  },
];

export const COMPONENTS: { id: ComponentId; n: number; name: string; owner: string; exportName: string; heroScenario: string }[] = [
  { id: "crosssell", n: 1, name: "Cross-sell", owner: "Head of Cards", exportName: "1-crosssell", heroScenario: "loan" },
  { id: "targeting", n: 2, name: "Data-driven consumer targeting", owner: "Head of Marketing", exportName: "2-targeting", heroScenario: "birthday-duplicate" },
  { id: "dashboard", n: 3, name: "Customer experience: dashboard", owner: "Head of Digital Experience", exportName: "3-dashboard", heroScenario: "spending" },
];

export const scenariosFor = (c: ComponentId) => SCENARIOS.filter((s) => s.component === c);
export const getScenario = (id: string) => SCENARIOS.find((s) => s.id === id) ?? SCENARIOS[0];

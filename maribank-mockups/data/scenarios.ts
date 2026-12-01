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

// ===========================================================================
// SCENES FOR THE COMPONENT SLIDES (/overview, /cross-sell, /customer-experience, /targeting)
// Synthetic copy and numbers. Edit freely; the scenes read everything from here.
// Component order: 1 Cross-sell · 2 Customer experience · 3 Data-driven consumer targeting
// ===========================================================================

export interface FeedRow {
  merchant: string;
  category: string;
  amount: string;
  when: string;
  icon: "coffee" | "car" | "cart" | "sofa" | "plane" | "hotel" | "utensils" | "piggy";
}

/** Scene 2: cross-sell nudge after a large card purchase. */
export const CROSS_SELL_SCENE = {
  customer: "Jack",
  balance: { label: "Mari Savings Account", amount: "S$3,420.18" },
  card: { label: "Mari Credit Card · spent this month", amount: "S$612.40" },
  transactions: [
    { merchant: "Kopi place", category: "Food and drink", amount: "S$6.80", when: "8:12am", icon: "coffee" },
    { merchant: "Ride-hailing", category: "Transport", amount: "S$14.60", when: "Yesterday", icon: "car" },
    { merchant: "Supermarket", category: "Groceries", amount: "S$48.30", when: "Yesterday", icon: "cart" },
  ] as FeedRow[],
  newTransaction: { merchant: "Courts", category: "Home appliances", amount: "S$2,400", when: "just now", icon: "sofa" } as FeedRow,
  nudge: {
    headline: "Spread it out?",
    body: "Turn your S$2,400 Courts purchase into 12 monthly instalments with Instant Loan.",
    primary: "See my plan",
    secondary: "Not now",
  },
  plan: { monthly: "S$200", months: 12, total: "S$2,400", rateNote: "[Placeholder] interest rate and fees shown before you confirm", firstPayment: "[Placeholder] 7 January 2027" },
  trigger: "Card purchase above S$1,500",
  checks: ["Card active", "Marketing consent Y", "No late payment", "Credit bureau grade OK"],
  decision: "Next Best Action engine picks 1 approved offer",
  response: "Tap or dismiss is logged back to the customer profile",
  responseLogged: "Tapped “See my plan” at 9:41am · logged to Jack’s profile",
  otherTriggers: [
    { trigger: "Travel spend (airline, hotel codes)", offer: "Mari Credit Card overseas promo", icon: "plane" },
    { trigger: "Idle savings above S$10,000", offer: "Mari Invest", icon: "piggy" },
    { trigger: "Salary credited elsewhere", offer: "Salary crediting offer", icon: "wallet" },
  ],
};

/** Scene 3: birthday treat (customer experience). */
export const BIRTHDAY_SCENE = {
  customer: "Jack",
  headline: "Happy birthday, Jack!",
  body: "Claim your birthday code for Shopee spend with Mari Credit Card",
  cardName: "Mari Credit Card", // part of `body`; the detail scene points a callout at it
  cta: "Claim my code",
  code: "BDAY-7F3K",
  validity: "Valid for 7 days",
  insightTitle: "Your year with Mari",
  insight: "You spent 12% less on dining than others your age.",
  insightCta: "See my spending",
  spendingTitle: "My spending this month",
  spendingNote: "[Placeholder] categories and amounts",
  budgetCta: "Set a budget",
  spending: [
    { name: "Dining", amount: 268 },
    { name: "Groceries", amount: 224 },
    { name: "Shopping", amount: 162 },
    { name: "Transport", amount: 118 },
    { name: "Bills", amount: 130 },
    { name: "Travel", amount: 46 },
  ],
  dataUsed: ["Date of birth (Singpass MyInfo)", "Marketing consent and time", "Card status", "Spending by category"],
  why: ["Engagement", "Loyalty", "Retention"],
  rule: "Date of birth is the critical data element, not age. Age group is derived from it.",
};

/** Scene 4: what the customer sees vs what the bank sees. */
export interface TargetCustomer {
  id: string;
  name: string;
  persona: string;
  segment: string; // matches a SEGMENTS id
  prompt: { headline: string; body: string; cta: string; icon: "plane" | "utensils" | "piggy" };
  feedTitle: string;
  feed: FeedRow[];
}

export const TARGET_CUSTOMERS: TargetCustomer[] = [
  {
    id: "priya",
    name: "Priya",
    persona: "traveller",
    segment: "travellers",
    prompt: { headline: "Off to Tokyo?", body: "Use your Mari Credit Card overseas and earn cashback.", cta: "See how it works", icon: "plane" },
    feedTitle: "Your upcoming trip",
    feed: [
      { merchant: "Flight booking", category: "Travel · 12 Dec", amount: "S$684", when: "", icon: "plane" },
      { merchant: "Hotel, Tokyo", category: "Travel · 3 nights", amount: "S$912", when: "", icon: "hotel" },
    ],
  },
  {
    id: "marcus",
    name: "Marcus",
    persona: "foodie",
    segment: "dining",
    prompt: { headline: "Your weekend favourite", body: "5% back at partner restaurants this Friday.", cta: "See restaurants", icon: "utensils" },
    feedTitle: "Recent dining",
    feed: [
      { merchant: "Dim sum restaurant", category: "Dining · Saturday", amount: "S$64.20", when: "", icon: "utensils" },
      { merchant: "Hawker centre", category: "Dining · Sunday", amount: "S$12.50", when: "", icon: "utensils" },
    ],
  },
  {
    id: "aisha",
    name: "Aisha",
    persona: "saver",
    segment: "idle",
    prompt: { headline: "Put idle cash to work", body: "S$8,000 has been sitting idle for 3 months. See how Mari Invest could put it to work.", cta: "Explore Mari Invest", icon: "piggy" },
    feedTitle: "Your accounts",
    feed: [{ merchant: "Mari Savings Account", category: "No change in 90 days", amount: "S$8,240", when: "", icon: "piggy" }],
  },
];

export const LINEAGE = [
  {
    id: "dw",
    label: "Data warehouse",
    inputs: [
      "Card transactions + merchant category code",
      "Overseas flag",
      "Savings balance and as-of time",
      "Date of birth (MyInfo)",
      "Product holdings",
      "In-app behaviour",
      "Consent flag and time",
    ],
  },
  { id: "c360", label: "Customer 360", inputs: ["One profile per customer, matched on hashed NRIC", "A copy, never a golden source", "Data quality gate before load"] },
  { id: "seg", label: "Segments", inputs: ["Rules on the profile: spend patterns, balances, card status, birthdays", "Derived fields: age group, idle cash flag"] },
  { id: "camp", label: "Campaigns", inputs: ["Pre-approved offers only", "Consented customers only", "10% holdout group measures uplift"] },
];

export const KPIS = [
  { label: "Customers in scope", value: "300,000" },
  { label: "With marketing consent", value: "82%" },
  { label: "Cards inactive", value: "27,000" },
  { label: "Campaigns live", value: "4" },
];

export interface Segment {
  id: string;
  name: string;
  size: number;
  consentPct: number;
  tags: string[];
  campaign: string;
  upliftPts: number; // percentage points vs 10% holdout
  icon: "plane" | "utensils" | "piggy" | "sofa" | "card" | "cake";
}

export const SEGMENTS: Segment[] = [
  { id: "travellers", name: "Frequent travellers", size: 18_400, consentPct: 84, tags: ["Airline, hotel codes", "Overseas flag"], campaign: "Card overseas promo", upliftPts: 2.8, icon: "plane" },
  { id: "dining", name: "Dining lovers", size: 42_600, consentPct: 81, tags: ["Restaurant codes", "Weekend pattern"], campaign: "Partner dining cashback", upliftPts: 1.9, icon: "utensils" },
  { id: "idle", name: "Idle cash", size: 9_800, consentPct: 86, tags: ["Balance and as-of time", "90 days"], campaign: "Mari Invest", upliftPts: 1.2, icon: "piggy" },
  { id: "large", name: "Large purchase", size: 3_100, consentPct: 83, tags: ["Card spend > S$1,500", "Bureau grade"], campaign: "Instant Loan instalments", upliftPts: 3.4, icon: "sofa" },
  { id: "inactive", name: "Inactive cards", size: 27_000, consentPct: 79, tags: ["Card status", "14 days"], campaign: "Activation nudge", upliftPts: 5.5, icon: "card" },
  { id: "birthdays", name: "Birthdays this month", size: 24_700, consentPct: 82, tags: ["Date of birth", "Consent"], campaign: "Birthday treat", upliftPts: 1.5, icon: "cake" },
];

/** Spend by category across the base, S$ million this month (synthetic). */
export const BASE_SPEND = [
  { name: "Dining", value: 18.2 },
  { name: "Groceries", value: 14.6 },
  { name: "Shopping", value: 12.9 },
  { name: "Transport", value: 7.4 },
  { name: "Travel", value: 6.8 },
  { name: "Bills", value: 5.1 },
];

/** One live campaign: targeted vs 10% holdout. */
export const LIVE_CAMPAIGN = { name: "Card activation nudge", metric: "Cards activated in 30 days", targeted: 18.4, holdout: 12.9 };

// ===========================================================================
// DETAIL SCENES (approved overview stays as is). Wording for the point cards,
// step captions and which card lights up on which step.
// ===========================================================================

export interface PointCard {
  id: string;
  label: string; // small caps
  body: string;
  chips?: string[]; // shown as small pills under the body
  chipKeys?: string[]; // one per chip: links a chip to the callouts that use it (customer experience scene)
  warning?: boolean; // the static "if the data is wrong" card
}

export const CROSS_SELL_DETAIL = {
  cards: [
    { id: "what", label: "What it is", body: "A prompt to take another product, triggered by the customer’s own behaviour." },
    { id: "trigger", label: "Trigger", body: "Mari Credit Card purchase above S$1,500." },
    {
      id: "checks",
      label: "Checks before sending",
      body: "",
      chips: ["Card active", "Consent Y (read at send time)", "No late payment", "Credit bureau grade within approved range", "Offer terms match the approved catalogue"],
    },
    { id: "value", label: "Value and owner", body: "S$1.44m a year (our assumption) · Head of Cards accountable; Credit Risk and Compliance approve the offer." },
    { id: "wrong", label: "If the data is wrong", body: "A day-old card status means a loan offer to a blocked card; an offer-table typo shows S$50, not S$5.", warning: true },
  ] as PointCard[],
  /** step number → card highlighted (none on step 5) */
  highlight: { 1: "what", 2: "trigger", 3: "checks", 4: "value" } as Record<number, string>,
  captions: {
    1: "Jack opens the app: balance and recent transactions.",
    2: "A card purchase above S$1,500 arrives: Courts, S$2,400.",
    3: "The engine checks eligibility before anything is sent.",
    4: "One pre-approved offer slides up. Tap the phone for “See my plan”.",
    5: "Jack taps “See my plan”; the response returns to his profile.",
  } as Record<number, string>,
  checking: "Checking…",
  checksPassed: "All checks passed",
  toast: "Response logged to profile",
};

export const CUSTOMER_EXPERIENCE_DETAIL = {
  cards: [
    { id: "what", label: "What it is", body: "Personal, well-timed moments in the app that make the card feel like it knows you." },
    { id: "example", label: "Example", body: "Birthday treat: a Shopee spend code for Mari Credit Card holders." },
    {
      id: "data",
      label: "Data used",
      body: "",
      chips: ["Date of birth (Singpass MyInfo)", "Marketing consent and time", "Card status", "Spending by category"],
      chipKeys: ["dob", "consent", "card", "spending"],
    },
    { id: "rule", label: "Rule", body: "We store the date of birth, not the age; the age group is derived." },
    { id: "value", label: "Value and owner", body: "Engagement → loyalty → retention · Head of Digital Experience accountable · [Placeholder] value figure." },
    { id: "wrong", label: "If the data is wrong", body: "A wrong date of birth sends “Happy birthday” in the wrong month; a duplicate record sends it twice.", warning: true },
  ] as PointCard[],
  /** Cards that stay emphasised on every step (no step-by-step highlight on this slide). */
  emphasis: ["data", "value"],
  captions: {
    1: "Jack opens the app on his birthday. Three checks pass before the prompt is shown.",
    2: "He claims the code; the response returns as data.",
    3: "The insight compares him with his age group, derived from his date of birth.",
    4: "“My spending this month”: spending by category, with one tap to set a budget.",
  } as Record<number, string>,
  /**
   * Callouts beside the phone. Each shows from step `from` to step `to`, sits on `side`, and points at the
   * `anchor` (a data-anchor in BirthdayScreen). `chips` link it to the DATA USED chips on the left.
   */
  callouts: [
    { id: "dob", from: 1, to: 3, side: "left", label: "Data used", chips: ["dob"], anchor: "headline", text: "Date of birth: 14 Dec (Singpass MyInfo) → today is his birthday ✓" },
    { id: "consent", from: 1, to: 3, side: "right", label: "Data used", chips: ["consent"], anchor: "prompt", text: "Marketing consent: Y, read at send time ✓" },
    { id: "card", from: 1, to: 3, side: "right", label: "Data used", chips: ["card"], anchor: "card-name", text: "Card status: active ✓" },
    { id: "response", from: 2, to: 3, side: "right", label: "Data returned", chips: [], anchor: "code", text: "Response logged: code claimed 09:12 → back to profile" },
    {
      id: "age",
      from: 3,
      to: 3,
      side: "left",
      label: "Data used",
      chips: ["dob", "spending"],
      anchor: "insight",
      text: "Age group 30–34 derived from date of birth (not stored) + spending by category → dining 12% below peers",
    },
    { id: "spending", from: 4, to: 4, side: "right", label: "Data used", chips: ["spending"], anchor: "spending", text: "Spending by category from card transactions and merchant category codes" },
  ] as CxCallout[],
};

export interface CxCallout {
  id: string;
  from: number;
  to: number;
  side: "left" | "right";
  label: string;
  chips: string[];
  anchor: "headline" | "prompt" | "card-name" | "code" | "insight" | "spending";
  text: string;
}

/** Targeting: callouts beside the phone. `target` is the part of the screen the line points at. */
export interface Callout {
  side: "left" | "right";
  label: string;
  text: string;
  target: "headline" | "prompt" | "feed1" | "feed2" | "greeting";
}

export const TARGETING_DETAIL = {
  toggle: ["What the customer sees", "What the bank sees"] as const,
  callouts: {
    priya: [
      { side: "left", label: "Merchant category code", text: "Airline + hotel merchant codes in the last 30 days", target: "feed1" },
      { side: "left", label: "Overseas flag", text: "Overseas flag on 2 transactions", target: "feed2" },
      { side: "right", label: "Segment", text: "In the “Frequent travellers” segment", target: "headline" },
      { side: "right", label: "Consent", text: "Consent Y, read at send time", target: "prompt" },
    ],
    marcus: [
      { side: "left", label: "Merchant category code", text: "Restaurant codes: 9 visits in 30 days", target: "feed1" },
      { side: "left", label: "Transaction time", text: "Weekend pattern: 7 of 9 on Friday to Sunday", target: "feed2" },
      { side: "right", label: "Segment", text: "In the “Dining lovers” segment", target: "headline" },
      { side: "right", label: "Consent", text: "Consent Y, read at send time", target: "prompt" },
    ],
    aisha: [
      { side: "left", label: "Savings balance and as-of time", text: "S$8,240, refreshed at 9:32am today", target: "feed1" },
      { side: "left", label: "Derived field", text: "No change in 90 days: idle cash flag", target: "feed1" },
      { side: "right", label: "Segment", text: "In the “Idle cash” segment", target: "headline" },
      { side: "right", label: "Consent", text: "Consent Y, read at send time", target: "prompt" },
    ],
  } as Record<string, Callout[]>,
};

/** Data quality status shown in the segment drawer (from our synthetic test, slide 11 / appendix D). */
export const CDE_STATUS: Record<string, { status: "green" | "amber"; note: string }> = {
  "Customer ID": { status: "amber", note: "99.20% vs 100%: duplicates merged by the gate" },
  "Consent flag and time": { status: "amber", note: "99.76% vs 100%: read from the register at send time" },
  "Date of birth": { status: "amber", note: "99.02% vs 99.5%: mismatches with MyInfo held" },
  "Savings balance and as-of time": { status: "amber", note: "95.73% vs 99.5%: stale balances held" },
  "Merchant category code": { status: "green", note: "99.48% vs 97.5%" },
  "Transaction amount and time": { status: "green", note: "99.91% vs 99.5%" },
  "Card status": { status: "amber", note: "99.98% vs 100%: stale status held" },
  "Offer terms": { status: "amber", note: "97.50% vs 100%: offer table moving to a controlled system" },
  "Credit bureau grade": { status: "green", note: "[Placeholder] within service level" },
  "Overseas flag": { status: "green", note: "[Placeholder] part of the transaction feed" },
};

/** Segment drawer content, keyed by SEGMENTS id. */
export const SEGMENT_DETAIL: Record<string, { rule: string; samples: string[]; cdes: string[]; campaignId: string }> = {
  travellers: {
    rule: "Spent on airline or hotel merchant codes in the last 30 days, or has an overseas transaction, and holds an active Mari Credit Card.",
    samples: ["C-31•••65 · Priya T.", "C-27•••08 · W. Lim", "C-40•••91 · R. Nair"],
    cdes: ["Merchant category code", "Overseas flag", "Card status", "Consent flag and time", "Offer terms"],
    campaignId: "CMP-TRV-2612",
  },
  dining: {
    rule: "At least 6 restaurant transactions in 30 days, mostly Friday to Sunday.",
    samples: ["C-52•••17 · Marcus O.", "C-18•••44 · J. Tan", "C-63•••02 · S. Rahman"],
    cdes: ["Merchant category code", "Transaction amount and time", "Consent flag and time", "Offer terms"],
    campaignId: "CMP-DIN-2612",
  },
  idle: {
    rule: "Savings balance above S$5,000 with no outflow for 90 days, balance refreshed within 24 hours, no Mari Invest account.",
    samples: ["C-22•••19 · Aisha K.", "C-47•••53 · D. Goh", "C-09•••76 · M. Lee"],
    cdes: ["Savings balance and as-of time", "Customer ID", "Consent flag and time", "Offer terms"],
    campaignId: "CMP-INV-2612",
  },
  large: {
    rule: "A single card purchase above S$1,500 today, card active, no late payment, bureau grade within the approved range.",
    samples: ["C-10•••27 · Jack W.", "C-35•••80 · H. Koh", "C-58•••33 · L. Chua"],
    cdes: ["Transaction amount and time", "Card status", "Credit bureau grade", "Consent flag and time", "Offer terms"],
    campaignId: "CMP-LOAN-2612",
  },
  inactive: {
    rule: "Card issued at least 14 days ago and never activated.",
    samples: ["C-51•••31 · Priya S.", "C-44•••12 · K. Ong", "C-29•••95 · N. Ho"],
    cdes: ["Card status", "Customer ID", "Consent flag and time", "Offer terms"],
    campaignId: "CMP-ACT-2612",
  },
  birthdays: {
    rule: "Date of birth (from MyInfo) falls this month; active cardholder with marketing consent.",
    samples: ["C-10•••27 · Jack W.", "C-61•••48 · E. Lim", "C-37•••26 · A. Yeo"],
    cdes: ["Date of birth", "Customer ID", "Consent flag and time", "Card status", "Offer terms"],
    campaignId: "CMP-BDAY-2612",
  },
};

// --- Scene: ecosystem (01 Context) ----------------------------------------------------

/** The ecosystem slide: diagram nodes and links, what ecosystem banking means, and peers across Asia. */
export const ECOSYSTEM_SCENE = {
  parent: "Sea Limited",
  nodes: {
    shopee: { name: "Shopee", role: "e-commerce" },
    monee: { name: "Monee", role: "digital payments and credit" },
    maribank: { name: "MariBank", role: "MAS-licensed digital bank" },
    customer: { name: "Customer" },
  },
  links: {
    shopeeToCustomer: "shops daily",
    shopeeToBank: "customers discover the bank in the Shopee app",
    bankToCustomer: "savings, card, Invest, Instant Loan",
    boundary: "Separate legal entities: data shared only with consent and a data sharing agreement",
  },
  meaningLabel: "What ecosystem banking means",
  meaning: [
    { title: "Distribution", text: "Customers are already on the platform, so acquisition costs less." },
    { title: "Data", text: "The platform sees everyday behaviour that traditional banks don’t." },
    { title: "Embedded moments", text: "Pay, borrow and save inside the journey the customer is already on." },
  ],
  peersLabel: "Same model across Asia",
  peers: ["GXS Bank · Grab + Singtel", "Trust Bank · Standard Chartered + NTUC FairPrice", "Ant Group · Alipay", "WeBank · Tencent"],
  takeaway: "The ecosystem gives MariBank reach. Good data is what turns reach into relevance.",
};

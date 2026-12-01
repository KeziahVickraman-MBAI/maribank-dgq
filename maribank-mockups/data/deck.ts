/**
 * Slide list for the web copy of the deck. Text is copied verbatim from
 * "Group G - MariBank Hyperpersonalisation Slides (Draft 3).pptx". Do not edit wording here;
 * change the deck first, then copy across.
 *
 * `built: false` slides show a placeholder until their content is added.
 */
import type { ComponentId } from "./scenarios";

export interface SlideMeta {
  n: number;
  num?: string;
  label?: string;
  title: string;
  built: boolean;
  demo?: ComponentId; // slides that can open the interactive demo
}

export const SLIDES: SlideMeta[] = [
  { n: 1, title: "Banking on good data", built: false },
  { n: 2, title: "What we’re banking on", built: false },
  { n: 3, num: "01", label: "Introduction to MariBank", title: "MariBank is simple by design and still loss-making, so its data must work harder", built: false },
  { n: 4, num: "02", label: "Our innovation", title: "Hyperpersonalisation in three components, all running on the same ten data elements", built: true },
  { n: 5, num: "02", label: "Our data journey", title: "The climb starts at base camp: data foundations come before the AI", built: false },
  { n: 6, num: "03", label: "Data strategy and financial value", title: "The data strategy serves profitability: the right approved message, not a different price", built: false },
  { n: 7, num: "03", label: "Data strategy and financial value", title: "The case is positive but thin, and poor data can erase it", built: false },
  { n: 8, num: "04", label: "The shared data foundation", title: "Six groups of data, ten critical elements: five collected, four received, one bought", built: false },
  { n: 9, num: "04", label: "The shared data foundation", title: "Data flows from golden sources to one profile, the AI engine and the customer, with a control at every stage", built: false },
  { n: 10, num: "05", label: "Data quality assessment", title: "We set thresholds by the risk of the action, not one band for all data", built: false },
  { n: 11, num: "05", label: "Data quality assessment", title: "“Very good” was not good enough: 9 of 14 rules breached, and 17 prompts went wrong", built: false },
  { n: 12, num: "06", label: "Component 1: Cross-sell", title: "Cross-sell earns the most, so a stale or wrong field costs the most", built: true, demo: "crosssell" },
  { n: 13, num: "07", label: "Component 2: Data-driven consumer targeting", title: "Targeting decides who is contacted, so identity and consent must be 100% right", built: true, demo: "targeting" },
  { n: 14, num: "08", label: "Component 3: Customer experience (dashboard)", title: "The dashboard earns the least, but it shows our data errors to the customer", built: true, demo: "dashboard" },
  { n: 15, num: "09", label: "Data governance and stakeholder responsibilities", title: "Every element has a named owner, and duties change with how the data is obtained", built: false },
  { n: 16, num: "10", label: "Implementation, evaluation and conclusion", title: "A four-phase rollout proves the data first, then pilots, then scales", built: false },
  { n: 17, num: "10", label: "Implementation, evaluation and conclusion", title: "Good-quality data is what makes AI-driven hyperpersonalisation reliable", built: false },
  { n: 18, title: "Thank you", built: false },
];

/** Slides 12 to 14 share one layout. Runs marked with ** are bold in the deck. */
export interface ComponentSlideContent {
  whatItIs: string;
  example: string;
  value: string;
  valueSub: string; // "a year  ·  Wrap"
  valueNote: string;
  owner: string;
  ownerNote: string;
  dataUsed: string[];
  wrong: string;
  rootCause: string;
  tactical: string;
  strategic: string;
  control: string[];
  takeaway: string;
}

export const COMPONENT_SLIDES: Record<12 | 13 | 14, ComponentSlideContent> = {
  12: {
    whatItIs: "A prompt to take another product, triggered by the customer’s own behaviour.",
    example: "Example: Instant Loan instalment plan after a card purchase above S$1,500.",
    value: "S$1.44m",
    valueSub: "a year  ·  Wrap",
    valueNote: "Loan, salary crediting, Invest",
    owner: "Head of Cards",
    ownerNote: "Credit Risk approves who may see a loan prompt. Compliance approves each offer.",
    dataUsed: ["Card account status", "Transaction amount and time", "Credit bureau grade (bought)", "Savings balance and as-of time", "Consent flag and time", "Offer terms"],
    wrong: "Outdated information: a loan prompt to a customer whose card was blocked yesterday. Wrong offer terms: S$50 shown, not S$5.",
    rootCause: "Root cause: data operations (batch late); EUC (offer table in a spreadsheet)",
    tactical: "hold prompts that depend on stale fields; honour offers already shown.",
    strategic: "event feed with an as-of time on every field; offer table moved to a controlled system with maker-checker.",
    control: [
      "Tier 1 (100%): card status, offer terms",
      "Tier 2 (99.5%): balance under 24 hours old; test result 95.73%",
      "Preventive: engine refuses a field older than its service level",
      "No credit prompt if a payment is late",
    ],
    takeaway: "The component that earns the most is the one that a day-old field can hurt the most.",
  },
  13: {
    whatItIs: "Choosing who receives which campaign, and proving the uplift with a holdout group.",
    example: "Example: Card activation prompt; birthday treat for cardholders.",
    value: "S$1.11m",
    valueSub: "a year  ·  Improve",
    valueNote: "Activation, vouchers, reporting",
    owner: "Head of Marketing",
    ownerNote: "The Data Protection Officer audits consent. Analytics owns the model.",
    dataUsed: ["Customer ID", "NRIC / FIN, hashed (MyInfo)", "Date of birth (MyInfo)", "Consent flag and time", "Card account status", "Offer terms"],
    wrong: "The same person is prompted twice. A prompt is sent after consent was withdrawn: about 700 customers a week on 300,000.",
    rootCause: "Root cause: program logic and manual entry (duplicates); data operations (withdrawal not synchronised)",
    tactical: "stop the campaign; reload flags from the register; merge duplicates; inform the DPO.",
    strategic: "the engine reads the consent register at send time, with no copy; identity from MyInfo only.",
    control: [
      "Tier 1 (100%): Customer ID, consent; test results 99.20% and 99.76%",
      "Preventive: default deny when consent is blank",
      "Detective: daily reconciliation and duplicate report",
      "PDPA ceiling: 10% of turnover",
    ],
    takeaway: "17 of 1,629 birthday prompts were wrong in our test; with the data quality gate, none.",
  },
  14: {
    whatItIs: "An in-app dashboard of each customer’s own spending by category, with one tap to act.",
    example: "Example: “My spending this month”, with “Fix this category” and “Set a budget”.",
    value: "S$0.24m",
    valueSub: "a year  ·  Wrap",
    valueNote: "Cardholders retained",
    owner: "Head of Digital Experience",
    ownerNote: "Head of Cards owns the merchant code and the mapping table.",
    dataUsed: [
      "Customer ID",
      "Transaction amount and time (Mastercard)",
      "Merchant category code (Mastercard)",
      "Savings balance and as-of time",
      "Not marketing: no consent needed to show own data",
    ],
    wrong: "A hospital bill is shown as “Shopping”. 6.8% of merchant codes were missing, invalid, generic or wrong in our test.",
    rootCause: "Root cause: external party (code set by the merchant’s bank); program logic (mapping table not updated)",
    tactical: "show “Uncategorised”, never a guess; correct the category in an override table.",
    strategic: "report repeat errors to Mastercard; merchant-name check; mapping table under change control.",
    control: [
      "Merchant code moves from Tier 3 (97.5%) to Tier 2 (99.5%) for this use",
      "Detective: 200 transactions a month sampled",
      "Customer corrections counted as a quality signal",
      "A pass rate is not accuracy: 2.8% hidden errors",
    ],
    takeaway: "Same data element, different standard: criticality is judged through the lens of the data consumer.",
  },
};

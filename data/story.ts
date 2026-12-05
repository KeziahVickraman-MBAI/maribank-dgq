/**
 * Wording for the new story slides (Steps 3, 4 glossary, 5, 6, 7 and 9). Facts and figures are read from
 * foundation.ts, dq.ts and config.ts; anything that is our proposal is labelled "Proposed" on the slide.
 */

/** Step 3: what MariBank has and doesn't. System names are from DOMAINS in foundation.ts. */
export const HAVE_READY = [
  { name: "Customer master (CIF)", note: "populated from MyInfo at onboarding" },
  { name: "Card platform", note: "Mari Credit and Debit Card transactions" },
  { name: "Core banking ledger", note: "savings balances and deposits" },
  { name: "App event stream", note: "views, clicks and response events" },
  { name: "Campaign platform", note: "offers and their outcomes" },
];
/** Each item is exposed by one rule (results come from RULE(id) in dq.ts). */
export const HAVE_NEEDS_WORK = [
  { rule: "R8", text: "Income missing for savings-only customers" },
  { rule: "R11", text: "Consent withdrawals reach the engine late (nightly batch)" },
  { rule: "R19", text: "MCC-to-category map is missing new codes" },
  { rule: "R26", text: "Duplicate response events" },
  { rule: "R21", text: "Savings snapshot is sometimes late" },
];
export const HAVE_MISSING = [
  { name: "Shopee purchase categories", note: "Conditional: consent, an intra-group data sharing agreement and a signed-off impact assessment", tag: "Conditional" },
  { name: "Credit bureau data", note: "Bought from the bureau", tag: "Bought" },
  { name: "Customer 360 / feature store, and the send-time consent check", note: "Proposed in our architecture; not built yet", tag: "To be built" },
];

/** Step 4: C07 in the glossary and the data dictionary. Values from the register (v16 Table C2) and foundation.ts. */
export const GLOSSARY_C07 = [
  ["Business term", "Marketing consent permission value"],
  ["Meaning", "Whether a customer has said yes (Y) or no (N) to one kind of marketing message on one channel"],
  ["Owner", "Head of Marketing, with DPO oversight"],
  ["Why critical", "One late opt-out is a PDPA breach"],
] as const;
export const DICTIONARY_C07 = [
  ["Field name", "consent_permission", true],
  ["Data type", "Other (indicator)", false],
  ["Format", "Y or N, per channel and purpose", false],
  ["Permitted values", "Y, N; a missing value is treated as N", false],
  ["Golden source", "Consent management platform", false],
  ["Refresh", "Real time", false],
  ["DQ rules", "R10 · R12 · R33", false],
] as const;
export const LIFECYCLE_C07 = [
  { stage: "Capture", text: "In the app, or in a channel such as the email unsubscribe log; held on the consent platform" },
  { stage: "Store", text: "Consent platform, the golden source" },
  { stage: "Copy", text: "Feature store, synced within 24 hours and checked again at send time" },
  { stage: "Use", text: "Gate 2 reads it before every prompt" },
  { stage: "Share", text: "With Shopee only under the data sharing agreement" },
  { stage: "Retain and delete", text: "Kept and deleted as the PDPA and our retention rule require" },
];

/** Step 5: policies. Each clause maps to one Lecture 5 data management policy component. */
export const POLICY_COMPONENTS = [
  "Purpose and governance",
  "Applicable laws and regulations",
  "Key definitions and interpretations (glossary)",
  "Data governance",
  "Data culture",
  "Data architecture",
  "Information lifecycle management",
] as const;
export const POLICIES = [
  {
    kind: "AMEND",
    name: "Data Management Policy",
    clauses: [
      ["CDE register with a named owner for each CDE; glossary and data dictionary signed off yearly", "Data governance"],
      ["One golden source per CDE; reference data such as the MCC map changes only under change control", "Data architecture"],
      ["No offer tables in spreadsheets (EUC rules)", "Information lifecycle management"],
    ],
  },
  {
    kind: "NEW",
    name: "Data Quality Policy",
    clauses: [
      ["Two tiers; a green and a red threshold for every rule", "Data governance"],
      ["A failing Tier 1 record is blocked from use at once (fail-closed)", "Information lifecycle management"],
      ["Five escalation triggers; remediation timelines for each red rule", "Purpose and governance"],
    ],
  },
  {
    kind: "AMEND",
    name: "Data Sharing Policy",
    clauses: [
      ["Intra-group sharing with Shopee only under a data sharing agreement", "Applicable laws and regulations"],
      ["Purchase categories, not baskets; a tokenised join key", "Information lifecycle management"],
    ],
  },
  {
    kind: "AMEND",
    name: "Consent and Marketing (PDPA) procedures",
    clauses: [
      ["A withdrawal takes effect within one business day", "Applicable laws and regulations"],
      ["Consent checked again at send time, before every prompt", "Information lifecycle management"],
      ["Do Not Call check for calls and SMS", "Applicable laws and regulations"],
    ],
  },
  {
    kind: "NEW",
    name: "AI and Model Risk Policy",
    clauses: [
      ["Follows the MAS AI Risk Management Guidelines and the FEAT principles", "Applicable laws and regulations"],
      ["People approve every offer and every eligibility rule", "Purpose and governance"],
      ["Drift and fairness monitored, with a reason code logged for each prompt", "Data governance"],
    ],
  },
  {
    kind: "AMEND",
    name: "Information Lifecycle / Retention",
    clauses: [
      ["Retention and deletion rules for consent records and response events", "Information lifecycle management"],
      ["Copies in the feature store are deleted with their source", "Information lifecycle management"],
    ],
  },
] as const;

/** Step 6: the Lecture 4 building blocks of data culture, one MariBank action each. */
export const CULTURE = [
  { block: "Tone at the top", action: "The CEO sponsors the initiative; the Board sees the data quality dashboard every quarter." },
  { block: "KPIs and rewards structure", action: "Data quality results sit in each owner’s scorecard. Campaign teams are measured on uplift versus the holdout group, not prompts sent." },
  { block: "Corporate values", action: "Customer trust first: we don’t send a prompt we couldn’t defend to the customer." },
  { block: "Senior communications", action: "A monthly data quality note to campaign and product teams shows what the gates blocked, and why." },
  { block: "Long term sustainability", action: "Glossary, dictionary and thresholds reviewed every year; data owners named in their role descriptions." },
  { block: "Embedding into operations", action: "Fix at the source, never inside the model. Anyone can stop a campaign over a data issue, without blame." },
  { block: "Decision making", action: "Campaign go / no-go is decided on holdout results and the data quality dashboard, not on opinion." },
  { block: "Data-enabled processes", action: "Every offer decision logs its rule version and reason code, so any prompt can be traced and explained." },
  { block: "Capability building", action: "Data literacy for marketing and product teams; training for data stewards." },
];

/** Step 7: owners from the register (v16 Table C2), grouped as the register names them. */
export const OWNERS = [
  { role: "Head of Consumer Banking", ids: ["C01", "C11", "C12"] },
  { role: "Head of Operations (KYC)", ids: ["C02", "C03"] },
  { role: "Head of Credit Risk", ids: ["C04", "C05", "C06"] },
  { role: "Head of Marketing (DPO oversight)", ids: ["C07", "C08", "C09", "C10", "C20", "C21", "C22", "C23", "C24"] },
  { role: "NBA product owner", ids: ["C13", "C14"] },
  { role: "Head of Cards", ids: ["C15", "C16", "C17", "C18"] },
  { role: "Head of Deposits", ids: ["C19"] },
];
export const DEFENCE = [
  { n: "1st", text: "Data owners, stewards, Technology and Analytics: own the data and run the controls" },
  { n: "2nd", text: "DMO, Risk, Compliance and the DPO: set policy and thresholds, and test independently" },
  { n: "3rd", text: "Internal Audit: independent assurance each year" },
];
export const HUMAN_IN_LOOP = [
  "People approve every offer, eligibility rule and limit; the engine delivers only pre-approved prompts",
  "People review exceptions, complaints, model drift and rule changes",
];
export const EXTERNAL = [
  { who: "Shopee", role: "Data provider", text: "Conditional. Shares data only under the data sharing agreement and consent wording; the DPO confirms the scope." },
  { who: "MAS and PDPC", role: "Regulators", text: "MAS: AI Risk Management Guidelines and FEAT principles. PDPC: the PDPA, including consent and Do Not Call." },
];

/** Step 8: what each data type drives. Example rules are from dq.ts. */
export const TYPE_COLUMNS = [
  { type: "External reference", label: "External reference table type values", rules: "Conformity and coverage against the standard list: ISO 4217 and ISO 18245, and every valid code mapped", eg: "R19", egText: "Every valid MCC maps to a spend category" },
  { type: "Internal reference", label: "Internal reference tables", rules: "Valid values: the value is on the bank’s approved list", eg: "R13", egText: "Product code and status are on the approved lists" },
  { type: "Unique identifier", label: "Unique identifiers", rules: "Uniqueness: each ID is stored once", eg: "R26", egText: "Each event ID is stored once" },
  { type: "Date", label: "Date values", rules: "Timeliness and conformity: a valid date, refreshed in time", eg: "R9", egText: "Income verified within 12 months" },
  { type: "Amount", label: "Amounts", rules: "Completeness and reconciliation to source", eg: "R8", egText: "Income present, no 0 or 99,999 placeholders" },
  { type: "Other", label: "Others (indicators)", rules: "Consistency with the authoritative copy, and accuracy of the decision", eg: "R12", egText: "Feature-store permission equals the consent platform" },
] as const;
/** What profiling looked for, and what the rules then counted (counts from dq.ts). */
export const PROFILING = [
  { head: "Nulls and placeholders", text: "Income missing, or set to 0 or 99,999", refs: [["R8", "customers"]] },
  { head: "Defaults", text: "Date of birth on 1 January or 1900-01-01; merchant code 0000", refs: [["R7", "dates of birth"], ["R18", "merchant codes"]] },
  { head: "Duplicates", text: "The same event ID stored twice", refs: [["R26", "events"]] },
  { head: "Formats", text: "Currency codes off the ISO 4217 list, or with the wrong decimals", refs: [["R15", "transactions"]] },
] as const;

/** Step 9: the five red-rule issues, condensed from REMEDIATION_RED in dq.ts (dates left out; they are still to be confirmed). */
export const REMEDIATE = [
  { issue: "Consent timing", rules: ["R11", "R33"], owner: "Head of Marketing; DPO oversees", tactical: "Shared suppression list at once, real-time post to the consent platform, send-time check; contact the 5 customers and log with the DPO", strategic: "Real-time consent API called by Gate 2", tDate: "By 4 Dec 2026", sDate: "By 31 Jan 2027", retest: "Opt-out send check and consent timing check at 100% for 14 consecutive days" },
  { issue: "Duplicate response events", rules: ["R26"], owner: "Head of Marketing; app engineering supports", tactical: "De-duplicate on event ID in the Curate layer; restate November ROI", strategic: "Idempotent event delivery in the next app release", tDate: "By 9 Dec 2026", sDate: "By 15 Jan 2027", retest: "Duplicates at or below 0.1% for two weeks; restated ROI signed off by Finance" },
  { issue: "Unmapped MCCs", rules: ["R19"], owner: "Head of Cards", tactical: "Map the missing codes and rebuild features", strategic: "Map updates under change control for each scheme release; daily unmapped-code alert", tDate: "By 9 Dec 2026", sDate: "By 31 Jan 2027", retest: "At or above 99.5% for three weekly runs" },
  { issue: "Consent copy mismatch", rules: ["R12"], owner: "Head of Marketing", tactical: "Intraday refresh; mismatched records blocked meanwhile", strategic: "The same consent API as the consent timing fix", tDate: "By 11 Dec 2026", sDate: "By 31 Jan 2027", retest: "100% match for 14 consecutive days" },
  { issue: "Missing income", rules: ["R8"], owner: "Head of Credit Risk", tactical: "Ask for MyInfo income before a card invite", strategic: "Request income at onboarding where the customer consents", tDate: "By 31 Dec 2026", sDate: "By 31 Mar 2027", retest: "At or above 99.5% for one full month" },
];
export const PREVENT_DETECT_CORRECT = [
  { name: "Prevent", text: "System restrictions, mandatory fields, maker-checker on offer terms, default deny when consent is blank", owner: "Data Owners, with Technology" },
  { name: "Detect", text: "Daily reconciliation to golden sources, dashboard, anomaly detection, monthly sample of merchant codes", owner: "Business Data Stewards, with the DMO" },
  { name: "Correct", text: "Root-cause analysis within five working days; tactical fix, then strategic fix", owner: "Data Owner accountable; DMO tracks" },
];

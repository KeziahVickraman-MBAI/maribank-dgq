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
    notes: ["Copy of the overview slide with one change: the title now says ten CDE groups (24 CDEs in ten groups) instead of ten data elements. Nothing else on the slide changes."],
  },
  "new-08b": {
    ...S04,
    title: "The engine runs on six data domains, five of them MariBank’s own",
    notes: [
      "Six data domains feed the engine. Five are MariBank’s own: customer profile and product ownership from the CIF (populated from MyInfo), card transactions from the card platform, savings balances from the core banking ledger, in-app behaviour from the app event stream, and marketing responses and consent from the campaign and consent platforms.",
      "Refresh rates are as in the report: daily, near real time, end of day, real time, real time, and daily for Shopee.",
      "Shopee data is a conditional proposal: useful but not necessary, so the engine launches on MariBank data alone. It is added only once availability, consent and a data-sharing agreement are verified.",
      "Reference data (ISO code lists, the MCC-to-category map, FX and cashback rates) and the credit bureau support every domain.",
      "Source: trimmed report, Section 03.",
    ],
  },
  "new-08": {
    num: "04",
    label: "The Shared Data Foundation",
    title: "24 CDEs were identified based on 8 selection criteria from 40 inventoried data fields",
    notes: [
      "We worked backwards from the output, as in the Lecture 4 “fine revenue” example. About 40 fields were broken into atomic fields, each with one definition and one golden source, and scored against the eight criteria. 22 met at least three criteria including 1, 2 or 5. Two more enter by owner override: C10 consent effective time (one late opt-out is a PDPA breach whatever the volume) and C14 rule version (without it no offer decision can be reproduced for MAS or for a complaint). That gives 24 CDEs in ten groups: 15 Tier 1 and 9 Tier 2, each signed off by its owner.",
      "Judgements that shaped the list: (1) criterion 1 is read broadly to include compliance inputs such as consent before a message or income before a credit offer; under the strict reading C05, C08 and C09 would enter by override instead, so the list does not change. (2) The single event timestamp is split: C23 prompt dispatch is Tier 1 (frequency cap, opt-out evidence, start of the attribution window) and C24 response receipt is Tier 2. (3) Four reference items are registered as critical reference data: the MCC map (RD01), FX rates (RD02), cashback rates (RD03) and eligibility parameters (RD04). (4) C13 eligibility flag is computed but registered, because the rules engine is its system of record.",
      "Owner override: a field with fewer criteria qualifies when one consequence alone is material (a regulatory breach, direct customer harm, or a financial exposure above a stated materiality level, illustratively S$100,000 a year). The Data Management Office approves each override.",
      "A Tier 2 defect gets Tier 1 handling at once if: (1) it comes from a shared mapping, code table, feed or release; (2) it affects more than 0.5% of customers’ features in one run, or a whole MCC or product; (3) it misstates one transaction by S$5,000 or more, or one balance by S$1,000 or more; (4) the same rule is red on two consecutive daily runs; or (5) the affected features feed offers being sent that day.",
      "Source: trimmed report, Section 03 (Table 1). Full register, scoring and data dictionary: Appendix E. Owner override rule, materiality level and the five triggers are from the full report (v16).",
    ],
  },
  "new-09": {
    num: "04",
    label: "The Shared Data Foundation",
    title: "Governed Data Flow from Golden Sources to AI and Customer Delivery",
    steps: 7,
    notes: [
      "Figure 1 in the report: seven stages, each naming its CDEs and the rules that test them. Gate 1 (data quality checks) sits at stage 3 and Gate 2 (consent and eligibility) at stage 5. Customer ID matching, stage 2, comes before Gate 1.",
      "Click or press the right arrow to follow Daniel, a Mari Savings customer with no credit card: his Mari Debit Card payment posts with MCC 4511 (airlines) in JPY; it joins his Customer ID; Gate 1 checks the MCC and currency; the category map turns 4511 into “Travel”; Gate 2 confirms consent, verified age and income, no card held and no arrears; the 14-day cap is checked and the 0% FX prompt is dispatched; his tap or dismissal feeds ROI and retraining.",
      "The three lineage figures that trace the eligibility flag, the Next Best Action and campaign ROI back to golden sources are in the appendix (Appendix E), together with the five-layer architecture.",
      "Shopee data is a conditional proposal; the six conditions are shown at the bottom.",
      "TODO: Daniel replaces Priya here because Priya already holds a card in the targeting demo. We may later align the targeting demo so one customer runs through the whole deck.",
      "Source: trimmed report, Section 03 (Figure 1 and “How the data flows”). The step order follows the figure, as confirmed by the teammate.",
    ],
  },
  "new-10": {
    num: "07",
    label: "Data Quality Assessment",
    title: "Data Quality Dashboard – When “Very Good” is not Enough",
    steps: 2,
    auto: { 0: 700, 1: 2600 },
    notes: [
      "The method has four steps: understand and profile each golden source, classify each CDE by data type, design 33 business and technical rules, then measure and report. Thresholds are proposals for each owner to confirm; 11 rules are set at 100%: R4, R5, R6, R11, R12, R23, R24, R25, R28, R30 and R33.",
      "Two controls on every rule. The record-level decision control is fail-closed: any record that fails a rule on a Tier 1 CDE is blocked from decisions at once, whatever colour the dashboard shows. Example: a customer whose consent copy in the feature store disagrees with the consent platform gets no prompt until the copies match. Sampled rules such as R24 cannot block every record a logic error affects, so a failed sample suspends the whole rule version. The population reporting threshold judges the health of the process and triggers remediation: green at or above the threshold, red below the red line, amber between.",
      "The wording of the two controls is from the full report (v16) and the group’s PPTX; the trimmed report states the outcome (each rule blocks a failing Tier 1 record at once, 11 thresholds at 100%).",
      "All 33 rules, thresholds and results: Appendix F. Results are illustrative, from a synthetic November 2026 run, not MariBank data.",
    ],
  },
  "new-11": {
    num: "07",
    label: "Data Quality Assessment",
    title: "Data Rules Flag “Customer Consent” for Immediate Attention",
    notes: [
      "An illustrative November 2026 run of 33 rules returns 6 red, 6 amber and 21 green. The dashboard shows each CDE group against each dimension, with the worst rule first in each cell. Click a cell to see the rules in it.",
      "Gaps are ranked by exposure, not failure count. Consent comes first even though R11 and R33 have the fewest failures of the red rules: nothing contained them in November, and each late prompt is a potential PDPA breach. 7 prompts reached 5 customers after they opted out; 18 opt-outs took more than 24 hours to take effect. Then duplicate response events (R26), which overstate campaign ROI at 72.8% against 58.4% corrected. Then revenue: unmapped MCCs (R19, about S$20,400 a year) and missing income (R8, about S$4,100 a year), both contained by fail-closed exclusion.",
      "Each result is judged against its own threshold, so 99.40% is red for consent but would be green for most other rules (v16).",
      "TODO: the report sets consent to be fixed first by 4 December 2026, which is before the 7 December presentation. Confirm the date with the teammate before it is said aloud.",
      "Red-cell wording is from the trimmed report (Table 2). For amber and green cells the rule text, thresholds and failure counts are from the full report (v16, Table D2 and Step 5), because the trimmed report does not carry them. All 33 rules: Appendix F.",
    ],
  },
  "new-12": { num: "", label: "Appendix: cross-sell summary", title: "Cross-sell earns the most, so a stale or wrong field costs the most", notes: ["Copy of the cross-sell summary slide, using the teammate’s CDEs and November results. Layout, S$ value (S$1.44m a year), example and accountable owner are unchanged.", "Data used: her CDE IDs and names. What goes wrong: R8 income missing for the credit-offer population (97.60%, 1,200 customers) and R21 late savings snapshot (96.67%). Control and threshold: per-rule green and red lines, with R9 income verification older than 12 months (96.40%) and R14 postings after account closure (99.70%) as amber rules, and the eligibility rule version (C14, RD04) logged on every decision (R25 at 100%).", "TODO: “Credit bureau grade (bought)” has no equivalent CDE in the teammate’s work and is kept from the old slide. The old “S$50 shown, not S$5” offer-terms example, with its spreadsheet (EUC) root cause and the controlled-system fix, has no equivalent in her work (no offer-terms CDE) and is kept on this copy.", "The fix text uses the report’s remediation plan; target dates are in the appendix (some fall before 7 December 2026, TODO confirm)."] },
  "new-13": { num: "", label: "Appendix: targeting summary", title: "Targeting decides who is contacted, so identity and consent carry the strictest rules", notes: ["Copy of the targeting summary slide, using the teammate’s CDEs and November results. Layout, S$ value (S$1.11m a year), example and accountable owner are unchanged.", "What goes wrong: R11 consent copy not updated within 24 h (99.40%, 18 withdrawals), R33 prompts after withdrawal (7 prompts to 5 customers), R12 feature-store consent against the consent platform (99.98%, 640 combinations blocked), R1 one Customer ID per NRIC/FIN token (99.93%, 140) and R26 duplicate response events (98.70%, ROI 72.8% reported against 58.4% corrected).", "The title is adapted from “identity and consent must be 100% right”: in the report’s thresholds consent rules allow no failures (100% / 100%), while identity uniqueness (R1) is green at 99.99%.", "The old slide’s “about 700 customers a week on 300,000” and “17 of 1,629 birthday prompts” have no equivalent in the teammate’s work and are replaced by her figures."] },
  "new-14": { num: "", label: "Appendix: customer experience summary", title: "The dashboard earns the least, but it shows our data errors to the customer", notes: ["Copy of the customer experience summary slide, using the teammate’s CDEs and November results. Layout, S$ value (S$0.24m a year), example and accountable owner are unchanged.", "What goes wrong: R19 MCC coverage (97.10%, 34,661 transactions without a category) for spending by category, and R7 date of birth conformity (99.80%, 400 records) for the birthday treat. Note the old slide describes the dashboard only; the birthday treat appears on the targeting slide and in the customer-experience demo.", "TODO: “Not marketing: no consent needed to show own data” has no equivalent in the teammate’s work and is kept from the old slide. The old “6.8% of merchant codes” and “2.8% hidden errors” figures are replaced by R18 and R19; a wrong mapping still passes R19, so the MCC map (RD01) also has a monthly sample check of 200 codes (v16 Table B5)."] },
  "new-approach": {
    num: "04",
    label: "Our data management approach",
    concept: "Data management approach · Data as an asset",
    title: "Realising the value of hyperpersonalisation requires a structured approach to data management",
    guide: { step: "Approach", ask: "How should MariBank prepare and govern its data for hyperpersonalisation?", out: "Seven steps, each feeding the next" },
    notes: [
      "(0:35) The valuation shows what data could be worth; the rest of this briefing is how MariBank prepares and manages that data. Our method has seven steps in two phases. First, establish the data foundation: what data do we need, and how do we prepare it? Steps 1 to 5 take us from requirements to architecture, lineage and control points. Then, establish trust in the data: how do we ensure it is fit for purpose? Steps 6 and 7 set quality rules, thresholds and controls, then remediate and verify the controls. Each step’s deliverable becomes the input to the next.",
      "Beneath every step sits the third question: how do we control the data, and who is responsible? Preventive, detective and corrective controls run throughout, and governance (the operating model, ownership, three lines of defence, policies and culture) makes owners accountable for designing, operating, overseeing and testing them. The Next Best Action, or NBA, engine is the AI that chooses each customer’s most relevant offer; we follow one customer, Daniel, from the next slide.",
      "Sources: report Section 03 (Figure 1, seven steps and deliverables), Section 08 (Figure 9, control framework) and Section 09 (governance). The three questions follow the course’s framework, phrased for MariBank.",
    ],
  },
  "new-req": {
    num: "04",
    label: "What data do I need?",
    title: "Working backwards from business objectives, six business questions define the data the engine needs",
    notes: [
      "Report Section 04, Table 1. Following the Fine Revenue example from class, we work backwards from business objectives and customer use cases to the data required, and name the impact if that data is poor. Eligibility here means meeting the criteria for an invitation to apply, not formal credit approval. Because the engine uses AI, requirements must also consider sensitivity, representativeness, accuracy, completeness, accessibility and coverage (report Section 04).",
    ],
  },
  "new-inventory": {
    num: "04",
    label: "What data do I need?",
    title: "The AI engine draws from 5 internal domains with daily profiles to real-time responses; Shopee data is used conditionally.",
    notes: [
      "Report Section 04, Table 2 (continued overleaf). Golden sources are system roles, subject to confirmation with MariBank. The Shopee row is conditional: the existing payment link does not authorise use of Shopee behavioural data. Acquisition methods (collected, received, purchased, intra-group shared) are on the next slide, from Table 4. The earlier Collected / Received / Bought / Shared counts (17 / 7 / 0 / 0) were removed.",
    ],
  },
  "new-gaps": {
    num: "05",
    label: "What data do we need, and how do we prepare it?",
    concept: "Gap assessment · Data acquisition",
    title: "MariBank’s existing data provides a starting point, with potential gaps to address",
    guide: { step: "Step 2", ask: "Do we have that data today, and who fixes it when it breaks?", out: "Gap assessment, used in Step 3" },
    notes: [
      "(0:20) Step 2. We compare the inventory with what MariBank is assumed to hold today; these are assumptions to validate with MariBank, not verified findings. Customer, transaction and behavioural data is likely available but may be fragmented. Consent, income, credit standing and reference data are only partly available. Decision traceability, campaign measurement and DQ monitoring are potential capability gaps, and Shopee data is conditional and not needed at launch. Knowing what is available tells us how each kind of data is sourced: collected by MariBank, received from MyInfo and card schemes, purchased from Credit Bureau Singapore, or shared by Shopee under agreement, each with a clear party who fixes defects at source. How each gap is closed is covered in the steps that follow.",
      "Sources: report Section 04, Tables 3 and 4; Section 09 (the launch needs no Shopee data).",
    ],
  },
  "new-cde": {
    num: "05",
    label: "What data do we need, and how do we prepare it?",
    concept: "Critical data elements · Tiering · Data ownership · Golden sources",
    title: "Prioritising critical data elements focuses resources on areas of greatest business impact",
    guide: { step: "Step 3", ask: "Which data deserves the tightest control?", out: "CDE register, used in Step 4" },
    notes: [
      "(0:30) Step 3. Having found what we need and what we have, we decide which data deserves the most management attention. We started from about 40 candidate data elements and scored each against eight criteria. A field becomes critical if it meets at least three, including regulatory data, privacy or financial impact; 22 qualify this way, and owners add two more, the consent effective time and the rule version, subject to DMO approval. That gives an initial proposed set of 24 CDEs: fifteen Tier 1, escalated the same day, and nine Tier 2, checked daily and reviewed weekly. On the right is the deliverable of this step, the proposed CDE register: ten groups, from customer identity, income and consent to card transactions and offer responses, each with an accountable owner and a proposed golden source. Reference data matters too: one wrong MCC mapping misclassifies every transaction with that code. Golden sources stay proposed until business sign-off, integrity checks, mappings and reconciliation confirm them.",
      "Sources: report Section 05, Table 5; critical reference data and computed fields (report page 11).",
    ],
  },
  "new-app-gaps": {
    num: "",
    label: "Appendix: detailed gap assessment",
    title: "Detailed gap assessment: what is available, where the gaps are and what we propose",
    notes: ["Report Appendix E and Table 3: all four columns for each row. The current-state assessment is illustrative and subject to validation with MariBank."],
  },
  "new-app-docs": {
    num: "",
    label: "Appendix: glossary, dictionary and register",
    title: "Each CDE is defined once in a glossary, a dictionary and a register, and managed across its lifecycle",
    notes: [
      "Report Section 05. The MCC (C18) example shows the same data element documented three ways, with the report’s wording. The lifecycle (create, store, use, share, retain, dispose) shows the proposed controls from the report. Full register and dictionary: Appendix F.",
    ],
  },
  "new-app-crd": {
    num: "",
    label: "Appendix: reference data tables",
    title: "Criticality follows business consequence, so four reference tables are governed like CDEs",
    notes: [
      "Report Section 05 and Appendix G. RD01 MCC-to-category mapping, RD02 FX rates, RD03 cashback rates, RD04 eligibility rule parameters, each with an owner and checks. Computed fields are governed through inputs, logic, regression testing and recomputation; propensity scores fall under model risk management. The offer eligibility flag is computed but registered as a CDE because the rules engine is its system of record and every offer decision depends on it.",
    ],
  },
  "new-arch": {
    num: "05",
    label: "What data do we need, and how do we prepare it?",
    concept: "Data architecture · Capture, Curate, Consume · Control points",
    title: "An integrated data architecture transforms trusted customer data into personalised recommendations",
    guide: { step: "Step 5", ask: "How does data reach an offer, and where do we stop bad data?", out: "Data flow and lineage, used in Step 6" },
    notes: [
      "(0:30) Step 5. The CDEs we identified and documented now move through one architecture: capture, curate and consume, in five layers. This is a conceptual architecture. The two orange pillars are the control points: Gate 1 validates incoming data quality, and Gate 2 makes a final check of eligibility and current consent just before dispatch. The orange path is an illustrative customer journey, following Daniel: his transaction amount, currency and MCC are acquired and pass Gate 1, are converted and mapped to a category, become a 90-day travel spending feature, and go through eligibility, propensity scoring and arbitration, then Gate 2, before the card offer is sent. Responses are captured and validated before any controlled retraining, and governance, metadata, quality, security and auditability run underneath. The detailed data flow and lineage documentation is in the appendix. This sets up how we test that data next.",
      "Sources: report Section 06 (Figure 2, data flow and control points, illustrative end-to-end data flow, NBA recommendation lineage, supporting lineage documentation).",
    ],
  },
  "new-flow": {
    num: "04",
    label: "What data do I need?",
    title: "Daniel’s transaction passes four stages, and three key outputs trace back to golden-source CDEs",
    notes: [
      "Report Section 06: the illustrative end-to-end data flow (Capture, Curate, Decide, Deliver), the lineage of the offer eligibility flag, the NBA recommendation and campaign ROI (Appendix I has the three lineage figures), and the technology requirements (understanding, trusting and using the data). The MAS S$30,000 income point is an internal screening policy, not a legal requirement for the invitation. The frequency cap and marketing eligibility requirements are proposed parameters.",
    ],
  },
  "new-dqmethod": {
    num: "05",
    label: "Is it good enough?",
    title: "We ran a simulated month through 33 data quality rules to show how the method works",
    steps: 0,
    notes: [
      "Report Section 07, Figure 6 (six steps) and Table 6. The scenario is hypothetical: 200,000 customers, 120,000 cards, 1.2 million transactions and 1.5 million prompts in November 2026. No actual MariBank data or record-level synthetic datasets were assessed. The 33 rules span accuracy, completeness, consistency, conformity, timeliness, uniqueness and coverage. All rules and thresholds: Appendix J.",
    ],
  },
  "new-controls": {
    num: "05",
    label: "Is it good enough?",
    title: "Data controls stop a bad record reaching the customer; DQ thresholds show when the data falls short",
    steps: 2,
    auto: { 0: 700, 1: 2600 },
    notes: [
      "In the report these are the record-level controls and population-level thresholds. Report Section 07. Record- and process-level controls act on single records (Tier 1 fail-closed); population-level thresholds trigger remediation (green, amber, red; eleven rules set both lines at 100%). R12’s green and red lines are both 100%. Consent timing: R11 measures propagation against a proposed 24-hour internal service level, R33 compares each prompt with the authoritative withdrawal time. The “Very good” band is from Lecture 7, not the report: all 33 rules would score “Very good” on that band (95% and up; the lowest is 96.40%), yet six are red.",
    ],
  },
  "new-results": {
    num: "06",
    label: "How do we ensure the data is fit for purpose?",
    concept: "DQ measurement and reporting · Dashboards · Prioritising by consequence",
    title: "A risk-based monitoring and reporting framework helps MariBank focus on the most critical data quality issues",
    guide: { step: "Step 6", ask: "Where should management act first?", out: "DQ dashboard, used in Step 7" },
    notes: [
      "(0:30) We recommend three monitoring practices: track every CDE against agreed thresholds on one dashboard, prioritise issues by their commercial, customer and regulatory consequences, and assign every issue, contained ones included, to its accountable owner. To show how this works, we ran a hypothetical assessment of our 33 rules, with hypothetical populations and failure counts, not MariBank results. Of the 33 rules, 21 are green, 6 amber and 6 red, and the six red rules form five priority issues. Ranked by consequence, consent withdrawal comes first even at 99.9995% against a 100% threshold, because each failure can reach a customer. And contained is not harmless: the controls block unsuitable offers, but suitable ones are lost too.",
      "Sources: report Section 07 (Table 6, R19; Figure 7) and Section 08 (five failure scenarios, rank by exposure). All values are illustrative, not MariBank data.",
    ],
  },
  "new-have-gap": {
    num: "04",
    label: "The Shared Data Foundation",
    title: "MariBank already holds most of the data, but five gaps would break the first campaign",
    notes: [
      "Compare what MariBank already has with what it doesn’t. Five source systems are ready (CIF, card platform, core banking ledger, app event stream, campaign platform). Five more are in the bank but need work, and each is exposed by one data quality rule: R8 income missing for savings-only customers, R11 consent withdrawals reaching the engine late (the nightly batch), R19 new MCCs missing from the category map, R26 duplicate response events, R21 the savings snapshot sometimes late. Click a rule chip to see it in the rules appendix.",
      "Not in the bank: Shopee purchase categories (conditional on consent, an intra-group data sharing agreement and an impact assessment), credit bureau data (bought), and the Customer 360 / feature store with the send-time consent check, which we propose to build.",
      "Our assumption: MariBank does not publish its data stack, so the systems named here are proposed system roles (v16 footnote 1). Results are from our synthetic November 2026 sample.",
    ],
  },
  "new-glossary": {
    num: "04",
    label: "The Shared Data Foundation",
    title: "Each 24 CDEs requires a single established meaning, definition and owner",
    notes: [
      "One CDE, C07 the marketing consent permission value, shown three ways. The glossary entry says what it means in plain English, who owns it and why it is critical. The data dictionary entry says how it is stored: type, format, permitted values, golden source, refresh and the rules that test it (R10, R12, R33). The field name is our proposal.",
      "Lifecycle (Proposed): captured in the app or the channel, stored on the consent platform (the golden source), copied to the feature store within 24 hours and checked again at send time, used at Gate 2 before every prompt, shared with Shopee only under the data sharing agreement, then retained and deleted as the PDPA and our retention rule require.",
      "Glossary and dictionary are signed off by each owner and reviewed yearly. The full register is in the appendix.",
    ],
  },
  "new-app-policies": {
    num: "",
    label: "Appendix: policy areas",
    title: "Eight policy areas make these controls mandatory, and every one has a named owner",
    notes: [
      "Report Section 09, Table 11: eight proposed policy areas, each with its responsible owner. Everything on this slide is proposed, subject to a gap assessment. MariBank’s policy inventory is unverified, and many requirements may need only an amendment or a supplementary standard, not a separate document. Personal Data Protection carries the opt-out controls: authoritative consent, a shared suppression list and a send-time check; the 24-hour propagation target is a proposed internal service level, not a statutory deadline.",
    ],
  },
  "new-culture": {
    num: "06",
    label: "How do I control it, and who performs the controls?",
    concept: "Data culture",
    title: "Culture makes the controls last: it starts at the top and is built into daily work, tools and recognition",
    notes: [
      "Culture is built in four groups, each with an owner. Tone at the top: the CEO and Head of Data champion trusted data, and heads answer for their critical data elements. Embedding into operations: data readiness checks in product and campaign planning. Enabling employees: common definitions, a shared catalogue and formal issue management. Long-term sustainability: sharing remediation successes and encouraging people to report defects.",
      "Two design points. Incentives should not reward pass rates alone, because that could discourage reporting defects. And every issue has a home: a register, an owner, a rank by consequence and a monthly review of material issues.",
      "Next: that is the full answer to the three questions. What do we ask management to do about it?",
      "Source: report Section 09, Figure 13: twelve culture-building blocks in four groups.",
    ],
  },
  "new-gov-lead": {
    num: "07",
    label: "How do we control the data, and who is responsible?",
    concept: "Data governance operating model · DCAM · Centralised vs federated",
    title: "A centrally coordinated, business-owned governance model is proposed for MariBank",
    guide: { step: "Governance", ask: "Who leads data management, and how should it evolve?", out: "Operating model, staffed by named owners" },
    notes: [
      "(0:30) In one team member’s prior experience at MariBank, data support was reactive: business teams depended on the data team for extraction requests and fixes, business-facing analytics were thin, backlogs competed, and quality was seen as the data team’s job. These are historical observations, not verified current conditions. Our model answers each one: a lean DMO under a Head of Data reporting to the CEO, because the CEO drives business innovation, in which MariBank’s CEO is actively involved, as well as coordinating across functions with risk oversight; a cross-functional Data Governance Committee, stewards in each function, and accountable business owners. We start centralised and federate only once a DCAM-based readiness check is passed. Centralised coordination does not mean centralised ownership.",
      "Sources: report Section 09 (Figure 10, governance arrangements); Section 09 draft (lean DMO, DCAM).",
    ],
  },
  "new-gov-owners": {
    num: "07",
    label: "Data Governance and Stakeholder Responsibilities",
    title: "Each CDE has an assigned owner chosen across 6 principles, spanning data proximity to decision-making authority",
    notes: [
      "Report Section 09, Figure 11. Proposed assignments, not current appointments, consistent with the CDE register: customer identity with the Head of Consumer Banking (Table 5 splits C02 and C03 to Operations/KYC), income with the Head of Credit Risk, consent with the Head of Marketing with DPO oversight, and the derived eligibility flag and engine performance with the NBA product owner; credit requirements stay with the designated Credit Risk authority. The six principles: identify the data elements, consider proximity to data capture, assess authority to initiate changes, consider where data is materially transformed, resolve ambiguity through the CDO function, and document and hand over.",
    ],
  },
  "new-gov-roles": {
    num: "07",
    label: "Data Governance and Stakeholder Responsibilities",
    title: "Data owners hold accountability, stewards and system owners execute the controls, and 3 lines of defence provide oversight",
    notes: [
      "Report Section 09, Figure 12 and Table 10 (adapted from the IIA, 2020); the detailed RACI is Appendix K. External providers are not accountable roles; MariBank owners stay accountable through agreements and validation. First line: data owners, NBA product owner, stewards, Operations, data engineering, Technology. Second line: the DMO in its oversight capacity, independent Risk, Compliance and the DPO. Third line: Internal Audit, reporting to the Audit Committee. In the consent withdrawal case, Marketing is accountable for consent data; Operations and Technology run the consent record, suppression and send-time checks; the DMO, Risk, Compliance and the DPO challenge; Internal Audit provides assurance.",
    ],
  },
  "new-classify": {
    num: "07",
    label: "Data Quality Assessment",
    title: "Quality checks determined by each CDE’s data type",
    notes: [
      "The second part of our rules method (Lecture 7): classify each CDE by data type. Every CDE is placed using the Data type column of the register: 2 external reference, 7 internal reference, 4 unique identifiers, 5 dates, 4 amounts and 2 others (the two indicators, C07 and C13) = 24.",
      "Each type decides the rule types it needs. Profiling findings shaped the rules: placeholders in income, default dates and the 0000 merchant code, duplicate event IDs, and bad currency formats. Counts are from the synthetic November 2026 sample.",
    ],
  },
  "new-pitfalls": {
    num: "06",
    label: "Remediation and prevention",
    title: "Rank data quality issues by consequence, not by count: contained is not harmless",
    notes: [
      "About 40 seconds. Six rules failed, but they come down to five issues, and the number of bad records does not tell us which one matters most. Take the first one. Only seven prompts went to five customers after they said stop, a tiny failure rate, yet it ranks first because it reached real customers and could be a regulatory breach. Duplicate events also got through, into our reports. The other three were contained: no wrong offer went out. But look at the chain for unmapped merchant codes. The controls blocked wrong offers, and good offers were lost too. Contained is not harmless.",
      "Report Section 08, Table 8 and Figure 8. Counts are hypothetical, in each rule’s own unit. R19 is tested against 1,195,200 transactions with a valid merchant code (about 1.2 million card transactions); 34,661 of them are unmapped, which gives 97.10%. Thresholds are the report’s two lines: R26 target 99.9%, red below 99%; R19 and R8 target 99.5%, red below 98%; R11, R33 and R12 are 100% on both lines. Consent copies and unmapped codes are contained by the decision controls. Financial scale could be estimated only through controlled measurement, so no money figures are shown.",
    ],
  },
  "new-rootcause": {
    num: "06",
    label: "How do we ensure the data is fit for purpose?",
    concept: "Root cause analysis · Investigation evidence · Five root-cause categories · Business impact assessment",
    title: "An evidence-based investigation helps MariBank identify the root cause and business impact of data defects",
    guide: { step: "Step 7", ask: "Why did the data fail, and what does it cost the bank?", out: "Root cause and impact, used to plan the fix" },
    notes: [
      "(0:30) When an issue is found, we recommend an evidence-based investigation: trace the defect back to where it started, validate the suspected cause with evidence, then classify it and assess the business impact. The evidence comes from source records, system logs, lineage documentation and reconciliation. Take unmapped merchant codes, issue 3 on the dashboard. The defect shows up as R19 in red, with travel spend left uncategorised. Tracing back, the card scheme’s code was valid and the card platform captured it correctly; the suspected cause is a missing entry in the category map RD01, which would fall under program logic or data transformation. The potential impact runs from an incomplete spending profile to less relevant recommendations and missed cross-selling.",
      "Sources: report Section 08 (Figure 8, Table 7 scenario 1, root-cause categories); Section 06 (Gate 1 MCC check, RD01). Illustrative case, not a confirmed finding.",
    ],
  },
  "new-fix": {
    num: "06",
    label: "How do we ensure the data is fit for purpose?",
    concept: "Remediation · Preventive, detective and corrective controls",
    title: "MariBank should address immediate data defects while strengthening controls to prevent recurrence",
    guide: { step: "Step 7", ask: "How do we fix it, and keep it fixed?", out: "Remediation plan, monitored under governance" },
    notes: [
      "(0:30) We recommend three remediation practices: tactical remediation to correct and contain the defect, strategic remediation to address the underlying cause, and control verification to prove the fix works. For unmapped MCCs, that means correcting the mappings and rebuilding profiles, then building mapping updates into card-scheme release change control, verified by R19 at 99.5% or above for three weekly runs, owned by the Head of Cards. For consent withdrawal, we suppress affected outreach and investigate, then build a real-time consent service with send-time validation at Gate 2, verified by R11 and R33 at 100% for 14 days, owned by the Head of Marketing with DPO oversight. Restoring the pass rate is not enough: an issue closes only once the cause is validated, the fix tested, the control proven and the owner has signed off. Preventive, detective and corrective controls, with AI under human approval, keep it fixed. None of this works without accountable owners and oversight, which is where governance comes in.",
      "Sources: report Section 08 (Table 8 row 1, Figure 9, AI and machine learning as preventive controls); appendix remediation tables.",
    ],
  },
  "new-app-rootcauses": {
    num: "",
    label: "Appendix: root causes of all 12 red and amber rules",
    title: "Root causes of all 12 red and amber rules",
    notes: [
      "Report Appendix J (Tables J10, J12 and J13). Six red rules and six amber rules, with the likely cause as a hypothesis. Categories are our mapping onto the five root-cause categories; causes are hypotheses until the owners confirm them. Counts are hypothetical. Contained means a decision control stops the effect reaching the customer; R11, R33 and R26 are not contained in the assumed November baseline.",
    ],
  },
  "new-remediate": {
    num: "05",
    label: "Is it good enough?",
    title: "All failures must undergo root-cause remediation by an assigned owner and pass mandatory retesting",
    notes: [
      "Left: the five red-rule issues (R11 and R33 are one consent-timing issue) with owner, tactical fix, strategic fix and the retest criterion, condensed from the remediation plan. Target dates are the report’s (Table J12), proposed rather than achieved; consent is first, by 4 December 2026, before the 7 December presentation.",
      "Prevent, detect, correct, each with its owner, is on the controls and remediation slide in the appendix: prevent (Data Owners, with Technology), detect (Business Data Stewards, with the DMO), correct (the accountable Data Owner; the DMO tracks).",
    ],
  },
  "new-daniel": {
    num: "",
    label: "Our running example",
    title: "Follow Daniel, one customer, from his payment to his offer",
    notes: [
      "Daniel is the customer we follow. He is a Mari Savings customer with no credit card, and he pays for a flight in yen with his Mari Debit Card (MCC 4511, airlines). The end product for him is the 0% FX fee Mari Credit Card offer, shown only if his data is right and his consent is on file.",
      "The next slides follow his data: what we hold and which fields matter, what each one means and how his record flows through two gates; then the policies, culture and owners that keep those controls binding; then where the data fails in our test, and how each failure is fixed. Daniel is a character in our deck, not in the report: the click-through on the data flow slide is his story.",
    ],
  },
  "new-rollout": {
    num: "07",
    label: "Implementation and conclusion",
    concept: "Implementation roadmap · Success criteria",
    title: "Fix the foundations first, pilot with a holdout group, and scale only when the controls hold",
    notes: [
      "Four phases, all proposed. First the foundations: the CDE register, owners, dictionary, rules, thresholds and the consent gate. Then integrate on bank data only. Then a pilot with a randomised holdout, so benefits are measured and not assumed. Then evaluate and scale, adding Shopee data only if consent, authorisation and value are proven.",
      "So we ask management for four decisions. Appoint a Head of Data reporting to the CEO, with a lean data office and a governance committee. Confirm one accountable owner for each of the 24 critical data elements. Fix consent before any prompt is sent. And approve a controlled pilot on bank data only, with agreed success criteria.",
      "Next: let us close with what this does, and does not, guarantee.",
      "Source: the phases, success criteria and decisions are our proposal, built from the report’s governance model (Section 09), remediation priorities and dates (Section 08, Appendix J) and recommendation (Section 10). The report has no separate roadmap section.",
    ],
  },
  "new-conclusion": {
    num: "08",
    label: "Conclusion",
    concept: "Data-driven platform (ACCT673) · Proposed target state",
    title: "A trusted data-driven platform provides the foundation for hyperpersonalisation and future innovation",
    guide: { step: "Conclusion", ask: "What does a trusted data foundation give MariBank?" },
    notes: [
      "(0:25) To close, here is the target state our seven steps build, on the course’s data-driven platform. Data is captured, curated and consumed, with governance, metadata and security underneath. Everything in orange is what our method strengthens or introduces: governed acquisition and the two gates, Customer 360 and reference mappings, critical data elements, quality and lineage, the catalogue, ownership, policies and culture. That trusted platform is what enables cross-selling, consumer targeting and customer experience, and through them sustainable profitability. Good data is necessary, not sufficient, so we recommend a controlled pilot, scaled only when the data quality, business and responsible-AI criteria are met.",
      "If asked about generative AI: if a generative model later drafts offer text or insights, a wrong field would become confident, wrong advice, so the same CDE controls and Gate 2 must govern what it reads.",
      "Sources: ACCT673 course materials, ‘A data driven platform’ (adapted and simplified); report Sections 03 to 10. A proposed target state, not an implemented or validated platform; the S$213,000 relates mainly to cross-selling contribution.",
    ],
  },
  "new-answer": {
    num: "07",
    label: "Implementation and Conclusion",
    title: "How our proposal answers the project question",
    notes: [
      "Each part of project question 2, and the slides that answer it. Slide numbers are looked up from the deck order, so the chips always go to the right slide. The appendix chips open the failure scenarios and the remediation tables, and Back returns here.",
    ],
  },
  "new-docs": {
    num: "05",
    label: "What data do we need, and how do we prepare it?",
    concept: "Business glossary · Data dictionary · CDE register · Data lifecycle",
    title: "Consistent data definitions and standards enable reliable use of data for hyperpersonalisation",
    guide: { step: "Step 4", ask: "Does everyone mean the same thing by each data element?", out: "Data catalogue, used in Step 5" },
    notes: [
      "(0:25) Step 4. Having identified our CDEs, owners and golden sources, we now document each one consistently. This applies to all 24 proposed CDEs; we illustrate it with the merchant category code on Daniel’s airline payment, C18. The business glossary gives its business meaning, the data dictionary its technical specification, and the CDE register why it is critical and how it is governed, with its criteria, rules and approver. Three artefacts, one data element. Beyond documentation, lifecycle controls apply to all data behind hyperpersonalisation, from creation to disposal. Note that withdrawing consent stops the relevant marketing use, but it is not disposal: the underlying records may still need to be retained.",
      "Source: report Section 05 (data definition and documentation, MCC example, data lifecycle management).",
    ],
  },
  "new-policies": {
    num: "06",
    label: "How do I control it, and who performs the controls?",
    concept: "Data policies",
    title: "Eight policy areas make the controls mandatory, and every one has a named owner",
    notes: [
      "Owners and controls only bind if policy makes them mandatory. We propose eight policy areas, each with a responsible owner. Personal Data Protection is the one behind the opt-out controls: an authoritative consent record, a shared suppression list and a send-time check. The 24-hour propagation target is a proposed internal service level, not a statutory deadline.",
      "We have not seen MariBank’s policy inventory, so many of these may need only an amendment or a supplementary standard, not a new document.",
      "Next: policy makes the controls mandatory. Culture is what makes them last.",
      "Source: report Section 09, Table 11. Everything on this slide is proposed, subject to a gap assessment.",
    ],
  },  "new-policy-culture": {
    num: "07",
    label: "How do we control the data, and who is responsible?",
    concept: "Data policies · Data culture building blocks",
    title: "Hyperpersonalisation provides an opportunity to strengthen MariBank’s policies and embed a data-driven culture",
    guide: { step: "Governance", ask: "What makes the controls mandatory, and makes them last?", out: "Policies and culture, the trusted foundation" },
    notes: [
      "(0:35) On the left, policies: eight areas we recommend MariBank reviews, and amends where necessary, because hyperpersonalisation touches them, above all ecosystem data sharing, personal data use and AI governance. Each has potential owners to engage; MariBank’s policy inventory is unverified, so these are proposals. On the right, culture, in two parts. First, what our initiative already enables: AI-driven hyperpersonalisation upgrades MariBank’s data tools, and embeds data into operations through data-driven customer targeting, automated cross-selling and personalised insights, and developing business data stewards. It rests on foundations we have already set out: the seven-step methodology, the policy reviews and the proposed quality, control and governance practices. Second, what we additionally recommend management does: set the tone at the top, through sponsorship, KPIs and rewards, values and senior communications; empower staff to report defects and own data quality; and share success stories. Together they sustain the culture over the long term, all twelve building blocks covered. That is the move from a single data-driven innovation to a sustainable data-driven organisation, which the final slide shows as a platform.",
      "Sources: report Section 09 (Table 9, policies; culture building blocks).",
    ],
  },

  "new-reqdom": {
    num: "05",
    label: "What data do we need, and how do we prepare it?",
    concept: "Data requirements · Data domains",
    title: "Business objectives and customer use cases should drive MariBank’s data requirements",
    guide: { step: "Step 1", ask: "What data does each hyperpersonalised offer need?", out: "Data inventory, used in Step 2" },
    notes: [
      "(0:30) Take one customer. Daniel, an existing Mari Savings customer, pays for an overseas flight in yen using his Mari Debit Card but does not hold a Mari Credit Card. The opportunity is to identify his travel needs and recommend the no-FX-fee Mari Credit Card, subject to eligibility and consent.",
      "We start from the business, not from the data. The overarching objective is sustainable profitability, through increasing product uptake, improving marketing effectiveness and strengthening engagement and loyalty, within regulatory and risk requirements. Working backwards, the engine must answer six questions, from who the customer is to how effective an offer was, and each sets the data we need. The result is the data inventory: five internal domains, Shopee conditional, plus reference and external data. It feeds Step 2.",
      "Sources: report Sections 01, 02 and 04 (Tables 1 and 2); objectives as on Slides 3 to 5.",
    ],
  },
  "new-test": {
    num: "06",
    label: "How do we ensure the data is fit for purpose?",
    concept: "DQ lifecycle · Profiling · Classification · DQ rules · Controls vs thresholds",
    title: "Business requirements determine the data quality rules and controls embedded within our proposed architecture",
    guide: { step: "Step 6", ask: "What does good-quality data look like, and how do we keep it that way?", out: "DQ rules, thresholds and controls, used in the case study" },
    notes: [
      "(0:30) Step 6. Before the case study, the method MariBank should adopt: the course’s five-phase, fifteen-step data quality lifecycle. Business rules and thresholds come first, then profiling, classification and patterns, and only then technical rule design; controls, measurement, reporting, remediation and monitoring follow, in a continuous loop. Applied across our 24 CDEs, that gives 33 proposed rules across seven dimensions, with accuracy the largest because many Tier 1 decisions rest on checking a value against its evidence. Two things must not be confused. A data control works on one record: at Gate 2, from our architecture, a customer without income on file is simply not offered the card. A DQ threshold works on the whole population: income completeness is measured against 99.5% green and 98% red, and below red the owner must remediate.",
      "Sources: Lecture 9, ‘Recap of Data Quality Measurement’ (five phases, 15 steps); report Section 07 (Figure 6, rules by dimension, two controls on every rule).",
    ],
  },
  "new-owners-lines": {
    num: "07",
    label: "How do we control the data, and who is responsible?",
    concept: "Data ownership · Stakeholder roles · Three lines of defence",
    title: "Effective hyperpersonalisation requires clear accountability for data quality, controls and AI-driven decisions",
    guide: { step: "Governance", ask: "Who is accountable for each piece of data, and who checks?", out: "Ownership and three lines, written into policy" },
    notes: [
      "(0:35) This is how the operating model on the previous slide becomes accountability. These are proposed arrangements, not confirmed appointments. Take consent through all three lines. In the first, the Head of Marketing owns consent data, and Operations and Technology operate suppression and send-time checks. In the second, the DMO in its oversight capacity, with Risk, Compliance and the DPO, reviews and challenges whether those controls work; the DMO’s operational support is kept apart from this oversight role. In the third, Internal Audit independently assesses the consent controls and reports to the Audit Committee. On the right: six principles assign owners consistently with the CDE register; the NBA product owner answers for the engine with people approving its rules; and Finance owns the FX rate table and signs off campaign ROI, distinct from Internal Audit’s assurance. Throughout, MariBank stays accountable for data it sources externally.",
      "Human in the loop: the AI recommends, people set the boundaries. Product, Marketing, Risk and Compliance approve every offer, eligibility rule and frequency cap, each rule set versioned; the engine delivers only pre-approved offers; people review exceptions, complaints, model drift and rule changes. The NBA product owner answers for the engine, listed in the AI inventory under the MAS Guidelines on AI Risk Management and tested for fairness under FEAT. Source: report Section 09, page 21.",
      "Sources: report Section 09 (stakeholders, owner assignment steps, RACI, three lines of defence); Section 05, Table 5.",
    ],
  },
  "new-app-inventory": {
    num: "",
    label: "Appendix: full data inventory",
    title: "Full data inventory: example elements, golden source, use and freshness for each domain",
    notes: [
      "Report Section 04, Table 2. Golden sources are system roles, subject to confirmation with MariBank. The Shopee row is conditional: the existing payment link does not authorise use of Shopee behavioural data.",
    ],
  },
  "new-app-req": {
    num: "",
    label: "Appendix: requirements from business objectives",
    title: "Working backwards from business objectives, six business questions define the data the engine needs",
    notes: [
      "Report Section 04, Table 1. We work backwards from business objectives and customer use cases to the data required, and name the impact if that data is poor. Eligibility here means meeting the criteria for an invitation to apply, not formal credit approval. Because the engine uses AI, requirements must also consider sensitivity, representativeness, accuracy, completeness, accessibility and coverage.",
    ],
  },
  "new-app-method": {
    num: "",
    label: "Appendix: one rule through the six steps",
    title: "Following one rule, consent timing, through the six assessment steps",
    steps: 0,
    notes: [
      "Report Section 07, Figure 6 (six steps) and Table 6. The scenario is hypothetical: 200,000 customers, 120,000 cards, 1.2 million transactions and 1.5 million prompts in November 2026. No actual MariBank data or record-level synthetic datasets were assessed. The 33 rules span accuracy, completeness, consistency, conformity, timeliness, uniqueness and coverage.",
    ],
  },
  "new-app-controls": {
    num: "",
    label: "Appendix: opt-out worked example",
    title: "Data controls stop a bad record reaching the customer; DQ thresholds show when the data falls short",
    steps: 2,
    auto: { 0: 700, 1: 2600 },
    notes: [
      "Report Section 07. Record- and process-level controls act on single records (Tier 1 fail-closed); population-level thresholds trigger remediation (green, amber, red; eleven rules set both lines at 100%). Consent timing: one rule measures propagation against a proposed 24-hour internal service level, the other compares each prompt with the authoritative withdrawal time.",
    ],
  },
  "new-app-pitfalls": {
    num: "",
    label: "Appendix: the five pitfalls",
    title: "Rank data quality issues by consequence, not by count: contained is not harmless",
    notes: [
      "Report Section 08, Table 8 and Figure 8. Six rules failed, forming five issues. Counts are hypothetical, in each rule’s own unit. Consent copies and unmapped codes are contained by the decision controls, yet appropriate offers are still suppressed. Financial scale could be estimated only through controlled measurement, so no money figures are shown.",
    ],
  },
  "new-app-register": { num: "", label: "Appendix: CDE register", title: "The CDE register: 24 CDEs, each with one owner", notes: ["All 24 CDEs with their group, tier, golden source and accountable owner. C10 and C14 are CDEs by owner override. Full register, scoring and data dictionary: Appendix E.", "Definitions are condensed to one line from the full register (v16 Table C2); each CDE has one glossary definition and one data-dictionary entry in the data catalogue, signed off by its owner."] },
  "new-app-scoring": { num: "", label: "Appendix: CDE scoring", title: "CDE scoring matrix: 24 CDEs against the eight criteria", notes: ["A field is a CDE if it meets at least three criteria, one of them 1, 2 or 5. C10 and C14 score only two criteria and enter by owner override (highlighted). Appendix E.", "Three fields were scored but kept as monitor-only: credit-limit utilisation (criteria 3 and 8; not a Gate 2 input), device type (criterion 2) and raw merchant name (criterion 4).", "Source: full report (v16 Table B1)."] },
  "new-app-lineage": { num: "", label: "Appendix: lineage A1", title: "Lineage A1: the offer eligibility flag", notes: ["Read bottom-up: golden source, computed check, then the data element. Each box carries the criteria it meets. Appendix E.", "Computed fields are not registered as CDEs, except the eligibility flag, whose system of record is the rules engine. The footnote gives the controls (v16 Table A2)."] },
  "new-app-lineage-a2": { num: "", label: "Appendix: lineage A2", title: "Lineage A2: what drives the Next Best Action", notes: ["Next Best Action traced back to golden sources. Appendix E. The footnote gives the controls (v16 Table A2)."] },
  "new-app-lineage-a3": { num: "", label: "Appendix: lineage A3", title: "Lineage A3: where campaign ROI comes from", notes: ["Campaign ROI traced back to golden sources. Appendix E. The footnote gives the controls (v16 Table A2)."] },
  "new-app-architecture": { num: "", label: "Appendix: architecture", title: "Proposed architecture: five layers and two control gates", notes: ["The five-layer view moved here from the data-flow slide. Data passes a quality gate on the way in (Gate 1, in Capture) and an eligibility and consent gate (Gate 2, in Decide) before any prompt. Customer responses feed back to Capture.", "Source: full report (v16 Figure F1 and Table F1; the trimmed report does not carry this figure, letter TBC)."] },
  "new-app-rules": { num: "", label: "Appendix: all 33 rules", title: "All 33 data quality rules, thresholds and November results", notes: ["All 33 rules with thresholds and illustrative November 2026 results. Sort by clicking a column heading; filter by CDE group. Click a row for the full rule, record-level control and what happens if it fails. Appendix F.", "Results are illustrative, from a synthetic population (200,000 customers, 1.2 million transactions, 1.5 million prompts), not MariBank data."] },
  "new-app-costs": { num: "", label: "Appendix: cost of the red rules", title: "What the red rules cost, and whether they are contained", notes: ["One row per issue group: customers affected, financial exposure, whether the November control contained it, and the next action. Consent (R11, R33) is a maximum exposure, not an expected loss.", "Estimates assume S$120 of first-year contribution per active cardholder (an approved applicant who activates the card), counted once a year. Ranges are the low and high cases of the sensitivity analysis. R19 always costs about five times R8.", "TODO: population-dependent figures read from /data/config.ts (POPULATION); confirm them with the teammate. Source: full report (v16 Tables D8 to D10; letter TBC)."] },
  "new-app-remediation": { num: "", label: "Appendix: remediation, red rules", title: "Remediation plan: the six red rules, with owner, actions and retest", notes: ["Each red rule has a root-cause hypothesis (it stays a hypothesis until the investigation confirms it), an accountable owner, tactical and strategic actions, and a retest criterion. The six amber rules are all contained by blocking, exclusion or a specified fallback, so each gets an owner and a review date rather than an urgent fix.", "TODO: dates are shown as targets; some fall before the 7 December 2026 presentation. Confirm with the teammate before presenting them as commitments.", "Source: full report (v16 Tables D11 and D12; letter TBC)."] },
  "new-app-remediation-amber": { num: "", label: "Appendix: remediation, amber rules", title: "Remediation plan: the six amber rules, contained and owned", notes: ["The six amber rules are all contained by blocking, exclusion or a specified fallback, so each gets an owner and a review date rather than an urgent fix.", "TODO: dates are shown as targets; confirm with the teammate before presenting them as commitments.", "Source: full report (v16 Table D12; letter TBC)."] },
  "new-app-refdata": { num: "", label: "Appendix: reference data", title: "Critical reference data and when a Tier 2 defect escalates", notes: ["Four reference items are registered as critical reference data, each with an accountable owner and a measurable correctness check: a coverage check alone is not enough, because a wrong MCC mapping still passes R19.", "A Tier 2 defect gets Tier 1 handling at once if any of the five triggers applies. Tier 1 handling means the affected features are frozen at their last good values, affected offers are suspended and the owner is told the same day.", "Source: full report (v16 Tables B4 and B5 and section 1.2; letter TBC)."] },
  "new-app-shopee": { num: "", label: "Appendix: Shopee design rules", title: "Rules that bound the Shopee design", notes: ["Shopee data is useful but not necessary, so the engine launches on MariBank data alone and adds Shopee signals in a later phase once five conditions are met. These rules bound the design: both gates sit inside the architecture rather than in a policy document.", "Legal references are the group’s reading of public sources and should be confirmed by Compliance.", "Source: full report (v16 Appendix G, Table G1; letter TBC)."] },
};

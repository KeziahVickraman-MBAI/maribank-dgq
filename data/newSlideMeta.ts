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
    num: "",
    label: "Our data management approach",
    concept: "The data journey · Data as an asset",
    title: "The S$213k is only real if the engine can trust its data, and three questions decide that",
    notes: [
      "Time 0:35. Point at: the dark strip, then the three questions.",
      "Say: That S$213,000 is only earned if every offer rests on data the bank can trust. So our recommendation, up front: fix the data foundations first, pilot with a holdout group, and scale only when the controls hold. Three questions get us there: what data do I need, is it good enough, and how do I control it. From here on, everything is our proposal and the quality figures are simulated. Daniel is our running example.",
      "If asked: The S$213,000 is the report’s Income Approach figure: S$288,000 annual benefits less S$75,000 additional operating costs. The three questions are the report’s data journey; the third is governed throughout. Daniel is our name for the customer in the report’s illustrative flow, which leaves him unnamed. Each line on the slide opens the slide that covers it. Source: report Sections 01, 02 and 10.",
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
    num: "04",
    label: "What data do I need?",
    concept: "Gap assessment · Data acquisition",
    title: "Core data is assumed available; the gaps are consent, income, reference data, decision tracing and measurement",
    notes: [
      "Time 0:25. Point at: the four columns, left to right.",
      "Say: Mostly, on our assumptions. Core customer, transaction and behavioural data is assumed available. Consent, income and reference data are only partly there. Two capabilities are missing: tracing past decisions and measuring campaigns. And whoever supplies the data, MariBank stays accountable for it. So which fields deserve the most control?",
      "If asked: Three items are partly available (marketing consent, income and credit standing, reference data); two are capability gaps (eligibility and decision management, campaign measurement and data quality management); Shopee data is conditional. The strip shows how each kind of data is acquired and who fixes a defect at source. The full table with proposed enhancements is in the appendix. The assessment is illustrative and subject to validation with MariBank. Source: report Section 04, Tables 3 and 4.",
    ],
  },
  "new-cde": {
    num: "04",
    label: "What data do I need?",
    concept: "Critical data elements · Tiering · Ownership and golden sources",
    title: "We focus control on 24 critical data elements, 15 of them Tier 1, each with one owner and one golden source",
    notes: [
      "Time 0:35. Point at: the funnel, then the owner table.",
      "Say: We cannot control every field equally, so we focus. From about forty fields, eight selection criteria leave twenty-four critical data elements. Fifteen are Tier 1: a defect there could directly harm a customer, a decision or compliance, so a failure reaches the owner the same day. Each group has one accountable owner and one golden source, and each element is defined once in a glossary, a dictionary and a register. Next, how the data flows.",
      "If asked: A field is critical if it meets at least three of the eight criteria, including regulatory data, information security and privacy, or financial impact. That gives 22; two more enter by owner override: the consent timestamp (C10) and the eligibility rule version (C14). Nine are Tier 2: monitored daily, reviewed weekly. The glossary, dictionary, register and lifecycle for one element, the scoring and the full register are in the appendix. Owners are proposals. Source: report Section 05, Table 5.",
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
    num: "04",
    label: "What data do I need?",
    concept: "Data architecture · Data flow and lineage · Control points",
    title: "Two gates protect the customer: one when data arrives, one just before an offer is sent",
    notes: [
      "Time 0:35. Point at: the Daniel line under the five layers, then Gate 2.",
      "Say: Follow Daniel along the bottom. He pays an airline in yen. The codes are checked, the payment is linked to him and classed as travel, the engine weighs the card offer, and he sees it. Two gates protect him. Gate 1 checks data quality on arrival. Gate 2 rechecks eligibility and consent just before sending. Hold on to one detail: in the baseline we test, Gate 2 reads a daily copy of consent. So, is the data good enough?",
      "If asked: Five layers within capture, curate and consume; responses feed back to capture and are validated before any controlled retraining. The proposed design checks the authoritative consent record at send time. A source becomes a golden source only once its governance is validated. Lineage of the three key outputs and the detailed diagram are in the appendix. Source: report Section 06, Figure 2; Section 07 for the assumed baseline.",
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
    num: "05",
    label: "Is it good enough?",
    concept: "DQ measurement and reporting · Prioritising by consequence",
    title: "In a simulated month, consent ranks first: 7 prompts reached customers who had opted out",
    notes: [
      "Time 0:35. Point at: 99.9995%, then the first row of the table.",
      "Say: Twenty-one rules are green, six amber and six red, and the six red rules come down to five issues. The opt-out check passes 99.9995% of the time, and yet seven prompts reached five customers who had already said stop. That is a potential regulatory breach, so consent ranks first, although other rules fail far more often. We rank by consequence, not by pass rate. Even the contained issues cost us good offers. So why did it happen?",
      "If asked: The five issues are consent withdrawal, duplicate response events, unmapped merchant codes, consent copies and missing income. Consent withdrawal and duplicate events were not contained; the other three were contained by decision controls. No monetary figures are shown because financial scale can be estimated reliably only through controlled measurement. The results do not estimate MariBank’s actual defect rates. The five pitfall cards and all 33 rules are in the appendix. Source: report Section 07, Table 7; Section 08, Table 8.",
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
    num: "06",
    label: "How do I control it, and who performs the controls?",
    concept: "Data governance operating model · DCAM · Centralised vs federated",
    title: "A Head of Data reporting to the CEO leads a lean data office, centralised first and federated as maturity grows",
    notes: [
      "Time 0:30. Point at: the orange Head of Data box.",
      "Say: A Head of Data, reporting to the CEO, because the role cuts across functions. Under risk, technology or finance, data tends to be seen through one lens. A lean data office coordinates, while business and technology stay accountable for their own data. We start centralised for the pilot, and federate only once maturity is shown, assessed against DCAM. So who owns what?",
      "If asked: The Board approves material data policies; the Data Governance Committee coordinates priorities and resolves ownership disputes; the Head of Data approves standards. Federation follows demonstrated maturity, for example two quarters within threshold, assessed periodically against DCAM, the EDM Association’s capability model, without presuming a score. Federation is a preferred direction, not an obligatory end state. Source: report Section 09, Figure 10.",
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
    num: "05",
    label: "Is it good enough?",
    concept: "Root cause analysis · Five root-cause categories · Lineage",
    title: "Most root causes sit in program logic and data operations, and each stays a hypothesis until evidence confirms it",
    notes: [
      "Time 0:35. Point at: the red BREAK row, then the dark line at the bottom.",
      "Say: We do not guess a cause, we test it. For unmapped merchant codes we walk back from the symptom: the scheme’s code was valid, the card platform passed it on, but the category map was never updated. That hop is the break. And consent? Unsubscribes arrived in a nightly batch, and nothing checked consent at send time. Most causes are program logic and operations. So how do we fix them?",
      "If asked: The four kinds of evidence are source records, system logs, lineage and a reconciliation of source against target. The five categories are manual data entry, external parties, program logic or transformation, data operations and end-user computing. None of the five issues is an external-party error, and only one amber rule reflects manual entry. Missing income is a fitness-for-purpose gap. Causes stay hypotheses until owners confirm them. Root causes of all twelve red and amber rules are in the appendix. Source: report Section 08 and Appendix J.",
    ],
  },
  "new-fix": {
    num: "05",
    label: "Is it good enough?",
    concept: "Remediation · Preventive, detective and corrective controls",
    title: "Every issue gets a quick fix, a lasting fix, a named owner and a retest before it is closed",
    notes: [
      "Time 0:35. Point at: the consent row, then the three control types.",
      "Say: Every issue gets a quick fix, a lasting fix, a named owner and a retest. Take consent. The quick fix is to suppress outreach and add a send-time check. The lasting fix is one real-time consent service. The Head of Marketing owns it, and it closes only when both rules hold at 100% for fourteen days. Underneath, preventive controls stop bad data, detective controls spot it and corrective controls put it right. But who makes sure this lasts?",
      "If asked: The retest criteria are the report’s: duplicates at or below 0.1% for two weeks; at least 99.5% for three weekly runs for merchant codes; at least 99.5% for a month for income. AI helps with anomaly detection and suggested corrections, but it suggests and owners approve; it never overwrites consent, income or eligibility data. Dates and supporting roles are in the appendix. Proposed, not achieved. Source: report Section 08, Table 9 and Figure 9.",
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
      "Time 0:30. Point at: the four decisions.",
      "Say: Four phases: foundations, integrate, pilot, then scale. And we ask for four decisions. Appoint a Head of Data reporting to the CEO. Confirm one accountable owner for each of the twenty-four critical data elements. Fix consent before any prompt is sent. And approve a controlled pilot on bank data only, with a holdout group, so benefits are measured and not assumed. We scale only when the controls hold.",
      "If asked: The full success criteria are: every Tier 1 rule green and the eleven zero-tolerance rules at 100%, with no consent incident; uplift against the holdout group, judged against build, running and promotional costs; human oversight working, with no fairness finding from the second line. The red-rule fixes carry the report’s dates, from 4 December 2026 for consent to 31 March 2027 for income. The phases and decisions are our proposal, built from the report’s governance model, remediation priorities and recommendation; the report has no separate roadmap section.",
    ],
  },
  "new-conclusion": {
    num: "07",
    label: "Implementation and conclusion",
    concept: "Critical evaluation",
    title: "Good-quality data makes AI-driven hyperpersonalisation reliable, but it is necessary, not sufficient",
    notes: [
      "Time 0:30. Point at: the dark line, “The point”.",
      "Say: So does good data really enable innovation? Yes. It is what makes the S$213,000 real, for Daniel and for MariBank, and the same foundation serves later products. But it is necessary, not sufficient: the model, the customer and the execution matter too. MariBank does not need more data to personalise. It needs twenty-four critical data elements it can trust, each with a name beside it. Thank you.",
      "If asked: Why build this much for S$213,000 a year? The figure is the first return, not the only one. The same owners, definitions and controls are reused by later products and innovations, which is why the report calls data management a strategic enabler. Our assessments are illustrative and need validating on MariBank’s own data; Shopee data stays conditional. Source: report Section 10.",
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
    num: "04",
    label: "What data do I need?",
    concept: "Business glossary · Data dictionary · CDE register · Data lifecycle",
    title: "Each critical data element is defined once and controlled from creation to disposal",
    notes: [
      "Take one element: the merchant category code, the 4511 on Daniel’s airline payment. It is documented three ways. The business glossary gives its business meaning. The data dictionary gives its technical specification: where it comes from, its format, its standard and how it is mapped. The CDE register records why it is controlled: its tier, the criteria it met, and the rules and thresholds that test it. One definition, agreed once, with a named approver.",
      "Underneath is the data lifecycle, from create to dispose, with the control we propose at each stage. For example, withdrawing consent stops marketing use, but records may be kept where retention obligations remain.",
      "Next: now that the data is defined, how does it actually move from the source to Daniel’s offer?",
      "Source: report Section 05 (documentation of C18 and the lifecycle). The full register is in the appendix.",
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
  },
  "new-reqdom": {
    num: "04",
    label: "What data do I need?",
    concept: "Data requirements · Data domains",
    title: "Working backwards from business objectives, six business questions define the data needed from six data domains",
    notes: [
      "Time 0:30. Point at: the numbers that link the two tables.",
      "Say: We work backwards from the business objective. To make a customer like Daniel one good offer, the engine must answer six questions, from who the customer is to how well the offer worked. Each question needs data, and the numbers show which data domain supplies it. Five of the six domains are MariBank’s own. Shopee data is conditional and not needed to launch. Do we have this data?",
      "If asked: The link from each question to its domains is our own reading of the report’s Tables 1 and 2. The impact of poor data quality for each question and the full inventory with golden sources are in the appendix. Eligibility means meeting the criteria for an invitation to apply, not formal credit approval. Source: report Section 04.",
    ],
  },
  "new-test": {
    num: "05",
    label: "Is it good enough?",
    concept: "Data profiling · DQ rules and dimensions · Controls vs thresholds",
    title: "We test with 33 rules: a data control stops a bad record, and a DQ threshold shows when the data falls short",
    steps: 2,
    auto: { 0: 700, 1: 2400 },
    notes: [
      "Time 0:35. Point at: the two small animations.",
      "Say: We had no MariBank data, so we simulated one month and tested it with thirty-three rules across seven quality dimensions. Two ideas matter. A data control works on one record: this customer has no income on file, so the credit offer is held back for him alone. A threshold works on the whole population: when the share with income on file falls below the red line, the owner must fix it. So what did the test find?",
      "If asked: The simulated month is November 2026: 200,000 customers, 120,000 cards, 1.2 million card transactions and 1.5 million prompts. No actual MariBank data or record-level synthetic datasets were assessed. The six steps are profiling, classification, rule design, thresholds, measurement and reporting. Eleven rules are zero tolerance. The two visuals play by themselves; press R to replay. One rule through all six steps, the opt-out worked example and all 33 rules are in the appendix. Source: report Section 07, Figure 6 and Table 6.",
    ],
  },
  "new-owners-lines": {
    num: "06",
    label: "How do I control it, and who performs the controls?",
    concept: "Data ownership · Stakeholder roles · Three lines of defence",
    title: "Business owners are accountable, stewards run the controls, and three lines of defence provide oversight",
    notes: [
      "Time 0:35. Point at: the consent column of the three lines of defence.",
      "Say: Business owners are accountable, stewards run the controls, and three lines of defence oversee. Take the consent case. First line: Marketing owns consent data, and Operations and Technology run the consent record and the send-time check. Second line: the data office, Risk, Compliance and the DPO challenge. Third line: Internal Audit assures. Eight policy areas make these controls mandatory, and culture makes them last. Both are one click away. So what do we ask of you?",
      "If asked: The six principles for choosing an owner (identify the element, proximity to capture, authority to change, material transformation, resolving ambiguity through the CDO function, documenting the hand-over), the eight policy areas, the culture building blocks and the detailed RACI are in the appendix. Owners are proposals, not current appointments. Source: report Section 09, Figures 11 to 13, Tables 10 and 11.",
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
  "new-app-owners": {
    num: "",
    label: "Appendix: choosing data owners",
    title: "Each CDE has an assigned owner chosen across 6 principles, spanning data proximity to decision-making authority",
    notes: [
      "Report Section 09, Figure 11. Proposed assignments, not current appointments, consistent with the CDE register. The six principles: identify the data elements, consider proximity to data capture, assess authority to initiate changes, consider where data is materially transformed, resolve ambiguity through the CDO function, and document and hand over.",
    ],
  },
  "new-app-culture": {
    num: "",
    label: "Appendix: data culture",
    title: "A sustainable data culture starts at the top and is built into daily work, tools and recognition",
    notes: [
      "Report Section 09, Figure 13: twelve culture-building blocks in four groups, each with an owner. Incentives should not reward pass rates alone, which could discourage defect reporting. Every issue enters the DMO’s register, is assigned to its owner and prioritised by consequence; the Data Governance Committee reviews material issues monthly.",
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

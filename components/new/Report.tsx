"use client";

/**
 * Slides 7 to 15 of the report-aligned deck. The final report (5 Dec) is the source for every word, number, owner and
 * order here: Section 03 (approach), 04 (requirements, inventory, gaps, acquisition), 05 (CDEs, documentation, reference
 * data, lifecycle) and 06 (architecture, flow, lineage, technology).
 */
import type { CSSProperties, ReactNode } from "react";
import { useDeckNav } from "@/components/deck/Journey";
import { Badge, Card, Frame, Label, T, X0, CW, abs, type NewProps } from "./ui";
import { Arrow, TOP, Table, Tag, Txt } from "./ReportUI";

const sans = "font-sans";

/* ------------------------------------------------------------------ 7 · approach + Daniel */

const ICONS: Record<string, ReactNode> = {
  db: (<><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" /><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" /></>),
  check: (<><circle cx="12" cy="12" r="9" /><path d="M7.5 12.5l3 3 6-6.5" /></>),
  shield: (<><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>),
  card: (<><rect x="2.5" y="5" width="19" height="14" rx="2.5" /><path d="M2.5 10h19" /><path d="M6 15h4" /></>),
  gates: (<><path d="M4 5h16l-6 7v6l-4 2v-8z" /></>),
  tag: (<><path d="M3 12V4h8l10 10-8 8z" /><circle cx="7.5" cy="8.5" r="1.2" /></>),
  user: (<><circle cx="12" cy="8" r="4" /><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" /></>),
  doc: (<><path d="M6 3h8l4 4v14H6z" /><path d="M14 3v4h4" /><path d="M9 13h6M9 17h6" /></>),
  eye: (<><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z" /><circle cx="12" cy="12" r="3" /></>),
  up: (<><path d="M12 20V6" /><path d="M6 12l6-6 6 6" /></>),
  link: (<><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></>),
  edit: (<><path d="M4 20h4L19 9l-4-4L4 16z" /><path d="M13 7l4 4" /></>),
  book: (<><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" /><path d="M5 17a3 3 0 0 1 3-3h11" /></>),
  plus: (<><circle cx="12" cy="12" r="9" /><path d="M12 8v8M8 12h8" /></>),
  lock: (<><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>),
  clock: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  bin: (<><path d="M4 7h16" /><path d="M9 7V4h6v3" /><path d="M6 7l1 13h10l1-13" /></>),
};
function Icon({ kind, size = 44, dark = false }: { kind: string; size?: number; dark?: boolean }) {
  return (
    <span style={{ width: size, height: size, borderRadius: "50%", background: dark ? "rgba(255,255,255,0.18)" : T.peach, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24" fill="none" stroke={dark ? T.white : T.deep} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {ICONS[kind]}
      </svg>
    </span>
  );
}

export function Approach(p: NewProps) {
  const { goId } = useDeckNav();
  const lw = 770;
  const cw = (lw - 14) / 2;
  const hy = TOP; // the hinge: why the money depends on the data, and what we recommend
  const hh = 56;
  const y1 = hy + hh + 8;
  const ch = 222;
  const y2 = y1 + ch + 10;
  const qh = 180;
  /** A concept in the data journey; `backup` marks one whose slide sits in the appendix (Back then returns here). */
  const item = (label: string, to?: string, backup = false) => {
    const inner = (
      <>
        <span style={{ width: 7, height: 7, borderRadius: "50%", background: T.orange, flexShrink: 0 }} />
        {label}
      </>
    );
    const st = { display: "flex", alignItems: "center", gap: 10, fontSize: 15, lineHeight: "20px", fontWeight: 600, color: T.ink } as const;
    return to ? (
      <button key={label} type="button" onClick={() => goId(to, backup)} className={sans} style={{ all: "unset", cursor: "pointer", ...st }}>{inner}</button>
    ) : (
      <div key={label} className={sans} style={st}>{inner}</div>
    );
  };
  /** The question, then our answer to it in one line. */
  const head = (icon: string, n: number, title: string, answer: string) => (
    <>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span className="font-serif" style={{ width: 22, fontSize: 32, lineHeight: 1, color: T.orange, textAlign: "left", flexShrink: 0 }}>{n}</span>
        <Icon kind={icon} size={38} />
        <div className="font-serif" style={{ fontSize: 22, lineHeight: 1.1 }}>{title}</div>
      </div>
      <div className={sans} style={{ fontSize: 14, lineHeight: 1.28, fontWeight: 700, color: T.deep, marginTop: 8 }}>{answer}</div>
    </>
  );
  return (
    <Frame p={p}>
      {/* the hinge from the valuation to the method, with the recommendation stated first */}
      <div style={{ ...abs(X0, hy, CW, hh), background: T.ink, color: T.white, borderRadius: 12, padding: "0 22px", boxSizing: "border-box", display: "flex", alignItems: "center", gap: 18 }}>
        <span className="font-serif" style={{ fontSize: 34, lineHeight: 1, color: T.orange, whiteSpace: "nowrap" }}>S$213k</span>
        <span className="font-serif" style={{ fontSize: 16, lineHeight: 1.25, fontStyle: "italic", width: 300, flexShrink: 0 }}>
          a year is earned only if every offer rests on data the bank can trust.
        </span>
        <span className={sans} style={{ fontSize: 14.5, lineHeight: 1.32, borderLeft: "1px solid rgba(255,255,255,0.3)", paddingLeft: 18 }}>
          <b style={{ color: T.orange }}>Our recommendation:</b> fix the data foundations first, pilot with a holdout group, and scale only when the controls hold.
        </span>
      </div>
      <Card tone="cream" style={{ ...abs(X0, y1, cw, ch), padding: "14px 18px 0" }}>
        {head("db", 1, "What data do I need?", "24 critical data elements, each with one owner and one golden source.")}
        <div style={{ height: 8, borderTop: `1px solid ${T.line}`, marginTop: 8 }} />
        {item("Data requirements", "new-reqdom")}
        {item("Gap assessment", "new-gaps")}
        {item("Critical data elements", "new-cde")}
        {item("Documentation and lifecycle", "new-app-docs", true)}
        {item("Architecture and lineage", "new-arch")}
      </Card>
      <Card tone="cream" style={{ ...abs(X0 + cw + 14, y1, cw, ch), padding: "14px 18px 0" }}>
        {head("check", 2, "Is it good enough?", "33 rules test it. Judge each failure by its consequence, not its pass rate.")}
        <div style={{ height: 8, borderTop: `1px solid ${T.line}`, marginTop: 8 }} />
        {item("Data profiling", "new-test")}
        {item("DQ rules and thresholds", "new-test")}
        {item("Measurement and reporting", "new-results")}
        {item("Root cause analysis", "new-rootcause")}
        {item("Remediation and prevention", "new-fix")}
      </Card>
      {/* question 3 is the foundation under both: governed throughout */}
      <div style={{ ...abs(X0, y2, lw, qh), border: `1.5px dashed ${T.orange}`, borderRadius: 12, background: T.cream, padding: "14px 18px 0", boxSizing: "border-box" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span className="font-serif" style={{ width: 22, fontSize: 32, lineHeight: 1, color: T.orange, flexShrink: 0 }}>3</span>
          <Icon kind="shield" size={38} />
          <div className="font-serif" style={{ fontSize: 22, lineHeight: 1.1 }}>How do I control it, and who performs the controls?</div>
        </div>
        <div className={sans} style={{ position: "absolute", left: 18, top: -9, background: T.white, padding: "0 8px", fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.deep }}>Governed throughout</div>
        <div className={sans} style={{ fontSize: 14, lineHeight: 1.28, fontWeight: 700, color: T.deep, marginTop: 8 }}>Business owners are accountable; a lean data office and three lines of defence oversee.</div>
        <div style={{ display: "flex", gap: 24, marginTop: 8, borderTop: `1px solid ${T.line}`, paddingTop: 7 }}>
          <div style={{ flex: 1 }}>
            <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.deep, marginBottom: 2 }}>How do I control it?</div>
            {item("DCAM", "new-gov-lead")}
            {item("Data policies", "new-app-policies", true)}
            {item("Data culture", "new-app-culture", true)}
          </div>
          <div style={{ flex: 1 }}>
            <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.deep, marginBottom: 2 }}>Who performs the controls?</div>
            {item("Data Management Office", "new-gov-lead")}
            {item("Data owners and stakeholders", "new-owners-lines")}
            {item("Three lines of defence", "new-owners-lines")}
          </div>
        </div>
      </div>
      {/* Daniel */}
      <div style={{ ...abs(X0 + lw + 22, y1, CW - lw - 22, ch + 10 + qh), background: T.orange, color: T.white, borderRadius: 14, padding: "16px 20px", boxSizing: "border-box" }}>
        <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase" }}>Our running example</div>
        <div className="font-serif" style={{ fontSize: 38, lineHeight: 1.05, marginTop: 4 }}>
          Meet <span style={{ fontStyle: "italic" }}>Daniel</span>
        </div>
        <div className={sans} style={{ fontSize: 14, lineHeight: 1.36, marginTop: 8 }}>
          A Mari Savings customer with no Mari Credit Card. His debit card spend in JPY at an airline (MCC 4511) suggests the card, which has charged no FX fees since 1 January 2026, may suit him.
        </div>
        {[
          ["card", "His payment", "Mari Debit Card, JPY, MCC 4511"],
          ["gates", "His data", "Checked at two gates"],
          ["tag", "His offer", "Mari Credit Card, no FX fee"],
        ].map(([ic, a, b], i) => (
          <div key={a}>
            <div className={sans} style={{ marginTop: i ? 0 : 12, background: i === 2 ? T.ink : T.white, color: i === 2 ? T.white : T.ink, borderRadius: 10, padding: "6px 12px", display: "flex", alignItems: "center", gap: 12 }}>
              <Icon kind={ic} size={34} dark={i === 2} />
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: i === 2 ? T.orange : T.deep }}>{a}</div>
                <div style={{ fontSize: 14, fontWeight: 600, marginTop: 1 }}>{b}</div>
              </div>
            </div>
            {i < 2 && <div className="font-serif" style={{ textAlign: "center", fontSize: 16, lineHeight: "16px" }}>↓</div>}
          </div>
        ))}
        <div className={sans} style={{ fontSize: 13.5, lineHeight: 1.35, marginTop: 10, fontWeight: 600 }}>He returns when we follow one payment through the two gates, and again at the close.</div>
      </div>
      {/* said once, here: what is proposed and what is simulated */}
      <Txt x={X0} y={y2 + qh + 7} w={CW} size={12} color={T.muted} italic>
        From here on, every owner, control and governance arrangement is our proposal, and availability and data quality figures are illustrative, from a simulated month, not MariBank data.
      </Txt>
    </Frame>
  );
}

/* ------------------------------------------------------------------ 8 · requirements (Table 1) */

const REQ = [
  ["Who is the customer?", "Customer ID, NRIC/FIN token, linked accounts", "**Incorrect customer identification** or **duplicate customer profiles**"],
  ["Can we contact the customer?", "Marketing consent by channel and purpose", "**Unauthorised marketing**, **regulatory risks** and customer complaints"],
  ["Is the customer eligible?", "Date of birth, income, products held, credit standing", "**Inappropriate product recommendations** and potential **credit or compliance risks**"],
  ["What are the customer’s needs?", "Transaction amount, currency, MCC, savings balance, in-app views", "**Irrelevant recommendations** and wasted marketing expenditure"],
  ["Which offer is appropriate, and on what terms?", "Eligibility flag, offer and campaign ID", "Incorrect offers, rates or terms, resulting in **reputational risk**"],
  ["How effective was the recommendation?", "Campaign ID, treatment/holdout assignment, response outcome and timestamps", "**Inaccurate campaign ROI** and unreliable feedback for model improvement"],
];
/** **word** marks the key words in a cell. */
const hl = (t: string) => <span>{t.split("**").map((part, i) => (i % 2 ? <b key={i} style={{ color: T.white, fontWeight: 700, background: T.ink, padding: "1px 6px", borderRadius: 4, boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>{part}</b> : part))}</span>;

export function Requirements(p: NewProps) {
  const gapW = 56;
  const bw = (CW - 2 * gapW) / 3;
  const chain = [
    ["Business objectives", "KPIs such as card expenditure, product uptake and campaign ROI, and the regulatory obligations that apply."],
    ["Customer use case", "Daniel holds no Mari Credit Card, but his debit card spend in JPY on airlines and hotels suggests it may suit him."],
    ["Data strategy required to power this", "Spending behaviour, product holdings, eligibility, marketing consent and app usage, plus data to measure the offer’s effect."],
  ];
  return (
    <Frame p={p}>
      {chain.map(([h, t], i) => (
        <div key={h}>
          <div style={{ ...abs(X0 + i * (bw + gapW), TOP + 8, bw, 142), borderRadius: 12, padding: "14px 20px", boxSizing: "border-box", background: i === 2 ? T.ink : T.cream, color: i === 2 ? T.white : T.ink, borderTop: `4px solid ${T.orange}` }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
              <span className="font-serif" style={{ fontSize: 26, lineHeight: 1, color: T.orange }}>{i + 1}</span>
              <span className="font-serif" style={{ fontSize: 19, lineHeight: 1.1 }}>{h}</span>
            </div>
            <div className={sans} style={{ fontSize: 14, lineHeight: 1.38, marginTop: 8 }}>{t}</div>
          </div>
          {i < 2 && <span className="font-serif" style={{ position: "absolute", left: X0 + i * (bw + gapW) + bw + 10, top: TOP + 66, fontSize: 34, lineHeight: 1, color: T.orange }}>→</span>}
        </div>
      ))}
      <Table
        x={X0}
        y={TOP + 174}
        w={CW}
        cols={[{ h: "Illustrative business question", w: 2.3 }, { h: "Required data elements", w: 3 }, { h: "Potential impact of poor data quality", w: 3.4 }]}
        rows={REQ.map(([q, d, i]) => [<span key="q" className="font-serif" style={{ fontSize: 16, fontWeight: 400, lineHeight: 1.2 }}>{q}</span>, d, hl(i)])}
        fs={13.5}
        rowBg={(i) => (i % 2 ? T.white : "#FFFAF6")}
        pad="4px 12px"
        boldFirst={false}
      />
      <Txt x={X0} y={TOP + 174 + 28 + 6 * 42 + 14} w={CW} size={12} color={T.muted} italic style={{ textAlign: "right" }}>
        Eligibility means meeting the criteria for an invitation to apply, not formal credit approval.
      </Txt>
    </Frame>
  );
}

/* ------------------------------------------------------------------ 9 · inventory (Table 2) */

const INV: { name: string; kind: string; ex: string; src: string; use: string; fresh: string; cond?: boolean }[] = [
  { name: "Customer profile and products", kind: "Internal data domain", ex: "Customer ID, NRIC/FIN, date of birth, income, KYC status, products held", src: "CIF, core banking systems and verified MyInfo data", use: "Identity, eligibility, segments", fresh: "Daily" },
  { name: "Card transactions and account data", kind: "Internal data domain", ex: "Amount, currency, MCC, merchant country, credit limit, days past due", src: "Card platform (Credit and Debit Card)", use: "Travel, dining and home spend; FX use", fresh: "Near real time" },
  { name: "Savings balances", kind: "Internal data domain", ex: "End-of-day balance, salary and PayNow inflows, Fixed Deposit maturity", src: "Core banking deposit ledger", use: "Idle-cash and payday triggers", fresh: "End of day" },
  { name: "In-app behaviour", kind: "Internal data domain", ex: "Product page views, click-throughs, notification opens", src: "App event stream", use: "Intent signals, timing of prompts", fresh: "Real time" },
  { name: "Responses and consent", kind: "Internal data domain", ex: "Offer ID, campaign ID, treatment/holdout assignment, click, application, dismissal; consent by channel and purpose", src: "Consent and campaign platforms", use: "Suppression, caps, ROI, feedback loop", fresh: "Real time" },
  { name: "Shopee data", kind: "Conditional external data domain", ex: "Account-link flag, Instant Checkout use, purchase category", src: "Shopee, via a governed API", use: "Richer intent for card and loan offers", fresh: "Daily", cond: true },
  { name: "Reference and external data", kind: "Supporting data", ex: "MCC list (ISO 18245), currency (ISO 4217), product catalogue, bureau report", src: "Reference data service; Credit Bureau Singapore", use: "Standard codes; credit checks", fresh: "On release; as required for Credit Bureau data" },
];

/** Colour code: internal domains orange, the conditional external domain amber, supporting data grey. */
const KIND_TONE = (r: { kind: string; cond?: boolean }) => (r.cond ? "amber" : r.kind === "Supporting data" ? "sand" : "peach") as "amber" | "sand" | "peach";
const KIND_EDGE = (r: { kind: string; cond?: boolean }) => (r.cond ? T.amber.edge : r.kind === "Supporting data" ? "#9A8F86" : T.orange);

export function Inventory(p: NewProps) {
  return (
    <Frame p={p}>
      <div style={{ ...abs(X0, TOP + 8, CW), display: "flex", gap: 10, alignItems: "center" }}>
        {([["Internal data domain", "peach"], ["Conditional external data domain", "amber"], ["Supporting data", "sand"]] as const).map(([k, t]) => (
          <Tag key={k} tone={t} style={{ fontSize: 13, lineHeight: "22px", padding: "0 12px" }}>{k}</Tag>
        ))}
      </div>
      <Table
        x={X0}
        y={TOP + 40}
        w={CW}
        cols={[{ h: "Data domain", w: 2.4 }, { h: "Example elements", w: 3.6 }, { h: "Proposed golden source", w: 2.5 }, { h: "Used for", w: 2.2 }, { h: "Freshness", w: 1.6 }]}
        rows={INV.map((r) => [
          <span key="a">
            <span className="font-serif" style={{ fontSize: 16, lineHeight: 1.15, display: "block" }}>{r.name}{r.cond ? "*" : ""}</span>

          </span>,
          r.ex,
          <span key="s" style={{ fontWeight: 600 }}>{r.src}</span>,
          r.use,
          <span key="f" style={{ fontSize: r.fresh.length > 16 ? 13 : 15, fontWeight: r.fresh.length > 16 ? 600 : 700, lineHeight: 1.25, color: r.fresh === "Real time" || r.fresh === "Near real time" ? T.deep : T.ink }}>{r.fresh}</span>,
        ])}
        fs={13.5}
        headH={32}
        rowBg={(i) => (INV[i].cond ? "#FFFBEF" : i % 2 ? T.white : "#FFFAF6")}
        rowStyle={(i) => ({ borderLeft: `5px solid ${KIND_EDGE(INV[i])}`, ...(INV[i].cond ? { fontStyle: "italic" } : {}) })}
        pad="5px 12px"
        boldFirst={false}
      />
      <Txt x={X0} y={TOP + 40 + 32 + 7 * 54 + 22} w={CW} size={12} color={T.muted} italic style={{ textAlign: "right" }}>
        Golden sources are proposed systems, not the actual system names used in MariBank. The existing Shopee payment link does not authorise the use of Shopee behavioural data.
      </Txt>
      <Txt x={X0} y={TOP + 40 + 32 + 7 * 54 + 42} w={CW} size={12} color={T.muted} italic style={{ textAlign: "right" }}>
        * Used conditionally, subject to consent and data-sharing arrangements.
      </Txt>
    </Frame>
  );
}

/* ------------------------------------------------------------------ 10 · gaps (Table 3) and acquisition (Table 4) */

type Av = "Available" | "Partially available" | "Capability gap" | "Conditional";
/** The report's Table 3, row by row: the short line is for the slide, the full wording is for the appendix table. */
const GAP_ITEMS: { item: string; av: Av; short: string; gapShort: string; gap: string; fix: string }[] = [
  { item: "Customer, transaction and behavioural data", av: "Available", short: "integrated Customer 360 and feature store", gapShort: "Fragmentation across product systems", gap: "Potential fragmentation across product systems", fix: "Integrated Customer 360 and feature store" },
  { item: "Marketing consent", av: "Partially available", short: "real-time consent service and send-time check", gapShort: "Fragmented consent records and delays in synchronisation", gap: "Fragmented consent records and potential delays in synchronisation", fix: "Real-time consent service and send-time validation" },
  { item: "Income and credit standing", av: "Partially available", short: "income verified where needed", gapShort: "Income data may not be available for all customers", gap: "Income data may not be available for all customers", fix: "Income verification where required and timely updates to credit standing" },
  { item: "Reference data", av: "Partially available", short: "register, owners and change control", gapShort: "Gaps in ownership and change controls", gap: "Potential gaps in ownership and change controls", fix: "Critical reference data register, assigned owners and quality controls" },
  { item: "Eligibility and decision management", av: "Capability gap", short: "version-controlled rules and decision lineage", gapShort: "Limited ability to trace and reproduce historical decisions", gap: "Limited ability to trace and reproduce historical decisions, subject to validation", fix: "Version-controlled eligibility rules and decision lineage" },
  { item: "Campaign measurement and DQ management", av: "Capability gap", short: "dispatch logs, holdout groups, data catalogue, DQ dashboard", gapShort: "Integrated campaign tracking and DQ monitoring not confirmed", gap: "Integrated campaign tracking and DQ monitoring capabilities require validation", fix: "Dispatch logs, randomised holdout groups, data catalogue and DQ dashboard" },
  { item: "Shopee behavioural data", av: "Conditional", short: "governed data sharing and validation", gapShort: "Access depends on permitted usage and sharing arrangements", gap: "Data access subject to permitted usage and sharing arrangements", fix: "Governed data sharing and quality validation" },
];
const AV_BG = {
  green: { bg: T.green.bg, fg: T.green.text, bar: T.green.edge },
  amber: { bg: T.amber.bg, fg: T.amber.text, bar: T.amber.edge },
  red: { bg: T.red.bg, fg: T.red.text, bar: T.red.edge },
  sand: { bg: T.sand, fg: T.ink, bar: T.muted },
};
const avKey = (a: Av) => (a === "Available" ? "green" : a === "Partially available" ? "amber" : a === "Conditional" ? "sand" : "red") as "green" | "amber" | "red" | "sand";
const AV_COLS: Av[] = ["Available", "Partially available", "Capability gap", "Conditional"];

const SOURCES: [string, string, string, string][] = [
  ["Collected by MariBank", "Data owner, at source", "Entry validation, mandatory fields, maker-checker where needed", "/slides/maribank-logo.png"],
  ["Received from external sources (MyInfo, card schemes)", "Provider, once escalated", "Validated on receipt; scheme releases monitored", "/logos/myinfo.png"],
  ["Purchased data (Credit Bureau Singapore)", "Bureau, to contracted levels", "Quality requirements in the contract; Head of Credit Risk accountable", "/logos/cbs.png"],
  ["Intra-group sharing (conditional: Shopee)", "Shopee, under the agreement", "Consent, sharing agreement and impact assessment; DPO confirms scope", "/slides/shopee-logo.png"],
];

/** One gap card: the item and its key gap (the proposed enhancements are in the appendix table). */
function GapCard({ g }: { g: (typeof GAP_ITEMS)[number] }) {
  const c = AV_BG[avKey(g.av)];
  return (
    <div className="font-sans" style={{ boxSizing: "border-box", background: T.white, border: `1px solid ${T.line}`, borderLeft: `5px solid ${c.bar}`, borderRadius: 10, padding: "9px 12px", color: T.ink }}>
      <div style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.22 }}>{g.item}</div>
      <div style={{ fontSize: 13.5, lineHeight: 1.28, marginTop: 3 }}>{g.gapShort}</div>
    </div>
  );
}

export function Gaps(p: NewProps) {
  const gw = 14;
  const cw = (CW - 3 * gw) / 4;
  const y0 = TOP + 6;
  const colH = 320;
  const y2 = y0 + colH + 12;
  return (
    <Frame p={p}>
      {AV_COLS.map((av, i) => {
        const c = AV_BG[avKey(av)];
        return (
          <div key={av} style={{ ...abs(X0 + i * (cw + gw), y0, cw, colH), background: T.cream, borderRadius: 12, overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <div className="font-sans" style={{ background: c.bg, color: c.fg, borderBottom: `3px solid ${c.bar}`, padding: "0 16px", height: 38, flexShrink: 0, display: "flex", alignItems: "center", fontSize: 15, fontWeight: 700 }}>{av}</div>
            <div style={{ padding: 10, display: "flex", flexDirection: "column", gap: 8 }}>
              {GAP_ITEMS.filter((g) => g.av === av).map((g) => <GapCard key={g.item} g={g} />)}
            </div>
          </div>
        );
      })}
      <Label style={{ position: "absolute", left: X0, top: y2 }}>Who fixes the defects at each source</Label>
      <Txt x={X0 + 420} y={y2 - 1} w={CW - 420} size={13} color={T.muted} style={{ textAlign: "right" }}>MariBank stays accountable for fitness for use, whoever supplies the data.</Txt>
      {SOURCES.map(([src, who, how, logo], i) => (
        <Card key={src} tone="white" style={{ ...abs(X0 + i * (cw + gw), y2 + 26, cw, 100), padding: "7px 14px 8px", borderTop: `4px solid ${i === 3 ? T.muted : T.orange}`, ...(i === 3 ? { background: T.sand, border: `1px solid ${T.sand}`, borderTopWidth: 4 } : {}), display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, minHeight: 30 }}>
            <div className={sans} style={{ fontSize: 12, fontWeight: 700, color: T.muted, lineHeight: 1.2, maxWidth: 182 }}>{src}</div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} alt="" style={{ height: 26, width: 64, objectFit: "contain", objectPosition: "right center", flexShrink: 0 }} />
          </div>
          <div className="font-serif" style={{ fontSize: 17, lineHeight: 1.1, marginTop: 2, color: T.deep }}>{who}</div>
          <div className={sans} style={{ fontSize: 12.5, lineHeight: 1.25, marginTop: 3 }}>{how}</div>
        </Card>
      ))}
    </Frame>
  );
}

/** Appendix: the full gap assessment, all four columns of the report's Table 3. */
export function GapsDetail(p: NewProps) {
  return (
    <Frame p={p}>
      <Table
        x={X0}
        y={TOP + 6}
        w={CW}
        cols={[{ h: "Data or capability", w: 2.3 }, { h: "Assumed availability", w: 2 }, { h: "Key gap", w: 3.2 }, { h: "Proposed enhancement", w: 3.2 }]}
        rows={GAP_ITEMS.map((g) => [
          <span key="i" className="font-serif" style={{ fontSize: 16, fontWeight: 400, lineHeight: 1.15 }}>{g.item}</span>,
          <div key="t" style={{ margin: "-4px -6px", padding: "0 10px", flex: 1, display: "flex", alignItems: "center", gap: 8, borderRadius: 8, background: AV_BG[avKey(g.av)].bg, color: AV_BG[avKey(g.av)].fg, fontWeight: 700, fontSize: 14 }}><span style={{ width: 8, height: 8, borderRadius: "50%", background: AV_BG[avKey(g.av)].bar, flexShrink: 0 }} />{g.av}</div>,
          g.gap,
          g.fix,
        ])}
        fs={14}
        headH={30}
        pad="9px 14px"
        boldFirst={false}
        rowBg={(i) => (i % 2 ? T.white : "#FFFAF6")}
      />
      <Txt x={X0} y={TOP + 6 + 30 + 7 * 58 + 16} w={CW} size={12} color={T.muted} italic style={{ textAlign: "right" }}>Assessment is illustrative, subject to validation with MariBank.</Txt>
    </Frame>
  );
}

/* ------------------------------------------------------------------ 11 · CDEs */

const OWNERS5 = [
  ["Customer identity (C01–C03)", "Consumer Banking (C01); Operations/KYC (C02–C03)", "CIF, incorporating verified MyInfo data"],
  ["Income (C04–C05)", "Head of Credit Risk", "Credit application system"],
  ["Credit standing (C06)", "Head of Credit Risk", "Card and loan platforms"],
  ["Marketing consent (C07–C10)", "Head of Marketing, with DPO oversight", "Consent platform"],
  ["Product holdings (C11–C12)", "Head of Consumer Banking", "CIF product records"],
  ["Offer eligibility (C13–C14)", "NBA product owner", "Rules engine"],
  ["Prompt dispatch (C23)", "Head of Marketing", "Messaging gateway log"],
  ["Card transactions (C15–C18)", "Head of Cards", "Card platform"],
  ["Savings balances (C19)", "Head of Deposits", "Core banking ledger"],
  ["Offer responses (C20–C22, C24)", "Head of Marketing", "App events and campaign platform"],
];
const CRIT = ["Regulatory data", "Information security / privacy", "Reporting level", "Reputational impact", "Financial impact", "Enterprise performance", "Operational risk", "Risk management"];

export function Cdes(p: NewProps) {
  const gapW = 40;
  const fw = (CW - 4 * gapW) / 5;
  const funnel = [
    ["~40", "data fields inventoried"],
    ["8", "selection criteria"],
    ["22 + 2", "standard picks plus overrides"],
    ["24", "CDEs in ten groups"],
    ["15 · 9", "Tier 1 · Tier 2"],
  ];
  const y1 = TOP + 82;
  const lw = 352;
  const rx = X0 + lw + 18;
  const rw = CW - lw - 18;
  return (
    <Frame p={p}>
      {funnel.map(([big, t], i) => (
        <div key={big}>
          <div style={{ ...abs(X0 + i * (fw + gapW), TOP, fw, 66), borderRadius: 12, boxSizing: "border-box", padding: "6px 12px", textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "center", background: i === 4 ? T.ink : i === 3 ? T.peach : T.cream, color: i === 4 ? T.white : T.ink, borderTop: `4px solid ${T.orange}` }}>
            <div className="font-serif" style={{ fontSize: 28, lineHeight: 1, color: i === 4 ? T.white : T.deep }}>{big}</div>
            <div className={sans} style={{ fontSize: 13, lineHeight: 1.2, marginTop: 4 }}>{t}</div>
          </div>
          {i < 4 && <span className="font-serif" style={{ position: "absolute", left: X0 + i * (fw + gapW) + fw + 8, top: TOP + 20, fontSize: 28, lineHeight: 1, color: T.orange }}>→</span>}
        </div>
      ))}
      {/* how a field becomes a CDE */}
      <Card tone="white" style={{ ...abs(X0, y1, lw, 372), padding: "12px 16px" }}>
        <Label>The eight criteria</Label>
        <div style={{ marginTop: 6 }}>
          {CRIT.map((c, i) => (
            <div key={c} className={sans} style={{ display: "flex", alignItems: "center", gap: 10, height: 26, borderTop: i ? `1px solid ${T.line}` : undefined, fontSize: 14, fontWeight: 600 }}>
              <span className="font-serif" style={{ fontSize: 17, color: T.orange, width: 18 }}>{i + 1}</span>
              {c}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 10, display: "flex", gap: 10, alignItems: "center", background: T.cream, borderRadius: 8, padding: "7px 10px" }}>
          <span className="font-serif" style={{ fontSize: 22, color: T.deep, whiteSpace: "nowrap", width: 76 }}>≥ 3 of 8</span>
          <span className={sans} style={{ fontSize: 12.5, lineHeight: 1.25 }}><b>Standard selection:</b> 22 CDEs, including regulatory, security/privacy or financial impact</span>
        </div>
        <div style={{ marginTop: 6, display: "flex", gap: 10, alignItems: "center", background: T.peach, borderRadius: 8, padding: "7px 10px" }}>
          <span className="font-serif" style={{ fontSize: 17, color: T.deep, whiteSpace: "nowrap", width: 76, lineHeight: 1.05 }}>C10 + C14</span>
          <span className={sans} style={{ fontSize: 12.5, lineHeight: 1.25 }}><b>Owner override:</b> adds 2 CDEs, approved by the DMO</span>
        </div>
      </Card>
      {/* owners and golden sources (Table 5) */}
      <Table
        x={rx}
        y={y1}
        w={rw}
        cols={[{ h: "CDE group", w: 2.3 }, { h: "Accountable owner", w: 2.7 }, { h: "Golden source", w: 2.2 }]}
        rows={OWNERS5}
        fs={13}
        headH={28}
        pad="5px 10px"
        boldFirst
        rowStyle={(i) => ({ borderLeft: `5px solid ${i < 7 ? T.orange : "#9A8F86"}` })}
        rowBg={(i) => (i % 2 ? T.white : "#FFFAF6")}
      />
      <Txt x={rx} y={y1 + 338} w={rw} size={12} color={T.muted} italic style={{ textAlign: "right" }}>
        Orange bar: Tier 1 (failures go to the owner the same day). Grey bar: Tier 2 (monitored daily, reviewed weekly).
      </Txt>
    </Frame>
  );
}

/* ------------------------------------------------------------------ 12 · documentation + lifecycle */

/** The MCC (C18) documented three ways, as fields; wording follows the report's Section 05. */
const DICT: [string, ReactNode][] = [
  ["Source", "Card platform (card scheme)"],
  ["Standard", "ISO 18245"],
  ["Format", "four digits"],
  ["Available", "Near real time"],
  ["Mapping", "Reference table RD01"],
];
const LIFE: [string, string, string, string][] = [
  ["plus", "Create", "Capture at source", "Verified MyInfo at onboarding; consent through the customer channel."],
  ["lock", "Store", "Protect the record", "Source records preserved, sensitive identifiers tokenised, storage and access controlled."],
  ["gates", "Use", "Keep it traceable", "Decision inputs and rule versions recorded with each recommendation."],
  ["link", "Share", "Authorised teams only", "Shopee data sharing stays conditional on approved arrangements."],
  ["clock", "Retain", "Keep what is required", "Decision and consent records, for business, regulatory and audit purposes."],
  ["bin", "Dispose", "Dispose securely", "When obligations end. Consent withdrawal stops marketing use; records may be kept where retention obligations remain."],
];

export function Documentation(p: NewProps) {
  const tw = 232; // the data element
  const ag = 46; // arrow gap
  const cg = 12;
  const cx = X0 + tw + ag;
  const cw = (CW - tw - ag - 2 * cg) / 3;
  const y1 = TOP + 26;
  const ch = 222;
  const ly = y1 + ch + 16; // lifecycle label
  const lw = (CW - 5 * 6) / 6;
  const head = (icon: string, title: string, kicker: string) => (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <Icon kind={icon} size={36} />
      <div>
        <div className="font-serif" style={{ fontSize: 19, lineHeight: 1.1 }}>{title}</div>
        <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.muted, marginTop: 2 }}>{kicker}</div>
      </div>
    </div>
  );
  const foot = (t: string) => <div className={sans} style={{ marginTop: "auto", borderTop: `1px solid ${T.line}`, paddingTop: 6, fontSize: 12, fontStyle: "italic", color: T.muted }}>{t}</div>;
  const row = (k: string, v: ReactNode) => (
    <div key={k} className={sans} style={{ display: "flex", alignItems: "center", gap: 8, minHeight: 22, borderTop: `1px solid ${T.line}` }}>
      <span style={{ width: 70, flexShrink: 0, fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: T.deep }}>{k}</span>
      <span style={{ fontSize: 12.5, lineHeight: 1.25, fontWeight: 600 }}>{v}</span>
    </div>
  );
  const digits = (size: number, dark = false) => (
    <span style={{ display: "inline-flex", gap: size > 20 ? 6 : 3 }}>
      {"4511".split("").map((d, i) => (
        <span key={i} className="font-serif" style={{ width: size, height: size * 1.2, borderRadius: size > 20 ? 6 : 3, background: dark ? T.white : T.peach, color: dark ? T.ink : T.deep, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: size * 0.78, lineHeight: 1 }}>{d}</span>
      ))}
    </span>
  );
  const cardStyle = (i: number): CSSProperties => ({ ...abs(cx + i * (cw + cg), y1, cw, ch), padding: "12px 16px 9px", display: "flex", flexDirection: "column", borderTop: `4px solid ${T.orange}` });
  return (
    <Frame p={p}>
      <Label style={{ position: "absolute", left: X0, top: TOP + 4 }}>One data element</Label>
      <Label style={{ position: "absolute", left: cx, top: TOP + 4 }}>Three artefacts · <span style={{ color: T.ink }}>one agreed definition</span></Label>

      {/* the data element: the code on Daniel's payment */}
      <div style={{ ...abs(X0, y1, tw, ch), background: T.ink, color: T.white, borderRadius: 12, padding: "14px 18px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
        <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.orange }}>Daniel’s payment</div>
        <div className={sans} style={{ fontSize: 13, marginTop: 3, opacity: 0.9 }}>Airline · Mari Debit Card · JPY</div>
        <div style={{ marginTop: 16 }}>{digits(38, true)}</div>
        <div className="font-serif" style={{ fontSize: 17, lineHeight: 1.15, marginTop: 14, whiteSpace: "nowrap" }}>Merchant Category Code</div>
        <div className={sans} style={{ fontSize: 12.5, lineHeight: 1.3, marginTop: 4, opacity: 0.9 }}>CDE C18: sorts spending into travel, dining and household.</div>
      </div>
      <span className="font-serif" style={{ position: "absolute", left: X0 + tw, width: ag, top: y1 + ch / 2 - 22, fontSize: 40, lineHeight: "44px", textAlign: "center", color: T.orange, fontWeight: 700 }}>→</span>

      {/* 1 · business glossary: what it means */}
      <Card tone="white" style={cardStyle(0)}>
        {head("book", "Business glossary", "Business meaning")}
        <div style={{ display: "flex", alignItems: "flex-start", gap: 6, marginTop: 14 }}>
          {(
            [
              ["4511", "code", T.peach, T.deep],
              ["Airlines", "activity", T.cream, T.ink],
              ["Travel", "category", T.ink, T.white],
            ] as [string, string, string, string][]
          ).map(([v, cap, bgc, fg], i) => (
            <div key={v} style={{ display: "contents" }}>
              {i > 0 && <span className="font-serif" style={{ color: T.orange, fontSize: 18, lineHeight: "34px" }}>→</span>}
              <div style={{ flex: 1, textAlign: "center" }}>
                <div className="font-serif" style={{ background: bgc, color: fg, borderRadius: 8, fontSize: 16, lineHeight: "34px" }}>{v}</div>
                <div className={sans} style={{ fontSize: 12, lineHeight: 1.2, color: T.muted, marginTop: 4 }}>{cap}</div>
              </div>
            </div>
          ))}
        </div>
        <div className={sans} style={{ fontSize: 12.5, lineHeight: 1.3, marginTop: 10 }}>The card-scheme code for a merchant’s business activity, used to classify customer expenditure.</div>
        {foot("Proposed approval: Head of Cards")}
      </Card>

      {/* 2 · data dictionary: how it is specified */}
      <Card tone="white" style={cardStyle(1)}>
        {head("db", "Data dictionary", "Technical specification")}
        <div style={{ marginTop: 10, borderBottom: `1px solid ${T.line}` }}>
          {DICT.map(([k, v]) => row(k, k === "Format" ? <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>{digits(15)} {v}</span> : v))}
        </div>
        {foot("Proposed maintenance: data steward and reference data team")}
      </Card>

      {/* 3 · CDE register: why it is controlled */}
      <Card tone="white" style={cardStyle(2)}>
        {head("shield", "CDE register", "Rationale for control")}
        <div style={{ marginTop: 10, borderBottom: `1px solid ${T.line}` }}>
          {row("CDE", <span><span className="font-serif" style={{ fontSize: 16, color: T.deep, fontWeight: 400 }}>C18</span> · Tier 2</span>)}
          {row("Criteria", <span style={{ display: "inline-flex", gap: 3 }}>{[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <span key={n} style={{ opacity: n >= 4 ? 1 : 0.35, display: "inline-flex" }}><Badge n={n} size={18} fill={n >= 4} /></span>)}</span>)}
          {row("DQ rules", "R18 conformity · R19 mapping coverage")}
          {row("On file", "Thresholds, ownership, lineage")}
        </div>
        {foot("Proposed approval: Head of Cards")}
      </Card>

      {/* lifecycle */}
      <Label style={{ position: "absolute", left: X0, top: ly }}>Proposed lifecycle controls</Label>
      {LIFE.map(([ic, h, k, t], i) => (
        <div key={h} style={abs(X0 + i * (lw + 6), ly + 22, lw)}>
          <div className={sans} style={{ background: i === 5 ? T.ink : T.orange, color: T.white, fontWeight: 700, fontSize: 14.5, height: 38, display: "flex", alignItems: "center", gap: 8, paddingLeft: 10, boxSizing: "border-box", borderRadius: 4, clipPath: "polygon(0 0, 92% 0, 100% 50%, 92% 100%, 0 100%)" }}>
            <Icon kind={ic} size={26} dark />
            {h}
          </div>
          <div className="font-serif" style={{ fontSize: 15.5, lineHeight: 1.15, marginTop: 8, color: i === 5 ? T.ink : T.deep }}>{k}</div>
          <div className={sans} style={{ fontSize: 12.5, lineHeight: 1.3, marginTop: 3, paddingRight: 10 }}>{t}</div>
        </div>
      ))}
      <Txt x={X0} y={ly + 22 + 38 + 122} w={CW} size={12} color={T.muted} italic>
        A wrong classification could mean inappropriate recommendations or missed cross-selling. Each CDE is then built into the data flow documentation, with its lineage, quality rules and thresholds.
      </Txt>
    </Frame>
  );
}

/* ------------------------------------------------------------------ 13 · critical reference data and computed fields */

const CRD = [
  { id: "RD01", name: "MCC-to-category mapping", owner: "Head of Cards", check: "Coverage (R19) daily; a steward reviews a sample of 200 mapped codes monthly; weekly drift check", fail: "A wrong mapping is systematic: affected features frozen the same day" },
  { id: "RD02", name: "Foreign exchange rates", owner: "Head of Finance", check: "Compared daily, before the feature run, with a second independent source (±1%, illustrative)", fail: "Feature run held for that currency" },
  { id: "RD03", name: "Cashback rates", owner: "Head of Cards", check: "Rates equal the published product terms; recalculated cashback equals posted cashback, monthly", fail: "Cashback posting stopped for the affected category" },
  { id: "RD04", name: "Eligibility rule parameters", owner: "NBA product owner; Risk and Compliance approve", check: "Production parameters equal the approved version; boundary test pack (R24), daily and on every change", fail: "Rule version suspended" },
];

export function RefData(p: NewProps) {
  const cw = (CW - 3 * 14) / 4;
  const hw = (CW - 16) / 2;
  return (
    <Frame p={p}>
      <Txt x={X0} y={TOP - 4} w={CW} size={13}>
        A single incorrect mapping or rate can affect every transaction or customer record that relies on it. A coverage check alone would not catch a mapping that exists but is wrong.
      </Txt>
      {CRD.map((c, i) => (
        <Card key={c.id} tone="peach" style={{ ...abs(X0 + i * (cw + 14), TOP + 38, cw, 214), padding: "10px 14px" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span className="font-serif" style={{ fontSize: 22, color: T.deep }}>{c.id}</span>
            <span className={sans} style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.15 }}>{c.name}</span>
          </div>
          <div className={sans} style={{ fontSize: 13, marginTop: 8 }}><b>Owner:</b> {c.owner}</div>
          <div className={sans} style={{ fontSize: 13.5, lineHeight: 1.32, marginTop: 8 }}><b>Control:</b> {c.check}</div>
          <div className={sans} style={{ fontSize: 13.5, lineHeight: 1.32, marginTop: 8 }}><b style={{ color: T.deep }}>If it fails:</b> {c.fail}</div>
        </Card>
      ))}
      <Card tone="cream" style={{ ...abs(X0, TOP + 266, hw, 146), padding: "12px 16px" }}>
        <div className={sans} style={{ fontSize: 16, fontWeight: 700 }}>Computed fields: controlled through inputs and logic</div>
        <div className={sans} style={{ fontSize: 14, lineHeight: 1.4, marginTop: 8 }}>
          SGD-equivalent spend and 90-day spending proportions are governed through controls over their inputs, computation logic, regression testing and recomputation checks. Model-generated propensity scores are also subject to model risk management.
        </div>
      </Card>
      <Card tone="cream" style={{ ...abs(X0 + hw + 16, TOP + 266, hw, 146), padding: "12px 16px" }}>
        <div className={sans} style={{ fontSize: 16, fontWeight: 700 }}>The eligibility flag is still a CDE</div>
        <div className={sans} style={{ fontSize: 14, lineHeight: 1.4, marginTop: 8 }}>
          Although it is derived, the offer eligibility flag is registered as a CDE because it directly decides whether an offer may proceed. The rules engine is its system of record, and its criteria are set out in Appendix G.
        </div>
      </Card>
      <div className={sans} style={{ ...abs(X0, TOP + 430, CW, 48), display: "flex", alignItems: "center", background: T.ink, color: T.white, borderRadius: 10, padding: "0 22px", boxSizing: "border-box", fontSize: 16, lineHeight: 1.3, fontStyle: "italic" }}>
        <span className="font-serif">Data criticality is set by business consequence, not by whether the data is captured, referenced or computed.</span>
      </div>
    </Frame>
  );
}

/* ------------------------------------------------------------------ 14 · architecture (Figure 2) */

/** icon, layer, what happens in it, and what happens to Daniel's payment there (report Section 06, illustrative flow). */
const LAYERS: [string, string, string, string][] = [
  ["db", "Data sources", "Core banking, card platform, CIF with MyInfo, consent and app events", "He pays an airline in JPY with his Mari Debit Card"],
  ["check", "Data acquisition", "Format and valid-value checks, NRIC/FIN tokenised, bad records set aside", "MCC 4511 and JPY are checked against the ISO code lists"],
  ["link", "Integration", "Raw data cleansed, matched to one Customer ID, built into Customer 360 and features", "Linked to his Customer ID, converted to SGD, classed as travel"],
  ["gates", "Decide", "The NBA engine applies approved rules, ranks offers and can hold one back", "The card is weighed against other offers under approved rules"],
  ["up", "Deliver", "Offers sent, every decision and response logged, people review exceptions", "He sees the no-FX-fee card offer; his tap or dismissal is logged"],
];

export function Architecture(p: NewProps) {
  const gap = 12;
  const gg = 76; // width of a gate marker
  const cw = (CW - 6 * gap - 2 * gg) / 5;
  // x of each card; a gate sits after card 2 and after card 4
  const xs: number[] = [];
  let x = X0;
  for (let i = 0; i < 5; i++) {
    xs.push(x);
    x += cw + (i === 1 || i === 3 ? gap + gg + gap : gap);
  }
  const gateX = (after: number) => xs[after] + cw + gap;
  const y0 = TOP + 2;
  const ch = 228;
  return (
    <Frame p={p}>
      {/* the three stages */}
      {[["Capture", 0, 1], ["Curate", 2, 2], ["Consume", 3, 4]].map(([t, a, b]) => (
        <div key={t as string} className={sans} style={{ ...abs(xs[a as number], y0, xs[b as number] + cw - xs[a as number], 26), background: T.peach, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: T.deep }}>{t}</div>
      ))}
      {LAYERS.map(([ic, h, t, d], i) => (
        <Card key={h} tone="cream" style={{ ...abs(xs[i], y0 + 36, cw, ch), padding: "12px 14px 0", display: "flex", flexDirection: "column", overflow: "hidden" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Icon kind={ic} size={34} />
            <div className="font-serif" style={{ fontSize: 17, lineHeight: 1.05 }}><span style={{ color: T.orange }}>{i + 1}</span> {h}</div>
          </div>
          <div className={sans} style={{ fontSize: 13, lineHeight: 1.32, marginTop: 8 }}>{t}</div>
          {/* Daniel's payment at this layer */}
          <div className={sans} style={{ margin: "auto -14px 0", background: T.peach, borderTop: `2px solid ${T.orange}`, padding: "6px 14px 8px", minHeight: 66, boxSizing: "border-box" }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.deep }}>Daniel</div>
            <div style={{ fontSize: 13, lineHeight: 1.28, fontWeight: 600, marginTop: 1 }}>{d}</div>
          </div>
        </Card>
      ))}
      {/* the two gates */}
      {[[1, "Incoming data quality"], [2, "Final eligibility and consent"]].map(([n, t]) => (
        <div key={n as number} style={{ ...abs(gateX(n === 1 ? 1 : 3), y0 + 36, gg, ch), background: T.orange, borderRadius: 12, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, padding: "0 6px", boxSizing: "border-box", textAlign: "center" }}>
          <span className="font-serif" style={{ fontSize: 13, color: T.white, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", fontFamily: "inherit" }}>Gate {n}</span>
          <span className={sans} style={{ fontSize: 12.5, lineHeight: 1.2, fontWeight: 600, color: T.white }}>{t}</span>
        </div>
      ))}
      <Txt x={X0} y={y0 + 36 + ch + 8} w={CW} size={13} color={T.muted}>
        <b style={{ color: T.deep }}>↺ Feedback:</b> responses and results return to Capture, and are validated before any controlled model retraining.
      </Txt>
      {/* governed throughout */}
      <div className={sans} style={{ ...abs(X0, y0 + 36 + ch + 32, CW, 34), border: `1.5px dashed ${T.muted}`, borderRadius: 10, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 18, padding: "0 18px", fontSize: 13.5 }}>
        <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: T.deep, whiteSpace: "nowrap" }}>Governed throughout</span>
        {["Data governance", "Metadata", "Quality controls", "Security and access", "Audit and monitoring"].map((g) => <span key={g}>{g}</span>)}
      </div>
      {/* why two gates */}
      {(
        [
          ["Gate 1", "When data arrives", "Checks incoming data against the quality rules before anything downstream uses it.", null],
          ["Gate 2", "Just before dispatch", "Repeats the eligibility and current-consent check, as consent can be withdrawn after Gate 1.", ["The baseline we test:", "reads a daily copy of consent.", "Proposed:", "checks the authoritative record at send time."]],
        ] as [string, string, string, string[] | null][]
      ).map(([g, h, t, bt], i) => (
        <Card key={g} tone="white" style={{ ...abs(X0 + i * (CW / 2 + 8), y0 + 36 + ch + 74, CW / 2 - 8, 104), padding: "6px 16px", borderLeft: `5px solid ${T.orange}`, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div className="font-serif" style={{ fontSize: 18, lineHeight: 1.1 }}><span style={{ color: T.orange }}>{g}</span> · {h}</div>
          <div className={sans} style={{ fontSize: 13.5, lineHeight: 1.3, marginTop: 4 }}>{t}</div>
          {bt ? (
            <div className={sans} style={{ fontSize: 13, lineHeight: 1.3, marginTop: 3 }}>
              <b style={{ color: T.deep }}>{bt[0]}</b> {bt[1]} <b style={{ color: T.deep }}>{bt[2]}</b> {bt[3]}
            </div>
          ) : null}
        </Card>
      ))}
      <Txt x={X0} y={y0 + 36 + ch + 184} w={CW} size={12} color={T.muted} italic style={{ textAlign: "right" }}>
        A source system becomes a golden source only once its governance is validated: sign-off, mapped lineage, integrity checks and reconciliation.
      </Txt>
    </Frame>
  );
}

/* ------------------------------------------------------------------ 15 · end-to-end flow, lineage, technology */

const STAGES = [
  ["Capture", "A Mari Debit Card transaction posted in JPY with MCC 4511 (airlines). The card platform streams it; Gate 1 validates the MCC against the ISO 18245 code list and the currency against ISO 4217. Failing records are quarantined, not passed to the model."],
  ["Curate", "The transaction is linked to Daniel’s Customer ID, converted into SGD using approved FX reference data and classified as travel through the MCC-to-category mapping (RD01). The feature store updates the 90-day share of overseas spending."],
  ["Decide", "The engine weighs the Mari Credit Card against alternatives such as Mari Invest, under approved rules: verified age, no card held, no days past due, and income. MAS requires annual income of at least S$30,000 for card applicants aged 55 or under, so we propose screening on verified income before inviting the customer: an internal policy, not a legal requirement for the invitation. Arbitration applies the proposed 14-day frequency cap."],
  ["Deliver", "Gate 2 validates eligibility and current marketing consent before dispatch; Daniel then sees the Mari Credit Card’s no-FX-fee offer. Clicks or dismissals are recorded against the offer ID and fed back for performance measurement and controlled model improvement."],
];
const OUTPUTS = [
  ["Offer eligibility flag: compliance and customer protection", "For the Mari Credit Card invitation, the flag is “yes” only if five computed checks pass: identity, consent, date of birth, income, product holdings and credit standing feed them. It is distinct from the final send-time check at Gate 2."],
  ["NBA recommendation: commercial effectiveness", "Transaction and financial data become the features that rank offers: FX conversion into SGD spend, an MCC lookup (RD01) for the 90-day travel share, and aggregation into the 30-day average balance."],
  ["Campaign ROI: reliability of financial measurement", "Customers are assigned at random to treatment or holdout before delivery; the difference in application rates gives incremental applications, valued at a net contribution that excludes promotion cost, so cost is deducted once."],
];
const TECH = [
  ["Understanding the data", "Data inventory, business glossary, data dictionary, CDE register, golden sources, ownership and automated lineage"],
  ["Trusting the data", "Data profiling, DQ rules, dashboards, auditability and exception management"],
  ["Using the data", "Data pipelines, preparation, analytics, feature generation and authorised access"],
];

export function Flow(p: NewProps) {
  const lw = 566;
  const rx = X0 + lw + 20;
  const rw = CW - lw - 20;
  const hs = [88, 86, 150, 86];
  let y = TOP - 4;
  const tw = (rw - 20) / 3;
  return (
    <Frame p={p}>
      {STAGES.map(([h, t], i) => {
        const yy = y;
        y += hs[i] + 8;
        return (
          <Card key={h} tone={i === 3 ? "peach" : "cream"} style={{ ...abs(X0, yy, lw, hs[i]), padding: "8px 12px", display: "flex", gap: 10 }}>
            <span className="font-serif" style={{ fontSize: 26, lineHeight: 1, color: T.orange }}>{i + 1}</span>
            <div>
              <div className={sans} style={{ fontSize: 13.5, fontWeight: 700 }}>{h}</div>
              <div className={sans} style={{ fontSize: 12, lineHeight: 1.28, marginTop: 2 }}>{t}</div>
            </div>
          </Card>
        );
      })}
      <Txt x={X0} y={y + 2} w={lw} size={12} color={T.muted} italic>The frequency cap and marketing eligibility requirements are proposed parameters, subject to approval by Product, Risk and Compliance, and stored as a versioned rule set.</Txt>
      <Label style={{ position: "absolute", left: rx, top: TOP - 4 }}>Lineage of the three key outputs</Label>
      {OUTPUTS.map(([h, t], i) => (
        <Card key={h} tone="white" style={{ ...abs(rx, TOP + 16 + i * 84, rw, 78), padding: "7px 12px", borderLeft: `4px solid ${T.orange}` }}>
          <div className={sans} style={{ fontSize: 13, fontWeight: 700 }}>{h}</div>
          <div className={sans} style={{ fontSize: 12, lineHeight: 1.27, marginTop: 2 }}>{t}</div>
        </Card>
      ))}
      <Label style={{ position: "absolute", left: rx, top: TOP + 272 }}>Technology requirements</Label>
      {TECH.map(([h, t], i) => (
        <Card key={h} tone="cream" style={{ ...abs(rx + i * (tw + 10), TOP + 292, tw, 104), padding: "7px 10px" }}>
          <div className={sans} style={{ fontSize: 12.5, fontWeight: 700 }}>{h}</div>
          <div className={sans} style={{ fontSize: 12, lineHeight: 1.25, marginTop: 2 }}>{t}</div>
        </Card>
      ))}
      <Txt x={rx} y={TOP + 402} w={rw} size={12}>
        Informatica is strong on data quality checks and Collibra on the catalogue and governance; some firms run both. Ab Initio merits further evaluation for integrated data quality, metadata and automated lineage. With no clear market winner, selection should weigh functional coverage, integration, costs, scalability and local support.
      </Txt>
    </Frame>
  );
}


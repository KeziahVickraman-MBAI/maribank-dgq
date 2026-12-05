"use client";

/**
 * Slides 7 to 15 of the report-aligned deck. The final report (5 Dec) is the source for every word, number, owner and
 * order here: Section 03 (approach), 04 (requirements, inventory, gaps, acquisition), 05 (CDEs, documentation, reference
 * data, lifecycle) and 06 (architecture, flow, lineage, technology).
 */
import { useState, type ReactNode } from "react";
import { useDeckNav } from "@/components/deck/Journey";
import { Card, Chip, Frame, Label, T, X0, CW, abs, type NewProps } from "./ui";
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
  const item = (label: string, to?: string) => {
    const inner = (
      <>
        <span style={{ width: 7, height: 7, borderRadius: "50%", background: T.orange, flexShrink: 0 }} />
        {label}
      </>
    );
    const st = { display: "flex", alignItems: "center", gap: 10, fontSize: 15, lineHeight: "23px", fontWeight: 600, color: T.ink } as const;
    return to ? (
      <button key={label} type="button" onClick={() => goId(to)} className={sans} style={{ all: "unset", cursor: "pointer", ...st }}>{inner}</button>
    ) : (
      <div key={label} className={sans} style={st}>{inner}</div>
    );
  };
  const head = (icon: string, n: number, title: string, desc: string) => (
    <>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <Icon kind={icon} />
        <div>
          <div className="font-serif" style={{ fontSize: 22, lineHeight: 1.1 }}><span style={{ color: T.orange }}>{n}</span>  {title}</div>
        </div>
      </div>
      <div className={sans} style={{ fontSize: 14.5, lineHeight: 1.35, marginTop: 10 }}>{desc}</div>
    </>
  );
  const kc = (t: string) => <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.deep, margin: "12px 0 4px", paddingTop: 10, borderTop: `1px solid ${T.line}` }}>{t}</div>;
  return (
    <Frame p={p}>
      <Card tone="cream" style={{ ...abs(X0, TOP, cw, 250), padding: "16px 18px" }}>
        {head("db", 1, "What data do I need?", "Understanding the business question and translating it into data requirements.")}
        <div style={{ height: 10, borderTop: `1px solid ${T.line}`, marginTop: 10 }} />
        {item("Data inventory", "new-inventory")}
        {item("Gap assessment", "new-gaps")}
        {item("CDE register", "new-cde")}
        {item("Data catalogue", "new-docs")}
        {item("Data flow and lineage", "new-flow")}
      </Card>
      <Card tone="cream" style={{ ...abs(X0 + cw + 14, TOP, cw, 250), padding: "16px 18px" }}>
        {head("check", 2, "Is it good enough?", "Data quality, and the rules that test it.")}
        <div style={{ height: 10, borderTop: `1px solid ${T.line}`, marginTop: 10 }} />
        {item("Data profiling and DQ rules", "new-dqmethod")}
        {item("Thresholds and controls", "new-controls")}
        {item("DQ dashboard", "new-results")}
        {item("Remediation plan", "new-remediate")}
      </Card>
      {/* question 3 is the foundation under both: governed throughout */}
      <div style={{ ...abs(X0, TOP + 268, lw, 204), border: `1.5px dashed ${T.orange}`, borderRadius: 12, background: T.cream, padding: "14px 18px", boxSizing: "border-box" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <Icon kind="shield" />
          <div className="font-serif" style={{ fontSize: 22, lineHeight: 1.1 }}><span style={{ color: T.orange }}>3</span>  How do I control it, and who performs the controls?</div>
        </div>
        <div className={sans} style={{ position: "absolute", left: 18, top: -9, background: T.white, padding: "0 8px", fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.deep }}>Governed throughout</div>
        <div className={sans} style={{ fontSize: 14.5, lineHeight: 1.35, marginTop: 10 }}>Data policy, data culture and lines of defence, underneath questions 1 and 2.</div>
        <div style={{ display: "flex", gap: 24, marginTop: 8, borderTop: `1px solid ${T.line}`, paddingTop: 8 }}>
          <div style={{ flex: 1 }}>
            <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.deep }}>How do I control it?</div>
            {item("DCAM")}
            {item("Data policies", "new-policies")}
            {item("Data culture", "new-culture")}
          </div>
          <div style={{ flex: 1 }}>
            <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.deep }}>Who performs the controls?</div>
            {item("Data Management Office")}
            {item("Data owners and stakeholders", "new-stakeholders")}
            {item("Three lines of defence", "new-stakeholders")}
          </div>
        </div>
      </div>
      {/* Daniel */}
      <div style={{ ...abs(X0 + lw + 22, TOP, CW - lw - 22, 470), background: T.orange, color: T.white, borderRadius: 14, padding: "20px 22px", boxSizing: "border-box" }}>
        <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase" }}>Our running example</div>
        <div className="font-serif" style={{ fontSize: 44, lineHeight: 1.05, marginTop: 8 }}>
          Meet <span style={{ fontStyle: "italic" }}>Daniel</span>
        </div>
        <div className={sans} style={{ fontSize: 14.5, lineHeight: 1.4, marginTop: 12 }}>
          A Mari Savings customer who does not hold a Mari Credit Card. His debit card spend in JPY at MCC 4511 (airlines) suggests he may benefit from the Mari Credit Card, which has charged no FX fees since 1 January 2026.
        </div>
        {[
          ["card", "His payment", "Mari Debit Card, JPY, MCC 4511"],
          ["gates", "His data", "Checked at two gates"],
          ["tag", "His offer", "Mari Credit Card, no FX fee"],
        ].map(([ic, a, b], i) => (
          <div key={a}>
            <div className={sans} style={{ marginTop: i ? 0 : 16, background: i === 2 ? T.ink : T.white, color: i === 2 ? T.white : T.ink, borderRadius: 10, padding: "8px 12px", display: "flex", alignItems: "center", gap: 12 }}>
              <Icon kind={ic} size={36} dark={i === 2} />
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: i === 2 ? T.orange : T.deep }}>{a}</div>
                <div style={{ fontSize: 14, fontWeight: 600, marginTop: 2 }}>{b}</div>
              </div>
            </div>
            {i < 2 && <div className="font-serif" style={{ textAlign: "center", fontSize: 18, lineHeight: "20px" }}>↓</div>}
          </div>
        ))}
        <div className={sans} style={{ fontSize: 13, lineHeight: 1.35, marginTop: 12 }}>We follow his data through the next slides.</div>
      </div>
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
        y={TOP + 162}
        w={CW}
        cols={[{ h: "Illustrative business question", w: 2.3 }, { h: "Required data elements", w: 3 }, { h: "Potential impact of poor data quality", w: 3.4 }]}
        rows={REQ.map(([q, d, i]) => [<span key="q" className="font-serif" style={{ fontSize: 16, fontWeight: 400, lineHeight: 1.2 }}>{q}</span>, d, hl(i)])}
        fs={13.5}
        rowBg={(i) => (i % 2 ? T.white : "#FFFAF6")}
        pad="5px 12px"
        boldFirst={false}
      />
      <Txt x={X0} y={TOP + 166 + 28 + 6 * 42 + 14} w={CW} size={12} color={T.muted} italic style={{ textAlign: "right" }}>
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
            <span className="font-serif" style={{ fontSize: 16, lineHeight: 1.15, display: "block" }}>{r.name}</span>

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
    </Frame>
  );
}

/* ------------------------------------------------------------------ 10 · gaps (Table 3) and acquisition (Table 4) */

const GAPS3: { item: string; av: "Available" | "Partially available" | "Potential capability gap" | "Conditional"; gap: string; fix: string }[] = [
  { item: "Customer, transaction and behavioural data", av: "Available", gap: "Potential fragmentation across product systems", fix: "Integrated Customer 360 and feature store" },
  { item: "Marketing consent", av: "Partially available", gap: "Fragmented consent records and potential delays in synchronisation", fix: "Real-time consent service and send-time validation" },
  { item: "Income and credit standing", av: "Partially available", gap: "Income data may not be available for all customers", fix: "Income verification where required and timely updates to credit standing" },
  { item: "Reference data", av: "Partially available", gap: "Potential gaps in ownership and change controls", fix: "Critical reference data register, assigned owners and quality controls" },
  { item: "Eligibility and decision management", av: "Potential capability gap", gap: "Limited ability to trace and reproduce historical decisions, subject to validation", fix: "Version-controlled eligibility rules and decision lineage" },
  { item: "Campaign measurement and data quality management", av: "Potential capability gap", gap: "Integrated campaign tracking and DQ monitoring capabilities require validation", fix: "Dispatch logs, randomised holdout groups, data catalogue and DQ dashboard" },
  { item: "Shopee behavioural data", av: "Conditional", gap: "Data access subject to permitted usage and sharing arrangements", fix: "Governed data sharing and quality validation" },
];
const avTone = (a: string) => (a === "Available" ? "green" : a === "Partially available" ? "amber" : a === "Conditional" ? "sand" : "red") as "green" | "amber" | "sand" | "red";

const AV_BG = {
  green: { bg: T.green.bg, fg: T.green.text, bar: T.green.edge },
  amber: { bg: T.amber.bg, fg: T.amber.text, bar: T.amber.edge },
  red: { bg: T.red.bg, fg: T.red.text, bar: T.red.edge },
  sand: { bg: T.sand, fg: T.ink, bar: T.muted },
};

const ACQ = [
  ["Collected by MariBank", "Customer ID, consent, balances, campaign responses", "Data owners are accountable for data quality, supported by business process owners and technology custodians in implementing entry validation, mandatory fields, maker-checker controls where appropriate, and remediation at source."],
  ["Received from external sources", "Identity data from MyInfo, merchant codes from card schemes", "Validate data upon receipt at Gate 1, monitor card scheme releases and escalate discrepancies to the relevant data providers."],
  ["Purchased data", "Credit Bureau Singapore reports", "Establish contractual data quality requirements and service levels, validate data upon receipt and assign accountability for appropriate usage to the Head of Credit Risk."],
  ["Intra-group data sharing (conditional)", "Shopee purchase categories", "Establish purpose-specific consent, a data-sharing agreement and an approved impact assessment. Shopee addresses source-related defects, while MariBank’s Data Protection Officer confirms the permitted scope of usage."],
];

export function Gaps(p: NewProps) {
  return (
    <Frame p={p}>
      <Table
        x={X0}
        y={TOP + 6}
        w={CW}
        cols={[{ h: "Data or capability", w: 2.3 }, { h: "Assumed availability", w: 2.2 }, { h: "Key gap", w: 3 }, { h: "Proposed enhancement", w: 2.9 }]}
        rows={GAPS3.map((g) => [<span key="i" className="font-serif" style={{ fontSize: 16, fontWeight: 400, lineHeight: 1.2 }}>{g.item}</span>, <div key="t" style={{ margin: "-4px -6px", padding: "0 12px", flex: 1, display: "flex", alignItems: "center", gap: 9, borderRadius: 8, background: AV_BG[avTone(g.av)].bg, color: AV_BG[avTone(g.av)].fg, fontWeight: 700, fontSize: 14.5 }}><span style={{ width: 9, height: 9, borderRadius: "50%", background: AV_BG[avTone(g.av)].bar, flexShrink: 0 }} />{g.av}</div>, g.gap, g.fix])}
        fs={14.5}
        headH={34}
        pad="8px 14px"
        boldFirst={false}
        rowBg={(i) => (i % 2 ? T.white : "#FFFAF6")}
      />
      <Txt x={X0} y={TOP + 6 + 34 + 7 * 56 + 16} w={CW} size={12} color={T.muted} italic style={{ textAlign: "right" }}>The current-state assessment is illustrative and subject to validation with MariBank.</Txt>
    </Frame>
  );
}

/* ------------------------------------------------------------------ 10b · how data is acquired (Table 4) */

/** A faded logo behind a source card. The image is optional (public/logos/); without it the name is shown as a plain wordmark. */
function Mark({ src, label, h = 34, w = 118 }: { src?: string; label: string; h?: number; w?: number }) {
  const [ok, setOk] = useState(!!src);
  return ok && src ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={src} alt={label} onError={() => setOk(false)} style={{ height: h, width: "auto", maxWidth: w, objectFit: "contain" }} />
  ) : (
    <span className="font-sans" style={{ fontSize: 15, fontWeight: 800, letterSpacing: "-0.01em", color: "#B9AEA5", lineHeight: 1.05, textAlign: "right" }}>{label}</span>
  );
}

const ACQ_VISUAL: { line: string; marks: { src?: string; label: string; h?: number }[]; steps: [string, string][] }[] = [
  { line: "Data owners are accountable, and defects are fixed at source.", marks: [{ src: "/slides/maribank-logo.png", label: "MariBank", h: 40 }], steps: [["user", "Data owners accountable"], ["check", "Entry validation, mandatory fields"], ["edit", "Maker-checker where needed"], ["db", "Remediation at source"]] },
  { line: "Validated on receipt, discrepancies escalated to providers.", marks: [{ src: "/logos/myinfo.png", label: "Singpass MyInfo" }], steps: [["gates", "Validate at Gate 1"], ["eye", "Monitor scheme releases"], ["up", "Escalate to providers"]] },
  { line: "Contract first, then validate every delivery.", marks: [{ src: "/logos/cbs.png", label: "Credit Bureau Singapore" }], steps: [["doc", "Quality requirements and service levels"], ["check", "Validate on receipt"], ["user", "Head of Credit Risk accountable"]] },
  { line: "Consent and agreement first, then Shopee data.", marks: [{ src: "/slides/shopee-logo.png", label: "Shopee", h: 38 }], steps: [["check", "Purpose-specific consent"], ["link", "Data-sharing agreement"], ["doc", "Approved impact assessment"], ["shield", "DPO confirms scope"]] },
];

export function Acquisition(p: NewProps) {
  const y0 = TOP + 4;
  const rh = 104;
  const gap = 8;
  const aw = 336;
  const ar = 42; // arrow length
  const bw = 530;
  const cx = X0 + aw + ar + bw + ar;
  const cw = X0 + CW - cx;
  const total = 4 * rh + 3 * gap;
  const arrow = (x1: number, x2: number, y: number, dashed: boolean) => (
    <g key={`${x1}-${y}`}>
      <line x1={x1} y1={y} x2={x2 - 6} y2={y} stroke="#FFE0CE" strokeWidth="14" strokeLinecap="round" />
      <line x1={x1} y1={y} x2={x2 - 8} y2={y} stroke={T.orange} strokeWidth="3.5" strokeLinecap="round" strokeDasharray={dashed ? "2 9" : "9 7"} />
      <polygon points={`${x2 - 10},${y - 8} ${x2},${y} ${x2 - 10},${y + 8}`} fill={T.orange} />
    </g>
  );
  return (
    <Frame p={p}>
      <svg width={1280} height={720} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }} aria-hidden>
        {ACQ.map((_, i) => {
          const y = y0 + i * (rh + gap) + rh / 2;
          return [arrow(X0 + aw + 6, X0 + aw + ar - 2, y, i === 3), arrow(X0 + aw + ar + bw + 6, cx - 2, y, i === 3)];
        })}
      </svg>
      {ACQ.map(([m, ex], i) => {
        const y = y0 + i * (rh + gap);
        const cond = i === 3;
        const v = ACQ_VISUAL[i];
        return (
          <div key={m}>
            <Card tone={cond ? "cream" : "white"} dashed={cond} style={{ ...abs(X0, y, aw, rh), padding: "12px 14px", boxShadow: cond ? undefined : "0 1px 3px rgba(43,36,32,0.08)", overflow: "hidden" }}>
              <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "47%", clipPath: "polygon(24% 0, 100% 0, 100% 100%, 0 100%)", background: cond ? "#F1E8E0" : "#FBF3EC", display: "flex", alignItems: "center", justifyContent: "flex-end", paddingRight: 16, pointerEvents: "none" }}>
                {v.marks.map((mk) => <Mark key={mk.label} {...mk} h={rh - 44} w={110} />)}
              </div>
              <div style={{ position: "relative", height: "100%", maxWidth: 176, display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div className="font-serif" style={{ fontSize: 19, lineHeight: 1.08 }}>{m}</div>
                <div className={sans} style={{ fontSize: 12.5, color: T.muted, marginTop: 4, lineHeight: 1.22 }}>e.g. {ex}</div>
              </div>
            </Card>
            <Card tone="cream" dashed={cond} style={{ ...abs(X0 + aw + ar, y, bw, rh), padding: "10px 0 0", display: "flex", flexDirection: "column", border: cond ? undefined : `1px solid ${T.line}`, overflow: "hidden" }}>
              <div className="font-serif" style={{ fontSize: 17, lineHeight: 1.15, padding: "0 18px" }}>{v.line}</div>
              <div style={{ display: "flex", flex: 1, marginTop: 8, borderTop: `1px solid ${T.line}` }}>
                {v.steps.map(([ic, label], k) => (
                  <div key={label} style={{ flex: 1, minWidth: 0, display: "flex", alignItems: "center", gap: 9, padding: "0 12px 0 14px", borderLeft: k ? `1px solid ${T.line}` : undefined }}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={T.orange} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }} aria-hidden>{ICONS[ic]}</svg>
                    <span className={sans} style={{ fontSize: 12.5, lineHeight: 1.22, fontWeight: 600 }}>{label}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        );
      })}
      <div style={{ ...abs(cx, y0, cw, total), background: T.ink, borderRadius: 14 }} />
      {[["Data owner", "at source"], ["Data provider", "after MariBank escalates"], ["Credit bureau", "to the contracted service levels"], ["Shopee", "under the sharing agreement"]].map(([who, how], i) => (
        <div key={who} style={{ ...abs(cx, y0 + i * (rh + gap), cw, rh), color: T.white, padding: "0 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center", borderTop: i ? "1px solid rgba(255,255,255,0.16)" : undefined, marginTop: i ? -4 : 0 }}>
          <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: T.orange }}>Defects fixed by</div>
          <div className="font-serif" style={{ fontSize: 24, lineHeight: 1.1, marginTop: 4 }}>{who}</div>
          <div className={sans} style={{ fontSize: 13.5, lineHeight: 1.3, marginTop: 3, opacity: 0.9 }}>{how}</div>
        </div>
      ))}
      <div className={sans} style={{ ...abs(X0, y0 + total + 12, CW, 44), border: `1.5px solid ${T.orange}`, borderRadius: 10, boxSizing: "border-box", display: "flex", alignItems: "center", gap: 12, padding: "0 18px", fontSize: 15 }}>
        <Icon kind="shield" size={30} />
        <span><b>MariBank stays accountable</b> for ensuring all data is fit for its intended use, whoever supplies it and whoever fixes the source defects.</span>
      </div>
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
  const gapW = 46;
  const fw = (CW - 4 * gapW) / 5;
  const funnel = [
    ["~40", "data fields inventoried"],
    ["8", "selection criteria"],
    ["22 + 2", "standard selections plus owner overrides"],
    ["24", "CDEs in ten groups"],
    ["15 · 9", "Tier 1 and Tier 2"],
  ];
  const cw = 420;
  const rx = X0 + cw + 20;
  const rw = CW - cw - 20;
  return (
    <Frame p={p}>
      {funnel.map(([big, t], i) => (
        <div key={big}>
          <div style={{ ...abs(X0 + i * (fw + gapW), TOP, fw, 92), borderRadius: 12, boxSizing: "border-box", padding: "10px 14px", textAlign: "center", display: "flex", flexDirection: "column", justifyContent: "center", background: i === 4 ? T.ink : i === 3 ? T.peach : T.cream, color: i === 4 ? T.white : T.ink, borderTop: `4px solid ${T.orange}` }}>
            <div className="font-serif" style={{ fontSize: 34, lineHeight: 1, color: i === 4 ? T.white : T.deep }}>{big}</div>
            <div className={sans} style={{ fontSize: 13.5, lineHeight: 1.25, marginTop: 6 }}>{t}</div>
          </div>
          {i < 4 && <span className="font-serif" style={{ position: "absolute", left: X0 + i * (fw + gapW) + fw + 8, top: TOP + 30, fontSize: 30, lineHeight: 1, color: T.orange }}>→</span>}
        </div>
      ))}
      {/* the eight criteria */}
      <Card tone="white" style={{ ...abs(X0, TOP + 114, cw, 332), padding: "14px 18px" }}>
        <Label>The eight criteria</Label>
        <div style={{ marginTop: 8 }}>
          {CRIT.map((c, i) => (
            <div key={c} className={sans} style={{ display: "flex", alignItems: "center", gap: 12, height: 35, borderTop: i ? `1px solid ${T.line}` : undefined, fontSize: 15, fontWeight: 600 }}>
              <span className="font-serif" style={{ fontSize: 20, color: T.orange, width: 20 }}>{i + 1}</span>
              {c}
            </div>
          ))}
        </div>
      </Card>
      {/* the two ways in */}
      <Card tone="cream" style={{ ...abs(rx, TOP + 114, rw, 158), padding: "14px 22px", display: "flex", gap: 22, alignItems: "center" }}>
        <div style={{ textAlign: "center", width: 150, flexShrink: 0 }}>
          <div className="font-serif" style={{ fontSize: 40, lineHeight: 1, color: T.deep }}>≥ 3 of 8</div>
          <div className={sans} style={{ fontSize: 13, color: T.muted, marginTop: 6 }}>gives <b style={{ color: T.ink }}>22 CDEs</b></div>
        </div>
        <div>
          <div className="font-serif" style={{ fontSize: 22 }}>Standard selection</div>
          <div className={sans} style={{ fontSize: 15, lineHeight: 1.4, marginTop: 6 }}>At least three criteria, including regulatory data, information security/privacy, or financial impact.</div>
        </div>
      </Card>
      <Card tone="peach" style={{ ...abs(rx, TOP + 288, rw, 158), padding: "14px 22px", display: "flex", gap: 22, alignItems: "center" }}>
        <div style={{ textAlign: "center", width: 150, flexShrink: 0 }}>
          <div className="font-serif" style={{ fontSize: 32, lineHeight: 1, color: T.deep, whiteSpace: "nowrap" }}>C10 + C14</div>
          <div className={sans} style={{ fontSize: 13, color: T.muted, marginTop: 6 }}>adds <b style={{ color: T.ink }}>2 CDEs</b></div>
        </div>
        <div>
          <div className="font-serif" style={{ fontSize: 22 }}>Data owner override</div>
          <div className={sans} style={{ fontSize: 15, lineHeight: 1.4, marginTop: 6 }}>One material consequence is enough, such as losses above S$100,000 a year. The DMO approves and the rationale is documented.</div>
        </div>
      </Card>
      <Txt x={X0} y={TOP + 464} w={CW} size={13.5} color={T.muted}>
        <b style={{ color: T.ink }}>Regulatory data</b> is read broadly: it also covers data that supports compliance, such as consent and income.
      </Txt>
    </Frame>
  );
}

/* ------------------------------------------------------------------ 12b · owners, golden sources and tiers (Table 5) */

export function CdeOwners(p: NewProps) {
  const tw = 700;
  const rx = X0 + tw + 20;
  const rw = CW - tw - 20;
  return (
    <Frame p={p}>
      <Table
        x={X0}
        y={TOP}
        w={tw}
        cols={[{ h: "CDE group", w: 2.5 }, { h: "Accountable owner", w: 2.7 }, { h: "Golden source", w: 2.3 }]}
        rows={OWNERS5}
        fs={14.5}
        headH={32}
        pad="7px 12px"
        boldFirst
        rowStyle={(i) => ({ borderLeft: `5px solid ${i < 7 ? T.orange : "#9A8F86"}` })}
        rowBg={(i) => (i % 2 ? T.white : "#FFFAF6")}
      />
      <div style={{ ...abs(rx, TOP, rw, 212), background: T.ink, color: T.white, borderRadius: 14, padding: "18px 22px", boxSizing: "border-box", borderLeft: `6px solid ${T.orange}` }}>
        <div className="font-serif" style={{ fontSize: 26, lineHeight: 1 }}><span style={{ color: T.orange }}>Tier 1</span> <span className={sans} style={{ fontSize: 13, fontWeight: 700 }}>15 CDEs</span></div>
        <div className={sans} style={{ fontSize: 14.5, lineHeight: 1.4, marginTop: 8 }}>A defect could directly compromise customer identity, eligibility, regulatory compliance, customer protection or decision traceability.</div>
        <div className={sans} style={{ fontSize: 14, marginTop: 10, color: T.orange, fontWeight: 700 }}>Failures go to the owner the same day.</div>
        <div className={sans} style={{ fontSize: 13.5, marginTop: 6, opacity: 0.85 }}>e.g. C23 prompt dispatch timestamp: it supports traceability of offer delivery.</div>
      </div>
      <div style={{ ...abs(rx, TOP + 224, rw, 212), background: T.cream, borderRadius: 14, padding: "18px 22px", boxSizing: "border-box", borderLeft: "6px solid #9A8F86", border: `1px solid ${T.line}` }}>
        <div className="font-serif" style={{ fontSize: 26, lineHeight: 1 }}><span style={{ color: T.deep }}>Tier 2</span> <span className={sans} style={{ fontSize: 13, fontWeight: 700 }}>9 CDEs</span></div>
        <div className={sans} style={{ fontSize: 14.5, lineHeight: 1.4, marginTop: 8 }}>Mainly support features, analytics and performance measurement.</div>
        <div className={sans} style={{ fontSize: 14, marginTop: 10, color: T.deep, fontWeight: 700 }}>Monitored daily, reviewed weekly by data stewards.</div>
        <div className={sans} style={{ fontSize: 13.5, marginTop: 6, color: T.muted }}>e.g. C24 response receipt timestamp: it supports campaign performance measurement. A defect in a shared mapping table gets Tier 1 treatment.</div>
      </div>
      <Txt x={X0} y={TOP + 32 + 10 * 39 + 20} w={tw} size={12} color={T.muted} italic>Groups are for presentation; ownership and golden sources apply to each CDE. Orange bar: Tier 1 group. Grey bar: Tier 2 group.</Txt>
    </Frame>
  );
}

/* ------------------------------------------------------------------ 12 · documentation + lifecycle */

const DOCS = [
  { h: "Business glossary", k: "Business meaning", t: "A four-digit card-scheme code identifying the merchant’s business activity, used to classify customer expenditure.", f: "Proposed approval: Head of Cards" },
  { h: "Data dictionary", k: "Technical specification", t: "Obtained from the card platform as received from the card scheme; based on ISO 18245; four-digit format; near-real-time availability; mapped to spending categories using reference table RD01.", f: "Proposed maintenance: data steward and reference data team" },
  { h: "CDE register", k: "Rationale for control", t: "C18, classified as Tier 2 based on criteria 4, 5, 6, 7 and 8. Subject to DQ rules R18 (conformity) and R19 (mapping coverage), with documented thresholds, ownership and lineage.", f: "Proposed approval: Head of Cards" },
];
const LIFE = [
  ["Create", "Capture data at source, including verified MyInfo information during onboarding and consent through the relevant customer channel."],
  ["Store", "Preserve required source records, tokenise sensitive identifiers and establish appropriate storage and access controls."],
  ["Use", "Generate customer features and recommendations, recording relevant decision inputs and rule versions to support traceability."],
  ["Share", "Provide authorised data and insights to relevant business teams. Shopee data sharing remains conditional upon approved arrangements."],
  ["Retain", "Retain decision and consent records as required for business, regulatory and audit purposes."],
  ["Dispose", "Securely dispose of data when retention obligations and legitimate purposes have ended. Withdrawal of consent stops marketing use; records may be kept where retention obligations remain."],
];

export function Documentation(p: NewProps) {
  const cw = (CW - 2 * 16) / 3;
  const lw = (CW - 5 * 6) / 6;
  return (
    <Frame p={p}>
      <Txt x={X0} y={TOP - 4} w={CW} size={13.5}>
        <b>One data element, three artefacts.</b> The Merchant Category Code (CDE C18) is how the engine classifies spending into travel, dining and household categories. A wrong classification could mean inappropriate recommendations or missed cross-selling.
      </Txt>
      {DOCS.map((d, i) => (
        <Card key={d.h} tone="peach" style={{ ...abs(X0 + i * (cw + 16), TOP + 40, cw, 178), padding: "12px 16px" }}>
          <div className={sans} style={{ fontSize: 15, fontWeight: 700, color: T.deep }}>{d.h}</div>
          <Label style={{ marginTop: 6, color: T.muted }}>{d.k}</Label>
          <div className={sans} style={{ fontSize: 13, lineHeight: 1.35, marginTop: 6 }}>{d.t}</div>
          <div className={sans} style={{ position: "absolute", left: 16, right: 16, bottom: 10, borderTop: `1px solid ${T.line}`, paddingTop: 6, fontSize: 12, fontStyle: "italic", color: T.muted }}>{d.f}</div>
        </Card>
      ))}
      <Label style={{ position: "absolute", left: X0, top: TOP + 238 }}>Proposed lifecycle controls</Label>
      {LIFE.map(([h, t], i) => (
        <div key={h} style={abs(X0 + i * (lw + 6), TOP + 262, lw)}>
          <div className={sans} style={{ background: i === 5 ? T.ink : T.orange, color: T.white, fontWeight: 700, fontSize: 14, textAlign: "center", lineHeight: "32px", borderRadius: 4, clipPath: "polygon(0 0, 92% 0, 100% 50%, 92% 100%, 0 100%)" }}>{h}</div>
          <div className={sans} style={{ fontSize: 12.5, lineHeight: 1.32, marginTop: 8 }}>{t}</div>
        </div>
      ))}
      <Txt x={X0} y={TOP + 262 + 170} w={CW} size={12.5}>
        Each CDE is then built into the data flow documentation, with its lineage, quality rules and monitoring thresholds.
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

export function Architecture(p: NewProps) {
  const gw = 34;
  const gap = 8;
  // column widths: 1, 2, gate, 3, 4, gate, 5
  const u = (CW - 2 * gw - 6 * gap) / 8.4;
  const w = [u, u, u * 2.1, u * 1.9, u * 1.4];
  let x = X0;
  const pos: number[] = [];
  const gatePos: number[] = [];
  w.forEach((ww, i) => {
    pos.push(x);
    x += ww + gap;
    if (i === 1 || i === 3) { gatePos.push(x); x += gw + gap; }
  });
  const top = TOP + 24;
  const bh = 262;
  const groups: [string, number, number][] = [["Capture", pos[0], pos[1] + w[1] - pos[0]], ["Curate", pos[2], w[2]], ["Consume", pos[3], pos[4] + w[4] - pos[3]]];
  const layers = [
    ["1 · Data sources", "Systems of record: core banking and deposit ledger, card platform, CIF with MyInfo, consent platform, app events, reference data"],
    ["2 · Data acquisition", "Batch, APIs, event streaming and CDC; schema, mandatory-field and valid-value checks; NRIC/FIN tokenised; defective records quarantined"],
    ["3 · Integration and preparation", ""],
    ["4 · Decide", "Data services feed the NBA engine: preliminary eligibility screen; approved rules; propensity scoring and ranking; arbitration and frequency caps; may suppress an offer"],
    ["5 · Deliver", "Personalised offers and insights; analytics and reports; decision, rule version and responses logged; human review of exceptions"],
  ];
  const curate: [string, string][] = [["Raw zone", "as received, secured"], ["Curation", "cleanse, standardise, match to one Customer ID"], ["Enterprise zone", "Customer 360"], ["Provisioning", "reference mappings, SGD, aggregation, features"], ["For-purpose zone", "NBA feature store"]];
  return (
    <Frame p={p}>
      {groups.map(([g, gx, gww]) => (
        <div key={g} className={sans} style={{ ...abs(gx, TOP - 4, gww, 22), background: T.peach, borderRadius: 6, textAlign: "center", fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: T.deep, lineHeight: "22px" }}>{g}</div>
      ))}
      {layers.map(([h, t], i) => (
        <Card key={h} tone="cream" style={{ ...abs(pos[i], top, w[i], bh), padding: "10px 10px" }}>
          <div className={sans} style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.15 }}>{h}</div>
          {i === 2 ? (
            <div className={sans} style={{ fontSize: 12, lineHeight: 1.28, marginTop: 6 }}>
              {curate.map(([a, b]) => (
                <div key={a} style={{ marginBottom: 3 }}><b style={{ color: T.deep }}>› {a}:</b> {b}</div>
              ))}
              <div style={{ color: T.muted, marginTop: 4, borderTop: `1px solid ${T.line}`, paddingTop: 4 }}>Reconciled to source; match exceptions to data stewards</div>
            </div>
          ) : (
            <div className={sans} style={{ fontSize: 12, lineHeight: 1.3, marginTop: 6 }}>{t}</div>
          )}
        </Card>
      ))}
      {[["Gate 1 · incoming data quality", gatePos[0]], ["Gate 2 · final eligibility and consent", gatePos[1]]].map(([t, gx]) => (
        <div key={String(t)} style={{ ...abs(gx as number, top, gw, bh), background: T.orange, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span className={sans} style={{ writingMode: "vertical-rl", transform: "rotate(180deg)", color: T.white, fontSize: 12, fontWeight: 700, whiteSpace: "nowrap" }}>{t as string}</span>
        </div>
      ))}
      <Txt x={X0} y={top + bh + 8} w={CW} size={12.5}>
        <b style={{ color: T.deep }}>↺ Feedback.</b> Responses and performance data return to Capture for performance measurement; they are validated before any controlled model retraining.
      </Txt>
      <div className={sans} style={{ ...abs(X0, top + bh + 34, CW, 36), border: `1.5px dashed ${T.orange}`, borderRadius: 10, display: "flex", alignItems: "center", gap: 14, padding: "0 14px", boxSizing: "border-box", fontSize: 12.5 }}>
        <Label>Governed throughout</Label>
        {["Data governance and management", "Metadata management", "Data quality controls", "Data security and authorised access", "Auditability and monitoring"].map((c) => <span key={c}>{c}</span>)}
      </div>
      <Txt x={X0} y={top + bh + 84} w={(CW - 20) / 2} size={12.5}>
        <b>Two gates, two risks.</b> Gate 1 validates incoming data against quality rules before downstream use. Gate 2 repeats the eligibility and current-consent check immediately before dispatch, because data that passed Gate 1 may no longer be fit at the point of decision: a consent record becomes outdated once consent is withdrawn.
      </Txt>
      <Txt x={X0 + (CW + 20) / 2} y={top + bh + 84} w={(CW - 20) / 2} size={12.5}>
        <b>Golden sources.</b> Before designating the proposed systems as golden sources, MariBank should validate their governance: business sign-off of documentation and testing, maintained source-to-target mappings, integrity checks, reconciliation of key data elements and, where end-user computing is involved, compliance with the EUC policy. A source system alone is not a golden source.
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


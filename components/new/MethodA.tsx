"use client";

/**
 * Slides 8-10 (Steps 1-3 of the methodology): the requirements journey, the gap assessment with its management actions,
 * and the focus on critical data elements. Every fact is the report's (Sections 04-05, Tables 1-5, Appendices F-H);
 * availability, owners and golden sources are proposals or assumptions, labelled as such.
 */
import type { ReactNode } from "react";
import { ArrowDown, ArrowRight, Link2, Search, ShieldCheck, ClipboardCheck } from "lucide-react";
import { useDeckNav } from "@/components/deck/Journey";
import { Card, Frame, InsightBar, Label, T, X0, CW, abs, type NewProps } from "./ui";
import { TOP } from "./ReportUI";

const sans = "font-sans";
const serif = "font-serif";

/** A small "goes to step N" chip, clickable, used at the end of each slide's journey. */
function NextStep({ id, text, dark = false }: { id: string; text: string; dark?: boolean }) {
  const { goId, numOf } = useDeckNav();
  const n = numOf(id);
  return (
    <button
      type="button"
      onClick={() => goId(id)}
      className={sans}
      style={{ all: "unset", cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 700, lineHeight: "26px", padding: "0 12px", borderRadius: 999, background: dark ? T.orange : T.white, color: dark ? T.white : T.deep, border: `1px solid ${dark ? T.orange : "#FFD2B8"}`, whiteSpace: "nowrap" }}
    >
      {text}
      {n ? <span style={{ fontSize: 12, fontWeight: 700, opacity: 0.85 }}>· Slide {n}</span> : null}
      <ArrowRight size={14} strokeWidth={2.75} />
    </button>
  );
}

/** A numbered stage heading over a column of the journey. */
function Stage({ x, y, w, n, children, note }: { x: number; y: number; w: number; n: number; children: ReactNode; note?: string }) {
  return (
    <div className={sans} style={{ ...abs(x, y, w, 24), display: "flex", alignItems: "center", gap: 7, borderBottom: `2px solid ${T.orange}` }}>
      <span style={{ width: 20, height: 20, borderRadius: 999, background: T.orange, color: T.white, fontSize: 12, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{n}</span>
      <span style={{ fontSize: 14, fontWeight: 700, whiteSpace: "nowrap" }}>{children}</span>
      {note ? <span style={{ marginLeft: "auto", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: T.muted, whiteSpace: "nowrap" }}>{note}</span> : null}
    </div>
  );
}

const BigArrow = ({ x, y }: { x: number; y: number }) => (
  <span style={{ ...abs(x, y, 24, 24), display: "flex", alignItems: "center", justifyContent: "center" }}>
    <ArrowRight size={22} strokeWidth={3} color={T.orange} />
  </span>
);

/* ------------------------------------------------------------------ slide 8 · Step 1: data requirements */

/** Report Table 1: illustrative business questions and the data elements each needs. */
const QUESTIONS: [string, string][] = [
  ["Who is the customer?", "Customer ID, NRIC/FIN token, linked accounts"],
  ["Can we contact them?", "Marketing consent by channel and purpose"],
  ["Are they eligible?", "Date of birth, income, products held, credit standing"],
  ["What are their needs?", "Transaction amount, currency, MCC, savings balance, in-app views"],
  ["Which offer, on what terms?", "Eligibility flag, offer and campaign ID"],
  ["How effective was it?", "Campaign ID, treatment/holdout assignment, response outcome, timestamps"],
];

/** Report Table 2: five internal domains, one conditional external domain, supporting data. */
const DOMAINS5 = ["Customer profile and products", "Card transactions and account data", "Savings balances", "In-app behaviour", "Responses and consent"];

/** Why Daniel's offer needs each kind of data (report Section 04, Tables 1-2; C11 in Table G3). */
const DANIEL: [string, string][] = [
  ["Spending", "Debit card spend in JPY at MCC 4511 (airlines) signals a travel need"],
  ["Product holdings", "He holds no Mari Credit Card, so the invitation is not a duplicate offer"],
  ["Eligibility", "Age, income and credit standing decide an invitation to apply, not approval"],
  ["Consent", "Marketing consent for this channel and purpose: may we prompt him at all?"],
  ["Behaviour", "In-app views, notification opens: intent and the timing of the prompt"],
];

export function ReqJourney(p: NewProps) {
  const ag = 30; // arrow gutter
  const aw = 176; // objectives
  const qw = 268; // questions
  const dw = 330; // data elements
  const iw = CW - aw - qw - dw - 2 * ag - 22; // inventory (B -> C gutter is 22)
  const xa = X0;
  const xq = xa + aw + ag;
  const xd = xq + qw + 22;
  const xi = xd + dw + ag;
  const sy = TOP + 2;
  const ry = sy + 34; // rows start
  const rh = 36;
  const rg = 6;
  const bodyH = 6 * rh + 5 * rg; // 258
  const dy = ry + bodyH + 14; // Daniel strip
  const dh = 118;
  const by = dy + dh + 12; // insight bar
  return (
    <Frame p={p}>
      <Stage x={xa} y={sy} w={aw} n={1}>Business objectives</Stage>
      <Stage x={xq} y={sy} w={qw} n={2}>Business questions</Stage>
      <Stage x={xd} y={sy} w={dw} n={3}>Required data elements</Stage>
      <Stage x={xi} y={sy} w={iw} n={4} note="Deliverable">Data inventory</Stage>

      {/* 1 objectives */}
      <Card tone="cream" style={{ ...abs(xa, ry, aw, bodyH), padding: "12px 14px", display: "flex", flexDirection: "column", borderTop: `4px solid ${T.orange}` }}>
        <Label>Business KPIs</Label>
        {["Card spend", "Product uptake", "Campaign ROI"].map((k) => (
          <div key={k} className={serif} style={{ fontSize: 18, lineHeight: 1.15, marginTop: 8 }}>{k}</div>
        ))}
        <div className={sans} style={{ fontSize: 13, lineHeight: 1.3, marginTop: 8, color: T.muted }}>within regulatory obligations (PDPA, MAS rules)</div>
        <div className={sans} style={{ marginTop: "auto", paddingTop: 8, borderTop: `1px solid ${T.line}`, fontSize: 13, lineHeight: 1.3 }}>
          <b>Use case:</b> invite Daniel to the no-FX-fee Mari Credit Card
        </div>
      </Card>
      <BigArrow x={xa + aw + 3} y={ry + bodyH / 2 - 12} />

      {/* 2 -> 3 questions and the data each needs */}
      {QUESTIONS.map(([q, d], i) => {
        const y = ry + i * (rh + rg);
        return (
          <div key={q}>
            <div className={sans} style={{ ...abs(xq, y, qw, rh), borderRadius: 8, background: T.peach, boxSizing: "border-box", padding: "0 12px", display: "flex", alignItems: "center", gap: 9 }}>
              <span className={serif} style={{ fontSize: 17, color: T.orange, width: 12, lineHeight: 1 }}>{i + 1}</span>
              <span className={serif} style={{ fontSize: 15.5, lineHeight: 1.1 }}>{q}</span>
            </div>
            <span style={{ ...abs(xq + qw, y + rh / 2 - 8, 22, 16), display: "flex", alignItems: "center", justifyContent: "center" }}>
              <ArrowRight size={14} strokeWidth={2.75} color={T.orange} />
            </span>
            <div className={sans} style={{ ...abs(xd, y, dw, rh), borderRadius: 8, background: T.white, border: `1px solid ${T.line}`, boxSizing: "border-box", padding: "0 12px", display: "flex", alignItems: "center", fontSize: 13, lineHeight: 1.22 }}>{d}</div>
          </div>
        );
      })}
      <BigArrow x={xd + dw + 3} y={ry + bodyH / 2 - 12} />

      {/* 4 the data inventory: the deliverable that feeds Step 2 */}
      <Card tone="dark" style={{ ...abs(xi, ry, iw, bodyH), padding: "11px 14px", display: "flex", flexDirection: "column" }}>
        <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.orange }}>Five internal domains</div>
        <div style={{ marginTop: 4 }}>
          {DOMAINS5.map((d) => (
            <div key={d} className={sans} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, lineHeight: "19px" }}>
              <span style={{ width: 7, height: 7, borderRadius: 999, background: T.orange, flexShrink: 0 }} />
              {d}
            </div>
          ))}
        </div>
        <div className={sans} style={{ marginTop: 8, fontSize: 13, lineHeight: 1.25, display: "flex", gap: 8 }}>
          <span style={{ width: 7, height: 7, marginTop: 5, borderRadius: 999, border: `1.5px solid ${T.amber.edge}`, flexShrink: 0 }} />
          <span><b style={{ color: "#F2C14E" }}>Shopee data, conditional:</b> not needed for the initial use case</span>
        </div>
        <div className={sans} style={{ marginTop: 6, fontSize: 13, lineHeight: 1.25, display: "flex", gap: 8 }}>
          <span style={{ width: 7, height: 7, marginTop: 5, borderRadius: 2, background: "#9A8F86", flexShrink: 0 }} />
          <span><b>Supporting:</b> MCC and currency lists, product catalogue, Credit Bureau report</span>
        </div>
        <div style={{ marginTop: "auto" }}>
          <NextStep id="new-gaps" text="Feeds Step 2: gap assessment" dark />
        </div>
      </Card>

      {/* Daniel: why each data type is required */}
      <div style={{ ...abs(X0, dy, CW, dh), borderRadius: 12, background: T.cream, boxSizing: "border-box", padding: "10px 12px", display: "flex", gap: 10 }}>
        <div className={sans} style={{ width: 150, flexShrink: 0, padding: "2px 4px", display: "flex", flexDirection: "column" }}>
          <Label>Illustrative example</Label>
          <div className={serif} style={{ fontSize: 16, lineHeight: 1.15, marginTop: 6 }}>Why Daniel’s offer needs each type of data</div>
        </div>
        {DANIEL.map(([h, t]) => (
          <div key={h} className={sans} style={{ flex: 1, background: T.white, borderRadius: 8, borderTop: `3px solid ${T.orange}`, padding: "7px 10px", boxSizing: "border-box" }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: T.deep }}>{h}</div>
            <div style={{ fontSize: 13, lineHeight: 1.28, marginTop: 3 }}>{t}</div>
          </div>
        ))}
      </div>

      <InsightBar label="Management lesson" style={{ ...abs(X0, by, CW, 640 - by) }}>
        Requirements are set by business needs, not by collecting data indiscriminately: every element traces back to a decision.
      </InsightBar>
    </Frame>
  );
}

/* ------------------------------------------------------------------ slide 9 · Step 2: gap assessment and acquisition */

type AvKey = "green" | "amber" | "red" | "sand";
const AV: Record<AvKey, { bg: string; fg: string; bar: string }> = {
  green: { bg: T.green.bg, fg: T.green.text, bar: T.green.edge },
  amber: { bg: T.amber.bg, fg: T.amber.text, bar: T.amber.edge },
  red: { bg: T.red.bg, fg: T.red.text, bar: T.red.edge },
  sand: { bg: T.sand, fg: T.ink, bar: T.muted },
};

/** Report Table 3, grouped by assumed availability, with the management action each group calls for. */
const GAP_COLS: { av: string; key: AvKey; items: [string, string][]; action: string; icon: ReactNode; how: string }[] = [
  {
    av: "Available",
    key: "green",
    items: [["Customer, transaction and behavioural data", "Potential fragmentation across product systems"]],
    action: "Integrate existing data",
    icon: <Link2 size={18} />,
    how: "Integrated Customer 360 and feature store",
  },
  {
    av: "Partially available",
    key: "amber",
    items: [
      ["Marketing consent", "Fragmented records, potential sync delays"],
      ["Income and credit standing", "Income may be missing for some customers"],
      ["Reference data", "Potential gaps in ownership, change control"],
    ],
    action: "Validate completeness",
    icon: <ClipboardCheck size={18} />,
    how: "Real-time consent checks, income verification, reference data owners",
  },
  {
    av: "Potential capability gap",
    key: "red",
    items: [
      ["Eligibility and decision management", "Tracing past decisions, to be validated"],
      ["Campaign measurement and DQ management", "Tracking and DQ monitoring, to be validated"],
    ],
    action: "Assess missing capabilities",
    icon: <Search size={18} />,
    how: "Versioned rules, decision lineage, holdout groups, DQ dashboard",
  },
  {
    av: "Conditional",
    key: "sand",
    items: [["Shopee behavioural data", "Subject to permitted usage and sharing arrangements; not needed for the initial use case"]],
    action: "Establish authorised access",
    icon: <ShieldCheck size={18} />,
    how: "Governed data sharing and quality validation, before any use",
  },
];

/** Report Table 4: acquisition method, who fixes source defects, and the control. */
const ACQ: { m: string; who: string; how: string; logo: string; cond?: boolean }[] = [
  { m: "Collected by MariBank", who: "Data owner, at source", how: "Entry validation, mandatory fields, maker-checker where appropriate", logo: "/slides/maribank-logo.png" },
  { m: "Received from external sources", who: "Provider, once escalated", how: "MyInfo, card schemes: validated on receipt at Gate 1", logo: "/logos/myinfo.png" },
  { m: "Purchased", who: "Bureau, to contracted levels", how: "Credit Bureau Singapore: contractual DQ terms; Head of Credit Risk accountable", logo: "/logos/cbs.png" },
  { m: "Intra-group sharing", who: "Shopee, under agreement", how: "Consent, sharing agreement, impact assessment; DPO confirms scope", logo: "/slides/shopee-logo.png", cond: true },
];

export function GapActions(p: NewProps) {
  const g = 14;
  const cw = (CW - 3 * g) / 4;
  const y0 = TOP + 2;
  const hy = y0 + 24; // column headers
  const colH = 212;
  const ty = hy + colH + 16; // action row
  const tH = 64;
  const ay = ty + tH + 10; // acquisition
  const acH = 82;
  const by = ay + 20 + acH + 6; // principle bar
  return (
    <Frame p={p}>
      <div className={sans} style={{ ...abs(X0, y0, CW, 18), display: "flex", alignItems: "center", gap: 12 }}>
        <Label>Assumed availability → potential gap → management action</Label>
        <span style={{ marginLeft: "auto", fontSize: 12.5, fontWeight: 700, color: T.amber.text, background: T.amber.bg, border: `1px dashed ${T.amber.edge}`, borderRadius: 999, padding: "0 10px", lineHeight: "18px" }}>
          Illustrative: assumptions to validate with MariBank, not verified findings
        </span>
      </div>

      {GAP_COLS.map((c, i) => {
        const x = X0 + i * (cw + g);
        const s = AV[c.key];
        return (
          <div key={c.av}>
            <div style={{ ...abs(x, hy, cw, colH), borderRadius: 12, background: T.cream, overflow: "hidden", display: "flex", flexDirection: "column" }}>
              <div className={sans} style={{ height: 32, flexShrink: 0, background: s.bg, color: s.fg, borderBottom: `3px solid ${s.bar}`, padding: "0 14px", display: "flex", alignItems: "center", fontSize: 15, fontWeight: 700 }}>{c.av}</div>
              <div style={{ padding: "8px 10px 0", display: "flex", flexDirection: "column", gap: 6 }}>
                {c.items.map(([item, gap]) => (
                  <div key={item} className={sans} style={{ background: T.white, borderRadius: 8, borderLeft: `4px solid ${s.bar}`, padding: "3px 10px" }}>
                    <div style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.2 }}>{item}</div>
                    <div style={{ fontSize: 12.5, lineHeight: 1.25, marginTop: 1, color: T.muted }}>{gap}</div>
                  </div>
                ))}
              </div>
            </div>
            <span style={{ ...abs(x + cw / 2 - 9, hy + colH, 18, 18), display: "flex", alignItems: "center", justifyContent: "center" }}>
              <ArrowDown size={16} strokeWidth={2.75} color={T.orange} />
            </span>
            <div className={sans} style={{ ...abs(x, ty, cw, tH), background: T.ink, color: T.white, borderRadius: 10, padding: "6px 14px", boxSizing: "border-box" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, color: T.orange }}>
                {c.icon}
                <span className={serif} style={{ fontSize: 17, lineHeight: 1.1, color: T.white, whiteSpace: "nowrap" }}>{c.action}</span>
              </div>
              <div style={{ fontSize: 12.5, lineHeight: 1.25, marginTop: 4, color: "#E8DFD8" }}>{c.how}</div>
            </div>
          </div>
        );
      })}

      <Label style={{ position: "absolute", left: X0, top: ay }}>How the data is acquired, and who fixes defects at source</Label>
      {ACQ.map((a, i) => (
        <Card
          key={a.m}
          tone={a.cond ? "sand" : "white"}
          dashed={a.cond}
          style={{ ...abs(X0 + i * (cw + g), ay + 20, cw, acH), padding: "4px 12px", display: "flex", flexDirection: "column", ...(a.cond ? {} : { borderTop: `3px solid ${T.orange}` }) }}
        >
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
            <div className={sans} style={{ fontSize: 13, fontWeight: 700, color: T.muted, lineHeight: 1.2, whiteSpace: "nowrap" }}>
              {a.m}
              {a.cond ? <span style={{ color: T.amber.text }}> · conditional</span> : null}
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={a.logo} alt="" style={{ height: 20, width: 54, objectFit: "contain", objectPosition: "right center", flexShrink: 0 }} />
          </div>
          <div className={serif} style={{ fontSize: 16.5, lineHeight: 1.1, marginTop: 2, color: T.deep }}>{a.who}</div>
          <div className={sans} style={{ fontSize: 12.5, lineHeight: 1.22, marginTop: 2 }}>{a.how}</div>
        </Card>
      ))}

      <InsightBar label="Principle" style={{ ...abs(X0, by, CW, 640 - by), paddingRight: 10 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span>Providers fix source defects, but MariBank remains accountable for the fitness for purpose of externally sourced data.</span>
          <span style={{ fontStyle: "normal" }}><NextStep id="new-cde" text="Feeds Step 3" dark /></span>
        </span>
      </InsightBar>
    </Frame>
  );
}

/* ------------------------------------------------------------------ slide 10 · Step 3: critical data elements */

const CRIT8 = ["Regulatory data", "Information security / privacy", "Reporting level", "Reputational impact", "Financial impact", "Enterprise performance", "Operational risk", "Risk management"];

/** Representative CDEs: report Table 5 (owner, golden source), Tables G1-G4 (criteria met, rationale, tier). */
const EXAMPLES: { group: string; cde: string; tier: 1 | 2; met: string; why: string; owner: string; src: string }[] = [
  { group: "Marketing consent", cde: "C07 Consent permission (Y/N)", tier: 1, met: "5 of 8", why: "One message without valid consent can breach PDPA", owner: "Head of Marketing, with DPO oversight", src: "Consent platform" },
  { group: "Customer identity", cde: "C01 Customer ID", tier: 1, met: "6 of 8", why: "A matching fault sends an offer or credit decision to the wrong person", owner: "Consumer Banking", src: "CIF, incorporating verified MyInfo data" },
  { group: "Income", cde: "C04 Annual income", tier: 1, met: "5 of 8", why: "A wrong value can invite someone below the MAS S$30,000 income floor", owner: "Head of Credit Risk", src: "Credit application system" },
  { group: "Card transactions", cde: "C18 Merchant Category Code", tier: 2, met: "5 of 8", why: "Classifies Daniel’s MCC 4511 spend as travel; decides cashback eligibility", owner: "Head of Cards", src: "Card platform" },
];

export function CdeFocus(p: NewProps) {
  const lw = 352;
  const rx = X0 + lw + 16;
  const rw = CW - lw - 16;
  const y0 = TOP + 2;
  const g = 12;
  const ew = (rw - g) / 2;
  const eh = 142;
  const ey = y0 + 24;
  const ry = ey + 2 * eh + g + 12; // reference data
  const rh = 590 - ry;
  const by = 600;
  return (
    <Frame p={p}>
      {/* key methodology: criteria, selection rule, overrides, tiers */}
      <Card tone="white" style={{ ...abs(X0, y0, lw, by - 10 - y0), padding: "10px 14px", display: "flex", flexDirection: "column" }}>
        <Label>Key methodology · eight criteria</Label>
        <div style={{ marginTop: 6, display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 10, rowGap: 3 }}>
          {CRIT8.map((c, i) => {
            const key = i === 0 || i === 1 || i === 4;
            return (
              <div key={c} className={sans} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, lineHeight: 1.15, minHeight: 25, fontWeight: key ? 700 : 500, color: key ? T.deep : T.ink }}>
                <span style={{ width: 20, height: 20, flexShrink: 0, borderRadius: 999, fontSize: 12, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", border: `1.5px solid ${T.orange}`, background: key ? T.orange : T.white, color: key ? T.white : T.deep }}>{i + 1}</span>
                {c}
              </div>
            );
          })}
        </div>
        <div className={sans} style={{ marginTop: 8, background: T.peach, borderRadius: 8, padding: "6px 10px", display: "flex", gap: 10, alignItems: "center" }}>
          <span className={serif} style={{ fontSize: 21, color: T.deep, whiteSpace: "nowrap" }}>≥ 3</span>
          <span style={{ fontSize: 12.5, lineHeight: 1.25 }}><b>Selection rule:</b> at least three criteria, including <b>1</b>, <b>2</b> or <b>5</b> (filled)</span>
        </div>
        <div className={sans} style={{ marginTop: 6, background: T.cream, borderRadius: 8, padding: "6px 10px", fontSize: 12.5, lineHeight: 1.25 }}>
          <b>Owner override</b>, approved by the DMO: <b>C10</b> consent effective time and <b>C14</b> eligibility rule version
        </div>
        <div style={{ marginTop: 8, display: "flex", gap: 8 }}>
          {[
            { t: "Tier 1 · 15", d: "Identity, eligibility, compliance: escalated the same day", c: T.orange },
            { t: "Tier 2 · 9", d: "Features, measurement: daily checks, weekly review", c: "#9A8F86" },
          ].map((t) => (
            <div key={t.t} className={sans} style={{ flex: 1, borderRadius: 8, border: `1px solid ${T.line}`, borderLeft: `5px solid ${t.c}`, padding: "5px 8px" }}>
              <div style={{ fontSize: 13.5, fontWeight: 800 }}>{t.t}</div>
              <div style={{ fontSize: 12, lineHeight: 1.25, marginTop: 2 }}>{t.d}</div>
            </div>
          ))}
        </div>
        <div className={sans} style={{ marginTop: 8, background: T.cream, borderRadius: 8, padding: "6px 10px", fontSize: 12.5, lineHeight: 1.25 }}>
          <b>Captured or derived:</b> the offer eligibility flag (C13) is computed, yet registered because it decides whether an offer proceeds; the rules engine is its system of record.
        </div>
      </Card>

      {/* representative examples */}
      <div className={sans} style={{ ...abs(rx, y0, rw, 18), display: "flex", alignItems: "center" }}>
        <Label>Representative examples from an initial proposed set of 24 CDEs</Label>
      </div>
      {EXAMPLES.map((e, i) => {
        const x = rx + (i % 2) * (ew + g);
        const y = ey + Math.floor(i / 2) * (eh + g);
        return (
          <Card key={e.cde} tone="white" style={{ ...abs(x, y, ew, eh), padding: "8px 14px", borderLeft: `5px solid ${e.tier === 1 ? T.orange : "#9A8F86"}`, display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span className={serif} style={{ fontSize: 19, lineHeight: 1.1 }}>{e.group}</span>
              <span className={sans} style={{ marginLeft: "auto", fontSize: 12, fontWeight: 700, whiteSpace: "nowrap", padding: "0 7px", lineHeight: "18px", borderRadius: 999, background: e.tier === 1 ? T.peach : T.sand, color: e.tier === 1 ? T.deep : T.ink }}>Tier {e.tier} · meets {e.met}</span>
            </div>
            <div className={sans} style={{ fontSize: 12.5, color: T.muted, fontWeight: 600, marginTop: 1 }}>{e.cde}</div>
            <div className={sans} style={{ fontSize: 14, lineHeight: 1.28, marginTop: 4, fontWeight: 600 }}>{e.why}</div>
            <div className={sans} style={{ marginTop: "auto", paddingTop: 5, borderTop: `1px solid ${T.line}`, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, fontSize: 12.5, lineHeight: 1.25 }}>
              <div><span style={{ color: T.muted }}>Proposed owner</span><br /><b>{e.owner}</b></div>
              <div><span style={{ color: T.muted }}>Proposed golden source</span><br /><b>{e.src}</b></div>
            </div>
          </Card>
        );
      })}

      {/* critical reference data: RD01 */}
      <div style={{ ...abs(rx, ry, rw, rh), borderRadius: 10, background: T.peach, boxSizing: "border-box", padding: "8px 14px", display: "flex", gap: 14, alignItems: "center" }}>
        <div className={sans} style={{ width: 204, flexShrink: 0 }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.deep }}>Critical reference data</div>
          <div className={serif} style={{ fontSize: 17, lineHeight: 1.15, marginTop: 3 }}>RD01 MCC-to-category mapping</div>
          <div style={{ fontSize: 12, marginTop: 3, color: T.muted }}>Proposed owner: Head of Cards</div>
        </div>
        <div className={sans} style={{ display: "flex", flexDirection: "column", gap: 4, flexShrink: 0 }}>
          {[
            { to: "Travel", ok: true },
            { to: "Wrong category", ok: false },
          ].map((m) => (
            <div key={m.to} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, fontWeight: 700 }}>
              <span style={{ background: T.white, borderRadius: 6, padding: "0 7px", lineHeight: "22px" }}>MCC 4511</span>
              <ArrowRight size={13} strokeWidth={2.75} color={m.ok ? T.green.edge : T.red.edge} />
              <span style={{ borderRadius: 6, padding: "0 7px", lineHeight: "22px", background: m.ok ? T.green.bg : T.red.bg, color: m.ok ? T.green.text : T.red.text, border: `1px solid ${m.ok ? T.green.edge : T.red.edge}` }}>{m.to}</span>
            </div>
          ))}
        </div>
        <div className={sans} style={{ fontSize: 13, lineHeight: 1.3 }}>
          One wrong mapping can misclassify travel transactions across thousands of customers. A <b>coverage check alone would not catch it</b>: the mapping exists but is wrong, so mapping accuracy is also verified periodically.
        </div>
      </div>

      <InsightBar label="Implication" style={{ ...abs(X0, by, CW, 640 - by), gap: 16, paddingRight: 10 }}>
        <span style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span>Focus controls where an error would cause customer harm, a regulatory breach or financial loss.</span>
          <span style={{ fontStyle: "normal" }}><NextStep id="new-docs" text="CDE register feeds Step 4" dark /></span>
        </span>
      </InsightBar>
    </Frame>
  );
}

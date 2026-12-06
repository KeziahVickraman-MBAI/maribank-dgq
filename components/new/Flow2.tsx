"use client";

/**
 * "No repeats" flow, slides 8, 12 and 17: the merged requirements and data-domain slide, the merged "how we test" slide
 * and the merged ownership and lines-of-defence slide. Each fact has one home slide: golden sources and owners per CDE
 * group are on the CDE slide, Gate 1 and Gate 2 on the architecture slide, issue counts on the findings slide, the MCC
 * example on the root-cause slide. Figures come from data/dq.ts and the report.
 */
import type { ReactNode } from "react";
import { useDeckNav } from "@/components/deck/Journey";
import { COUNTS, DIMENSIONS, RULES, RULE, passRate } from "@/data/dq";
import { POPULATION, fmtInt, fmtMillions } from "@/data/config";
import { Badge, Card, Frame, Gate, Label, T, X0, CW, abs, type NewProps } from "./ui";
import { Arrow, TOP, Table, Txt } from "./ReportUI";

const sans = "font-sans";
const serif = "font-serif";
const dot = (c: string, s = 9) => <span style={{ width: s, height: s, borderRadius: "50%", background: c, flexShrink: 0, display: "inline-block" }} />;

/* ------------------------------------------------------------------ 8 · requirements and data domains */

const REQ_FROM: number[][] = [[1], [5], [1, 7], [2, 3, 4], [5, 7], [5]];
const REQ_Q: [string, string][] = [
  ["Who is the customer?", "Customer ID, NRIC/FIN token, linked accounts"],
  ["Can we contact the customer?", "Marketing consent by channel and purpose"],
  ["Is the customer eligible?", "Date of birth, income, products held, credit standing"],
  ["What are the customer’s needs?", "Transaction amount, currency, MCC, savings balance, in-app views"],
  ["Which offer is appropriate, and on what terms?", "Eligibility flag, offer and campaign ID"],
  ["How effective was the recommendation?", "Campaign ID, treatment/holdout assignment, response outcome"],
];
const DOMAINS: { name: string; ex: string; fresh: string; kind: "internal" | "cond" | "support" }[] = [
  { name: "Customer profile and products", ex: "Customer ID, NRIC/FIN, date of birth, income, products held", fresh: "Daily", kind: "internal" },
  { name: "Card transactions and account data", ex: "Amount, currency, MCC, merchant country, days past due", fresh: "Near real time", kind: "internal" },
  { name: "Savings balances", ex: "End-of-day balance, salary and PayNow inflows", fresh: "End of day", kind: "internal" },
  { name: "In-app behaviour", ex: "Product page views, click-throughs, notification opens", fresh: "Real time", kind: "internal" },
  { name: "Responses and consent", ex: "Offer and campaign ID, holdout assignment, response; consent by channel", fresh: "Real time", kind: "internal" },
  { name: "Shopee data (conditional)", ex: "Account-link flag, Instant Checkout use, purchase category", fresh: "Daily", kind: "cond" },
  { name: "Reference and external data", ex: "MCC list, currency list, product catalogue, bureau report", fresh: "On release", kind: "support" },
];
const KEDGE = { internal: T.orange, cond: T.amber.edge, support: "#9A8F86" } as const;

export function ReqDomains(p: NewProps) {
  const chain: [string, string][] = [
    ["Business objectives", "KPIs such as card spend, product uptake and campaign ROI, and the regulatory obligations."],
    ["Customer use case: Daniel", "He holds no Mari Credit Card, but his debit card spend in JPY on airlines and hotels suggests it may suit him."],
    ["Data needed to power this", "Spending, products held, eligibility, consent and app usage, plus data to measure the offer’s effect."],
  ];
  const gw = 48;
  const bw = (CW - 2 * gw) / 3;
  const lw = 560;
  const rx = X0 + lw + 20;
  const rw = CW - lw - 20;
  const y1 = TOP + 128;
  return (
    <Frame p={p}>
      {chain.map(([h, t], i) => (
        <div key={h}>
          <div style={{ ...abs(X0 + i * (bw + gw), TOP + 2, bw, 82), borderRadius: 12, padding: "10px 16px", boxSizing: "border-box", background: i === 2 ? T.ink : T.cream, color: i === 2 ? T.white : T.ink, borderTop: `4px solid ${T.orange}` }}>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
              <span className={serif} style={{ fontSize: 22, lineHeight: 1, color: T.orange }}>{i + 1}</span>
              <span className={serif} style={{ fontSize: 17, lineHeight: 1.1 }}>{h}</span>
            </div>
            <div className={sans} style={{ fontSize: 13, lineHeight: 1.33, marginTop: 5 }}>{t}</div>
          </div>
          {i < 2 && <span className={serif} style={{ position: "absolute", left: X0 + i * (bw + gw) + bw, width: gw, top: TOP + 2 + 41 - 22, fontSize: 40, lineHeight: "44px", textAlign: "center", color: T.orange, fontWeight: 700 }}>→</span>}
        </div>
      ))}
      <Label style={{ position: "absolute", left: X0, top: y1 - 18 }}>Business question → data needed → <span style={{ color: T.ink }}>which domain supplies it</span></Label>
      <Label style={{ position: "absolute", left: rx, top: y1 - 18 }}>Six data domains and reference data · <span style={{ color: T.ink }}>numbers match “From domain”</span></Label>
      <Table
        x={X0}
        y={y1}
        w={lw}
        cols={[{ h: "Business question", w: 2.1 }, { h: "Data needed", w: 2.2 }, { h: "From domain", w: 1.3 }]}
        rows={REQ_Q.map(([q, d], i) => [<span key="q" className={serif} style={{ fontSize: 15, fontWeight: 400, lineHeight: 1.15 }}>{q}</span>, d, <span key="f" style={{ display: "flex", gap: 4 }}>{REQ_FROM[i].map((n) => <Badge key={n} n={n} size={24} fill />)}</span>])}
        fs={13}
        headH={26}
        pad="5px 12px"
        boldFirst={false}
        rowBg={(i) => (i % 2 ? T.white : "#FFFAF6")}
      />
      <Table
        x={rx}
        y={y1}
        w={rw}
        cols={[{ h: "Data domain", w: 2.5 }, { h: "Example elements", w: 3.2 }, { h: "Freshness", w: 1.2 }]}
        rows={DOMAINS.map((d, i) => [
          <span key="n" style={{ display: "flex", alignItems: "center", gap: 9 }}><Badge n={i + 1} size={24} fill /><span className={serif} style={{ fontSize: 15, fontWeight: 400, lineHeight: 1.12 }}>{d.name}</span></span>,
          d.ex,
          <span key="f" style={{ fontWeight: 700, color: /real/i.test(d.fresh) ? T.deep : T.ink }}>{d.fresh}</span>,
        ])}
        fs={13}
        headH={26}
        pad="3px 12px"
        boldFirst={false}
        rowBg={(i) => (DOMAINS[i].kind === "cond" ? "#FFFBEF" : i % 2 ? T.white : "#FFFAF6")}
        rowStyle={(i) => ({ borderLeft: `5px solid ${KEDGE[DOMAINS[i].kind]}` })}
      />
    </Frame>
  );
}

/* ------------------------------------------------------------------ 12 · how we test */

const TEST_STEPS: [string, string][] = [
  ["Profiling", "Spot what is wrong in the data"],
  ["Classification", "Sort each field by type and tier"],
  ["Rule design", "Turn it into a rule we can test"],
  ["Thresholds", "Draw the green and red lines by risk"],
  ["Measurement", "Count what passes and what fails"],
  ["Reporting", "Put it on the dashboard"],
];

export function HowWeTest(p: NewProps) {
  const r8 = RULE("R8");
  const s = p.step; // 0 start, 1 the record is stopped at Gate 2, 2 the population share settles below the red line
  const pos = (v: number) => ((v - 97) / 3) * 100; // the scale runs from 97% to 100%
  const sg = 16;
  const sw = (CW - 5 * sg) / 6;
  const tiles: [string, string][] = [
    [fmtInt(POPULATION.customers), "active customers"],
    [fmtInt(POPULATION.activeCards), "cards"],
    [fmtMillions(POPULATION.cardTransactions), "card transactions"],
    [fmtMillions(POPULATION.promptsDispatched), "prompts sent"],
  ];
  const lw = 250;
  const tg = 10;
  const tw = (CW - lw - 4 * tg) / 4;
  const dimCounts = DIMENSIONS.map((d) => [d, RULES.filter((r) => r.dim === d).length] as const).sort((a, b) => b[1] - a[1]);
  const max = dimCounts[0][1];
  const y3 = TOP + 192;
  const h3 = 280;
  const bw = 470;
  const rx = X0 + bw + 16;
  const hw = (CW - bw - 16 - 12) / 2;
  const col = (i: number) => rx + i * (hw + 12);
  return (
    <Frame p={p}>
      <div style={{ ...abs(X0, TOP + 2, lw, 52), background: T.ink, color: T.white, borderRadius: 12, padding: "0 16px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div className={serif} style={{ fontSize: 21, lineHeight: 1.05 }}>November 2026</div>
        <div className={sans} style={{ fontSize: 12.5, fontWeight: 700, color: T.orange, marginTop: 2 }}>Simulated, not MariBank data</div>
      </div>
      {tiles.map(([b, t], i) => (
        <Card key={t} tone="cream" style={{ ...abs(X0 + lw + tg + i * (tw + tg), TOP + 2, tw, 52), display: "flex", alignItems: "center", justifyContent: "center", gap: 10, borderTop: `3px solid ${T.orange}` }}>
          <span className={serif} style={{ fontSize: 24, lineHeight: 1, color: T.deep, whiteSpace: "nowrap" }}>{b}</span>
          <span className={sans} style={{ fontSize: 13, lineHeight: 1.15 }}>{t}</span>
        </Card>
      ))}

      <Label style={{ position: "absolute", left: X0, top: TOP + 70 }}>Six data quality assessment steps</Label>
      {TEST_STEPS.map(([h, t], i) => {
        const x = X0 + i * (sw + sg);
        return (
          <div key={h}>
            <div style={{ ...abs(x, TOP + 92, sw, 86), background: T.cream, borderRadius: 12, border: `1px solid ${T.line}`, padding: "9px 12px", boxSizing: "border-box" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 7 }}>
                <span className={serif} style={{ fontSize: 22, lineHeight: 1, color: T.orange }}>{i + 1}</span>
                <span className={sans} style={{ fontSize: 14.5, fontWeight: 700 }}>{h}</span>
              </div>
              <div className={sans} style={{ fontSize: 13, lineHeight: 1.25, marginTop: 5, color: T.muted }}>{t}</div>
            </div>
            {i < 5 && <Arrow style={{ position: "absolute", left: x + sw + 1, top: TOP + 120, fontSize: 16 }} />}
          </div>
        );
      })}

      <Card tone="white" style={{ ...abs(X0, y3, bw, h3), padding: "12px 18px" }}>
        <Label>{COUNTS.rules} rules across seven dimensions</Label>
        <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 2 }}>
          {dimCounts.map(([d, n]) => (
            <div key={d} style={{ display: "flex", alignItems: "center", gap: 10, height: 22 }}>
              <span className={sans} style={{ width: 96, fontSize: 13, fontWeight: 600 }}>{d}</span>
              <span style={{ height: 16, width: `${(n / max) * 250}px`, background: T.orange, borderRadius: "0 6px 6px 0" }} />
              <span className={serif} style={{ fontSize: 17, lineHeight: 1, color: T.deep }}>{n}</span>
            </div>
          ))}
        </div>
        <div className={sans} style={{ fontSize: 13.5, lineHeight: 1.4, marginTop: 12, paddingTop: 8, borderTop: `1px solid ${T.line}` }}>
          <b>Covering all 24 CDEs.</b> Accuracy has the most rules because many Tier 1 decisions rest on checking a value against its evidence.
        </div>
      </Card>

      <Label style={{ position: "absolute", left: rx, top: y3 - 2 }}>Data control vs DQ threshold: the income example</Label>
      {/* left: one record is stopped at Gate 2 (plays at step 1) */}
      <Card tone="white" style={{ ...abs(col(0), y3 + 22, hw, h3 - 22), padding: "12px 16px", borderTop: `4px solid ${T.ink}`, display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Gate n={2} size={24} />
          <div className={serif} style={{ fontSize: 20, lineHeight: 1.1 }}>Data control</div>
        </div>
        <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.deep, marginTop: 8 }}>Preventive · one record</div>
        <div style={{ position: "relative", height: 104, margin: "auto 0" }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 32, height: 2, background: T.line }} />
          <div
            key={`rec-${p.run}`}
            className={sans}
            style={{ position: "absolute", left: 0, top: 8, width: 128, height: 50, boxSizing: "border-box", borderRadius: 8, padding: "6px 9px", fontSize: 12.5, lineHeight: 1.3, border: `1.5px solid ${s >= 1 ? T.red.edge : T.ink}`, background: s >= 1 ? T.red.bg : T.white, transform: `translateX(${s >= 1 ? 46 : 0}px)`, transition: "transform 1.2s cubic-bezier(.4,0,.2,1), background .4s 1.1s, border-color .4s 1.1s" }}
          >
            <b>Customer record</b>
            <br />
            Income: not on file
          </div>
          <div style={{ position: "absolute", left: 180, top: 14, width: 34, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
            <Gate n={2} size={30} />
            <span className={sans} style={{ fontSize: 12, fontWeight: 700, color: T.deep, whiteSpace: "nowrap" }}>Gate 2</span>
          </div>
          <div className={sans} style={{ position: "absolute", right: 0, top: 10, width: 78, height: 46, boxSizing: "border-box", border: `1.5px dashed ${T.muted}`, borderRadius: 8, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontSize: 12.5, fontWeight: 600, lineHeight: 1.25, color: T.muted, opacity: s >= 1 ? 0.55 : 1, transition: "opacity .4s 1.1s" }}>
            <span>Credit offer</span>
            <span style={{ fontSize: 12, fontWeight: 700, color: T.red.text, opacity: s >= 1 ? 1 : 0, transition: "opacity .4s 1.1s" }}>not sent</span>
          </div>
          <div className={sans} style={{ position: "absolute", left: 0, right: 0, top: 80, display: "flex", alignItems: "center", gap: 7, fontSize: 13.5, fontWeight: 700, color: T.red.text, opacity: s >= 1 ? 1 : 0, transition: "opacity .5s 1.2s" }}>
            {dot(T.red.edge)}Held back, for this customer only
          </div>
        </div>
        <div className={sans} style={{ fontSize: 13.5, fontWeight: 700 }}>It answers: is this record safe to use?</div>
      </Card>
      {/* right: the whole population is read against two lines (plays at step 2) */}
      <Card tone="white" style={{ ...abs(col(1), y3 + 22, hw, h3 - 22), padding: "12px 16px", borderTop: `4px solid ${T.orange}`, display: "flex", flexDirection: "column" }}>
        <div className={serif} style={{ fontSize: 20, lineHeight: 1.1, minHeight: 26, display: "flex", alignItems: "center" }}>DQ threshold</div>
        <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.deep, marginTop: 8 }}>Detective · whole population</div>
        <div style={{ position: "relative", height: 104, margin: "auto 0" }}>
          <div className={sans} style={{ position: "absolute", left: 0, top: 0, fontSize: 12.5, color: T.muted }}>Share of customers with income on file</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 30, height: 20, borderRadius: 10, overflow: "hidden", display: "flex", border: `1px solid ${T.line}`, boxSizing: "border-box" }}>
            {(
              [
                ["Red", pos(r8.red), T.red],
                ["Amber", pos(r8.green) - pos(r8.red), T.amber],
                ["Green", 100 - pos(r8.green), T.green],
              ] as [string, number, { text: string; bg: string; edge: string }][]
            ).map(([name, w, c]) => (
              <div key={name} className={sans} style={{ width: `${w}%`, background: c.bg, color: c.text, fontSize: 12, fontWeight: 700, lineHeight: "18px", textAlign: name === "Red" ? "left" : "center", paddingLeft: name === "Red" ? 10 : 0, boxSizing: "border-box" }}>{name}</div>
            ))}
          </div>
          {[r8.red, r8.green].map((v) => (
            <div key={v} className={sans} style={{ position: "absolute", left: `${pos(v)}%`, top: 53, transform: "translateX(-50%)", fontSize: 12, fontWeight: 700, color: T.ink, whiteSpace: "nowrap" }}>{v}%</div>
          ))}
          {/* the measured share slides in from 100% and settles below the red line */}
          <div key={`mark-${p.run}`} style={{ position: "absolute", top: 22, left: `${s >= 2 ? pos(passRate(r8)) : 100}%`, width: 0, transition: "left 1.4s cubic-bezier(.4,0,.2,1)" }}>
            <div style={{ position: "absolute", left: -6, top: 0, width: 0, height: 0, borderLeft: "6px solid transparent", borderRight: "6px solid transparent", borderTop: `8px solid ${T.ink}` }} />
            <div style={{ position: "absolute", left: -1.5, top: 6, width: 3, height: 24, background: T.ink, borderRadius: 2 }} />
          </div>
          <div className={sans} style={{ position: "absolute", left: 0, right: 0, top: 80, display: "flex", alignItems: "center", gap: 7, fontSize: 13.5, fontWeight: 700, color: T.red.text, opacity: s >= 2 ? 1 : 0, transition: "opacity .5s 1.2s" }}>
            {dot(T.red.edge)}Below the red line: the owner must fix it
          </div>
        </div>
        <div className={sans} style={{ fontSize: 13.5, fontWeight: 700 }}>It answers: is the data good enough?</div>
      </Card>
    </Frame>
  );
}

/* ------------------------------------------------------------------ 17 · ownership and the three lines of defence */

const PRINCIPLES: [string, string][] = [
  ["Identify data elements", "24 CDEs, e.g. Customer ID, MCC, consent"],
  ["Proximity to capture", "Savings balance → Head of Deposits"],
  ["Authority to change", "Head of Cards changes card platform fields"],
  ["Material transformation", "NBA product owner owns the derived flag"],
  ["Resolve ambiguity", "Via the CDO function: FX rate table → Head of Finance"],
  ["Document and hand over", "DMO records owners and overrides"],
];
const ROLES: [string, string, "dark" | "orange" | "peach" | "sand" | "white"][] = [
  ["Leads", "Head of Data / CDO function", "dark"],
  ["Coordinates", "Data Management Office", "dark"],
  ["Accountable", "Business data owners", "orange"],
  ["Responsible", "Business data stewards", "peach"],
  ["Systems", "System owners", "sand"],
  ["Implements", "Technical data stewards", "sand"],
  ["Supplies", "Data providers", "white"],
  ["Uses", "Data consumers", "white"],
  ["Both", "Consumer and provider", "white"],
];
const LINES: [string, string, string][] = [
  ["1st", "Direct responsibility", "Data owners, NBA product owner, stewards, Operations, data engineering, Technology"],
  ["2nd", "Oversight and challenge", "DMO (oversight), independent Risk, Compliance, DPO"],
  ["3rd", "Independent assurance", "Internal Audit, reporting to the Audit Committee"],
];

export function OwnersLines(p: NewProps) {
  const { goId, numOf } = useDeckNav();
  const g = 12;
  const lw = 640;
  const rx = X0 + lw + 22;
  const rw = CW - lw - 22;
  const pw = (lw - 2 * g) / 3;
  const y1 = TOP + 22;
  const ph = 98;
  const y2 = y1 + 2 * ph + g + 12;
  const rh = 78; // role tiles
  const cy = y2 + 20 + rh + 10; // the consent case
  const rwc = (CW - 8 * 8) / 9;
  const bg = { dark: T.ink, orange: T.orange, peach: T.peach, sand: T.sand, white: T.white } as const;
  const cdeN = numOf("new-cde");
  return (
    <Frame p={p}>
      <Label style={{ position: "absolute", left: X0, top: TOP + 2 }}>Six principles for choosing a data owner</Label>
      {PRINCIPLES.map(([h, t], i) => (
        <Card key={h} tone="white" style={{ ...abs(X0 + (i % 3) * (pw + g), y1 + Math.floor(i / 3) * (ph + g), pw, ph), padding: "7px 12px" }}>
          <div style={{ display: "flex", gap: 8, alignItems: "baseline" }}>
            <span className={serif} style={{ fontSize: 21, lineHeight: 1, color: T.orange }}>{i + 1}</span>
            <span className={serif} style={{ fontSize: 16, lineHeight: 1.12 }}>{h}</span>
          </div>
          <div className={sans} style={{ fontSize: 13.5, lineHeight: 1.28, marginTop: 4, color: T.deep }}>{t}</div>
        </Card>
      ))}
      <Label style={{ position: "absolute", left: rx, top: TOP + 2 }}>Three lines of defence</Label>
      {LINES.map(([n, h, who], i) => (
        <div key={n} style={{ ...abs(rx, y1 + i * (2 * ph + g - 2 * 8) / 3 + i * 8, rw, (2 * ph + g - 16) / 3), background: i === 2 ? T.ink : i === 0 ? T.peach : T.sand, color: i === 2 ? T.white : T.ink, borderRadius: 10, padding: "0 14px", boxSizing: "border-box", display: "flex", alignItems: "center", gap: 12 }}>
          <span className={serif} style={{ fontSize: 28, lineHeight: 1, color: T.orange, width: 46, flexShrink: 0 }}>{n}</span>
          <div>
            <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: i === 2 ? T.orange : T.deep }}>{h}</div>
            <div className={sans} style={{ fontSize: 13.5, lineHeight: 1.28, fontWeight: 600, marginTop: 2 }}>{who}</div>
          </div>
        </div>
      ))}
      <Label style={{ position: "absolute", left: X0, top: y2 }}>Stakeholder roles: who does what</Label>
      {ROLES.map(([k, v, tone], i) => {
        const dark = tone === "dark" || tone === "orange";
        return (
          <div key={k} style={{ ...abs(X0 + i * (rwc + 8), y2 + 20, rwc, rh), background: bg[tone], color: dark ? T.white : T.ink, borderRadius: 10, border: tone === "white" ? `1px solid ${T.line}` : "none", padding: "8px 10px", boxSizing: "border-box" }}>
            <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: tone === "orange" ? T.ink : tone === "dark" ? T.orange : T.deep }}>{k}</div>
            <div className={serif} style={{ fontSize: 14.5, lineHeight: 1.15, marginTop: 3 }}>{v}</div>
          </div>
        );
      })}
      {/* the same issue seen by each line: consent withdrawal (report Section 09) */}
      <div className={sans} style={{ ...abs(X0, cy, CW, 52), background: T.peach, borderRadius: 10, borderLeft: `5px solid ${T.orange}`, padding: "0 16px", boxSizing: "border-box", display: "flex", alignItems: "center", gap: 18 }}>
        <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.deep, lineHeight: 1.25, width: 132, flexShrink: 0 }}>The consent case, line by line</span>
        {(
          [
            ["1st", "Marketing is accountable for consent data; Operations and Technology run the consent record, suppression and send-time checks."],
            ["2nd", "The DMO, Risk, Compliance and the DPO challenge."],
            ["3rd", "Internal Audit provides assurance."],
          ] as [string, string][]
        ).map(([n, t], i) => (
          <span key={n} style={{ flex: i === 0 ? 2.6 : 1, fontSize: 13, lineHeight: 1.28, display: "flex", gap: 8, alignItems: "baseline" }}>
            <span className={serif} style={{ fontSize: 17, color: T.orange, flexShrink: 0 }}>{n}</span>
            <span>{t}</span>
          </span>
        ))}
      </div>
      <div className={sans} style={{ ...abs(X0, cy + 52 + 8, CW, 30), background: T.ink, color: T.white, borderRadius: 8, padding: "0 16px", boxSizing: "border-box", display: "flex", alignItems: "center", gap: 12, fontSize: 13.5, lineHeight: 1.25 }}>
        <span style={{ flex: 1 }}>
          <b style={{ color: T.orange }}>Finance</b> owns the FX rate table (RD02), sits on the Data Governance Committee, signs off restated campaign ROI, and uses ROI as a data consumer.
        </span>
        <button type="button" onClick={() => goId("new-cde")} className={sans} style={{ all: "unset", cursor: "pointer", fontSize: 12, fontWeight: 700, lineHeight: "22px", padding: "0 12px", borderRadius: 999, background: T.orange, color: T.white, whiteSpace: "nowrap" }}>Owners per CDE · slide {cdeN || ""} →</button>
      </div>
      <Txt x={X0} y={cy + 52 + 8 + 30 + 6} w={CW} size={12} color={T.muted} italic style={{ textAlign: "right" }}>
        Proposals, not current appointments. External providers (MyInfo, card schemes, Credit Bureau Singapore, Shopee if approved) are not accountable roles: MariBank owners stay accountable.
      </Txt>
    </Frame>
  );
}

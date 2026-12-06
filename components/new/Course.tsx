"use client";

/**
 * The executive flow: slides written for management first (the title is the implication for the bank) and for the course
 * second (the body applies a course concept to MariBank). New here: the executive summary, the merged requirements and
 * domains slide, the merged "how we test" and "what we found" slides, the merged owners and roles slide, and the
 * framework coverage map. Figures come from data/dq.ts and the report; nothing is invented.
 */
import type { CSSProperties, ReactNode } from "react";
import { useDeckNav } from "@/components/deck/Journey";
import { COUNTS, DIMENSIONS, RULES, RULE, resultText } from "@/data/dq";
import { POPULATION, fmtInt, fmtMillions } from "@/data/config";
import { Card, Frame, Gate, Label, STATUS_STYLE, T, X0, CW, abs, type NewProps } from "./ui";
import { Arrow, TOP, Table, Txt } from "./ReportUI";

const sans = "font-sans";
const serif = "font-serif";
const dot = (c: string, s = 9) => <span style={{ width: s, height: s, borderRadius: "50%", background: c, flexShrink: 0, display: "inline-block" }} />;


/* ------------------------------------------------------------------ requirements and domains */

const REQ_Q: [string, string][] = [
  ["Who is the customer?", "Customer ID, NRIC/FIN token, linked accounts"],
  ["Can we contact the customer?", "Marketing consent by channel and purpose"],
  ["Is the customer eligible?", "Date of birth, income, products held, credit standing"],
  ["What are the customer’s needs?", "Transaction amount, currency, MCC, savings balance, in-app views"],
  ["Which offer is appropriate, and on what terms?", "Eligibility flag, offer and campaign ID"],
  ["How effective was the recommendation?", "Campaign ID, treatment/holdout assignment, response outcome"],
];
const DOMAINS: { name: string; src: string; fresh: string; kind: "internal" | "cond" | "support" }[] = [
  { name: "Customer profile and products", src: "CIF, core banking, verified MyInfo data", fresh: "Daily", kind: "internal" },
  { name: "Card transactions and account data", src: "Card platform", fresh: "Near real time", kind: "internal" },
  { name: "Savings balances", src: "Core banking deposit ledger", fresh: "End of day", kind: "internal" },
  { name: "In-app behaviour", src: "App event stream", fresh: "Real time", kind: "internal" },
  { name: "Responses and consent", src: "Consent and campaign platforms", fresh: "Real time", kind: "internal" },
  { name: "Shopee data*", src: "Shopee, via a governed API", fresh: "Daily", kind: "cond" },
  { name: "Reference and external data", src: "Reference data service; Credit Bureau Singapore", fresh: "On release", kind: "support" },
];
const KEDGE = { internal: T.orange, cond: T.amber.edge, support: "#9A8F86" } as const;

export function ReqDomains(p: NewProps) {
  const lw = 520;
  const rx = X0 + lw + 22;
  const rw = CW - lw - 22;
  const y0 = TOP + 28;
  return (
    <Frame p={p}>
      <Label style={{ position: "absolute", left: X0, top: TOP + 2 }}>Business question → data elements</Label>
      <Label style={{ position: "absolute", left: rx, top: TOP + 2 }}>Six data domains, golden source and freshness</Label>
      <Table
        x={X0}
        y={y0}
        w={lw}
        cols={[{ h: "Business question", w: 2.1 }, { h: "Data elements needed", w: 2.6 }]}
        rows={REQ_Q.map(([q, d]) => [<span key="q" className={serif} style={{ fontSize: 15.5, fontWeight: 400, lineHeight: 1.2 }}>{q}</span>, d])}
        fs={13}
        headH={28}
        pad="7px 12px"
        boldFirst={false}
        rowBg={(i) => (i % 2 ? T.white : "#FFFAF6")}
      />
      <Table
        x={rx}
        y={y0}
        w={rw}
        cols={[{ h: "Data domain", w: 2.3 }, { h: "Proposed golden source", w: 2.6 }, { h: "Freshness", w: 1.2 }]}
        rows={DOMAINS.map((d) => [
          <span key="n" className={serif} style={{ fontSize: 15.5, fontWeight: 400, lineHeight: 1.15 }}>{d.name}</span>,
          <span key="s" style={{ fontWeight: 600 }}>{d.src}</span>,
          <span key="f" style={{ fontWeight: 700, color: d.fresh.includes("real") || d.fresh.includes("Real") ? T.deep : T.ink }}>{d.fresh}</span>,
        ])}
        fs={13}
        headH={28}
        pad="6px 12px"
        boldFirst={false}
        rowBg={(i) => (DOMAINS[i].kind === "cond" ? "#FFFBEF" : i % 2 ? T.white : "#FFFAF6")}
        rowStyle={(i) => ({ borderLeft: `5px solid ${KEDGE[DOMAINS[i].kind]}` })}
      />
      <div className={sans} style={{ ...abs(X0, y0 + 28 + 6 * 52 + 24, lw, 62), background: T.ink, color: T.white, borderRadius: 10, padding: "0 18px", display: "flex", alignItems: "center", fontSize: 14.5, lineHeight: 1.35, boxSizing: "border-box" }}>
        Working backwards from business objectives gives the data requirements, and each one needs an owner and a golden source.
      </div>
      <Txt x={rx} y={y0 + 28 + 7 * 44 + 22} w={rw} size={12} color={T.muted} italic style={{ textAlign: "right" }}>
        Golden sources are proposed systems, not MariBank’s actual system names. * Used conditionally, subject to consent and data-sharing arrangements.
      </Txt>
    </Frame>
  );
}


/* ------------------------------------------------------------------ owners and roles */

const OWNERS: [string, string][] = [
  ["Head of Consumer Banking", "Customer ID and identity data"],
  ["Head of Credit Risk", "Income data"],
  ["Head of Marketing", "Consent data, overseen by the DPO"],
  ["NBA product owner", "Derived eligibility flag and engine performance"],
];
const PRINCIPLES: [string, string][] = [
  ["Identify data elements", "24 CDEs, e.g. Customer ID, MCC, consent"],
  ["Proximity to capture", "Savings balance → Head of Deposits"],
  ["Authority to change", "Head of Cards changes card platform fields"],
  ["Material transformation", "NBA product owner owns the derived flag"],
  ["Resolve ambiguity", "Via the CDO function: FX rate table → Head of Finance"],
  ["Document and hand over", "DMO records owners and overrides"],
];
const ROLES9: [string, string, string][] = [
  ["Leads", "Head of Data / CDO function", "dark"],
  ["Coordinates", "Data Management Office", "dark"],
  ["Accountable", "Business data owners", "orange"],
  ["Responsible", "Business data stewards", "peach"],
  ["Systems", "System owners", "sand"],
  ["Implements", "Technical data stewards", "sand"],
  ["Supplies", "Data providers", "white"],
  ["Uses", "Data consumers", "white"],
];
const LINES3: [string, string, string][] = [
  ["1st", "Direct responsibility", "Data owners, NBA product owner, stewards, Operations, Technology"],
  ["2nd", "Oversight and challenge", "DMO (oversight), independent Risk, Compliance, DPO"],
  ["3rd", "Independent assurance", "Internal Audit, reporting to the Audit Committee"],
];


/* ------------------------------------------------------------------ framework coverage map */

type Item = { t: string; to?: string; note?: string };
const MAP_STRATEGY: Item[] = [{ t: "Vision", to: "p6" }, { t: "Monetisation", to: "p7" }];
const MAP_GOV: Item[] = [{ t: "Critical data elements", to: "new-cde" }, { t: "Data dictionary", to: "new-app-docs" }, { t: "Data documentation", to: "new-app-docs" }];
const MAP_ARCH: Item[] = [{ t: "Golden sources", to: "new-arch" }, { t: "Metadata", to: "new-app-lineage" }, { t: "Reference and master data", to: "new-app-crd" }];
const MAP_DQ: Item[] = [{ t: "Data controls", to: "new-rules" }, { t: "DQ monitoring and reporting", to: "new-rules" }, { t: "Data remediation", to: "new-fix" }];
const MAP_ILM: Item[] = [
  { t: "Data acquisition", to: "new-gaps" },
  { t: "Data security", to: "new-app-policies" },
  { t: "Data usage and access", to: "new-app-policies" },
  { t: "EUC management", to: "new-12" },
  { t: "Data retention", to: "new-app-docs" },
  { t: "Data sharing", to: "new-app-shopee" },
];
const MAP_TOOLS: Item[] = [{ t: "Data management tools" }, { t: "Data quality tools" }];
const MAP_CULTURE: Item[] = [{ t: "Regular training", to: "new-culture" }, { t: "Ongoing communications", to: "new-culture" }, { t: "Responsible use of data", to: "new-app-policies" }, { t: "Continuous improvement", to: "new-culture" }];
const MAP_FRAME: Item[] = [{ t: "Data office and decision rights", to: "new-gov-lead" }, { t: "Eight policy areas", to: "new-app-policies" }, { t: "Owners and stakeholders", to: "new-owners-roles" }, { t: "Three lines of defence", to: "new-lines" }];

/** Items with no slide of their own are listed here, so the claim of full coverage is checked, not assumed. */
export const MAP_UNCOVERED = [...MAP_TOOLS].map((i) => i.t);

export function CoverageMap(p: NewProps) {
  const { goId, numOf } = useDeckNav();
  const g = 10;
  const colW = (CW - 3 * g) / 4;
  const item = (it: Item, key: string, style?: CSSProperties) => {
    const n = it.to ? numOf(it.to) : 0;
    const linked = !!it.to && n > 0;
    return (
      <button
        key={key}
        type="button"
        disabled={!linked}
        onClick={() => it.to && goId(it.to, true)}
        className={sans}
        style={{ all: "unset", boxSizing: "border-box", cursor: linked ? "pointer" : "default", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, fontSize: 13.5, fontWeight: 600, lineHeight: 1.2, padding: "0 10px", minHeight: 30, borderRadius: 8, background: linked ? T.white : "transparent", border: linked ? `1px solid ${T.line}` : `1.5px dashed ${T.muted}`, color: T.ink, ...style }}
      >
        <span>{it.t}</span>
        <span style={{ fontSize: 12, fontWeight: 700, color: linked ? T.deep : T.muted, background: linked ? T.peach : "transparent", borderRadius: 999, padding: "0 7px", lineHeight: "18px", whiteSpace: "nowrap" }}>{linked ? n : "no slide"}</span>
      </button>
    );
  };
  const block = (title: string, items: Item[], x: number, y: number, w: number, h: number, cols = 1, dark = false) => (
    <div style={{ ...abs(x, y, w, h), background: dark ? T.ink : T.cream, color: dark ? T.white : T.ink, borderRadius: 12, padding: "10px 12px", boxSizing: "border-box", borderTop: `4px solid ${T.orange}` }}>
      <div className={serif} style={{ fontSize: 17, lineHeight: 1.1, color: dark ? T.white : T.ink }}>{title}</div>
      <div style={{ display: "grid", gridTemplateColumns: `repeat(${cols}, 1fr)`, gap: 5, marginTop: 7 }}>{items.map((it, i) => item(it, title + i, dark ? { background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.25)", color: T.white } : undefined))}</div>
    </div>
  );
  const yRoof = TOP + 2;
  const hRoof = 76;
  const yCols = yRoof + hRoof + g;
  const hCols = 150;
  const yIlm = yCols + hCols + g;
  const hIlm = 74;
  const yBase = yIlm + hIlm + g;
  const hBase = 74;
  return (
    <Frame p={p}>
      {block("Data governance framework and policies", MAP_FRAME, X0, yRoof, CW, hRoof, 4, true)}
      {block("Data strategy", MAP_STRATEGY, X0, yCols, colW, hCols)}
      {block("Data governance", MAP_GOV, X0 + (colW + g), yCols, colW, hCols)}
      {block("Data architecture", MAP_ARCH, X0 + 2 * (colW + g), yCols, colW, hCols)}
      {block("Data quality", MAP_DQ, X0 + 3 * (colW + g), yCols, colW, hCols)}
      {block("Information lifecycle management", MAP_ILM, X0, yIlm, CW, hIlm, 6)}
      {block("Systems, tools and technology", MAP_TOOLS, X0, yBase, colW + g + colW * 0.6, hBase, 2)}
      {block("Data management and data culture", MAP_CULTURE, X0 + colW * 1.6 + 2 * g, yBase, CW - colW * 1.6 - 2 * g, hBase, 4)}
      <div className={sans} style={{ ...abs(X0, yBase + hBase + 10, CW, 36), background: T.ink, color: T.white, borderRadius: 8, padding: "0 16px", boxSizing: "border-box", display: "flex", alignItems: "center", fontSize: 13.5, lineHeight: 1.25 }}>
        Maturity is assessed periodically against DCAM, without presuming a score; federation follows demonstrated maturity.
      </div>
      <Txt x={X0} y={yBase + hBase + 50} w={CW} size={12} color={T.muted} italic style={{ textAlign: "right" }}>
        Each box opens the slide that covers it. Dashed boxes have no slide of their own: the report’s technology requirements cover them.
      </Txt>
    </Frame>
  );
}

/* ------------------------------------------------------------------ 7 · the data journey (report Section 03) */

type JItem = [string, string];
const J_STRATEGY: JItem[] = [["Data monetisation (IWS)", "p6"], ["Data valuation", "p7"]];
const J_NEED: JItem[] = [
  ["Data requirements", "new-reqdom"],
  ["Gap assessment", "new-gaps"],
  ["CDEs", "new-cde"],
  ["Data documentation", "new-app-docs"],
  ["Data lifecycle", "new-app-docs"],
  ["Architecture and lineage", "new-arch"],
];
const J_GOOD: JItem[] = [
  ["Data profiling", "new-dqmethod"],
  ["DQ rules and thresholds", "new-rules"],
  ["Measurement and reporting", "new-rules"],
  ["Root cause analysis", "new-issues"],
  ["Remediation and prevention", "new-fix"],
];
const J_CONTROL: JItem[] = [["DCAM", "new-map"], ["Data policies", "new-app-policies"], ["Data culture", "new-culture"]];
const J_PEOPLE: JItem[] = [["Data Management Office", "new-gov-lead"], ["Data owners and stakeholders", "new-owners-roles"], ["Three lines of defence", "new-lines"]];

export function JourneyApproach(p: NewProps) {
  const { goId, numOf } = useDeckNav();
  const gw = 30;
  const govW = 340;
  const cw = (CW - govW - 20 - 2 * gw) / 3;
  const y0 = TOP + 6;
  const h = 392;
  const link = (it: JItem, dark = false) => {
    const n = numOf(it[1]);
    return (
      <button
        key={it[0]}
        type="button"
        onClick={() => goId(it[1])}
        className={sans}
        style={{ all: "unset", boxSizing: "border-box", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, minHeight: 40, padding: "0 10px", borderRadius: 8, background: dark ? "rgba(255,255,255,0.1)" : T.white, border: dark ? "1px solid rgba(255,255,255,0.25)" : `1px solid ${T.line}`, color: dark ? T.white : T.ink, fontSize: 15, fontWeight: 600, lineHeight: 1.2 }}
      >
        <span>{it[0]}</span>
        <span style={{ fontSize: 12, fontWeight: 700, color: T.deep, background: T.peach, borderRadius: 999, padding: "0 7px", lineHeight: "18px" }}>{n || ""}</span>
      </button>
    );
  };
  const steps: { n: number; head: string; ref: string; items: JItem[] }[] = [
    { n: 1, head: "Data strategy", ref: "Report Section 02", items: J_STRATEGY },
    { n: 2, head: "What data do I need?", ref: "Sections 04 to 06 · steps 1 to 5", items: J_NEED },
    { n: 3, head: "Is it good enough?", ref: "Sections 07 and 08 · steps 6 and 7", items: J_GOOD },
  ];
  const gx = X0 + 3 * cw + 2 * gw + 20;
  return (
    <Frame p={p}>
      {steps.map((s, i) => {
        const x = X0 + i * (cw + gw);
        return (
          <div key={s.head}>
            <div style={{ ...abs(x, y0, cw, h), background: T.cream, borderRadius: 12, borderTop: `5px solid ${T.orange}`, padding: "12px 14px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <span className={serif} style={{ fontSize: 30, lineHeight: 1, color: T.orange }}>{s.n}</span>
                <span className={serif} style={{ fontSize: 21, lineHeight: 1.1 }}>{s.head}</span>
              </div>
              <div className={sans} style={{ fontSize: 12.5, color: T.muted, marginTop: 4 }}>{s.ref}</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 14 }}>{s.items.map((it) => link(it))}</div>
            </div>
            {i < 2 && <Arrow style={{ position: "absolute", left: x + cw + 4, top: y0 + 180, fontSize: 24 }} />}
          </div>
        );
      })}
      <div style={{ ...abs(gx, y0, govW, h), background: T.ink, color: T.white, borderRadius: 12, padding: "12px 14px", boxSizing: "border-box" }}>
        <Label color={T.orange}>Governed throughout</Label>
        <div className={serif} style={{ fontSize: 19, lineHeight: 1.1, marginTop: 8 }}>How do I control it?</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 9 }}>{J_CONTROL.map((it) => link(it, true))}</div>
        <div className={serif} style={{ fontSize: 19, lineHeight: 1.1, marginTop: 20 }}>Who will perform the controls?</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 9 }}>{J_PEOPLE.map((it) => link(it, true))}</div>
      </div>
      <Txt x={X0} y={y0 + h + 18} w={CW} size={14} color={T.ink}>
        <b>Daniel</b>, one MariBank customer, appears in our examples. Each box above opens the slide that covers it (the number is the slide).
      </Txt>
    </Frame>
  );
}

/* ------------------------------------------------------------------ 13 · data profiling (report Section 07, Figure 6, Table 6) */

const STEP_SUB: [string, string][] = [
  ["Profiling", "Nulls, duplicates, defaults, outliers"],
  ["Classification", "Identifiers, dates, amounts, reference data"],
  ["Rule design", "Business and technical rules"],
  ["Thresholds", "By business need and risk"],
  ["Measurement", "Pass rates and failures"],
  ["Reporting", "Dashboard; issues flagged"],
];
const PROFILE_ROWS: [string, string, string, string, string][] = [
  ["Customer ID (C01)", "Identifier", "Several IDs per NRIC/FIN token", "Uniqueness", "R1 (T): one ID per token"],
  ["Date of birth (C03)", "Date", "Default dates; mixed precision", "Conformity", "R7 (T): format; defaults flagged"],
  ["Annual income (C04)", "Amount", "Missing; 0 or 99,999 placeholders", "Completeness", "R8 (B): present for offer population"],
  ["Consent time (C10)", "Date/time", "Lag from withdrawal to update", "Timeliness", "R11 (B): updated within 24 hours"],
  ["MCC (C18)", "External reference", "Valid codes not in category map", "Coverage", "R19 (B): every valid MCC mapped"],
  ["Event ID (C20)", "Identifier", "Duplicate event IDs", "Uniqueness", "R26 (T): each event ID stored once"],
];

export function Profiling(p: NewProps) {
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
      <Label style={{ position: "absolute", left: X0, top: TOP + 68 }}>Six data quality assessment steps: profiling comes first</Label>
      {STEP_SUB.map(([h, t], i) => {
        const x = X0 + i * (sw + sg);
        const first = i === 0;
        return (
          <div key={h}>
            <div style={{ ...abs(x, TOP + 90, sw, 80), background: first ? T.orange : T.cream, color: first ? T.white : T.ink, borderRadius: 12, border: first ? "none" : `1px solid ${T.line}`, padding: "9px 12px", boxSizing: "border-box" }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 7 }}>
                <span className={serif} style={{ fontSize: 22, lineHeight: 1, color: first ? T.white : T.orange }}>{i + 1}</span>
                <span className={sans} style={{ fontSize: 14.5, fontWeight: 700 }}>{h}</span>
              </div>
              <div className={sans} style={{ fontSize: 12.5, lineHeight: 1.25, marginTop: 5, color: first ? T.white : T.muted }}>{t}</div>
            </div>
            {i < 5 && <Arrow style={{ position: "absolute", left: x + sw + 1, top: TOP + 118, fontSize: 16 }} />}
          </div>
        );
      })}
      <Label style={{ position: "absolute", left: X0, top: TOP + 186 }}>From profiling to rule design: what we looked for, and the rule it led to</Label>
      <Table
        x={X0}
        y={TOP + 208}
        w={CW}
        cols={[{ h: "CDE", w: 2 }, { h: "Data type", w: 1.5 }, { h: "Profiling consideration", w: 3 }, { h: "Dimension", w: 1.5 }, { h: "Proposed DQ rule", w: 3 }]}
        rows={PROFILE_ROWS}
        fs={14}
        headH={28}
        pad="9px 12px"
        rowBg={(i) => (i % 2 ? T.white : "#FFFAF6")}
      />
      <Txt x={X0} y={TOP + 208 + 28 + 6 * 41 + 10} w={CW} size={12} color={T.muted} italic style={{ textAlign: "right" }}>
        Profiling considerations are warning signs to investigate. B: business rule; T: technical rule.
      </Txt>
    </Frame>
  );
}

/* ------------------------------------------------------------------ 14 · rules, thresholds and results (report Section 07) */

export function RulesThresholds(p: NewProps) {
  const r12 = RULE("R12");
  const dimCounts = DIMENSIONS.map((d) => [d, RULES.filter((r) => r.dim === d).length] as const).sort((a, b) => b[1] - a[1]);
  const max = dimCounts[0][1];
  const tiles: [string, string, "ink" | "green" | "amber" | "red"][] = [
    [String(COUNTS.rules), "rules tested", "ink"],
    [String(COUNTS.green), "green", "green"],
    [String(COUNTS.amber), "amber", "amber"],
    [String(COUNTS.red), "red", "red"],
  ];
  const y3 = TOP + 78;
  const h3 = 296;
  const bw = 470;
  const rx = X0 + bw + 16;
  const hw = (CW - bw - 16 - 12) / 2;
  const col = (i: number) => rx + i * (hw + 12);
  return (
    <Frame p={p}>
      {tiles.map(([big, t, tone], i) => {
        const c = tone === "ink" ? { bg: T.ink, fg: T.white, edge: T.ink } : { bg: STATUS_STYLE[tone].bg, fg: STATUS_STYLE[tone].text, edge: STATUS_STYLE[tone].edge };
        return (
          <div key={t} style={{ ...abs(X0 + i * 160, TOP + 2, 150, 52), background: c.bg, color: c.fg, border: `1.5px solid ${c.edge}`, borderRadius: 12, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
            <span className={serif} style={{ fontSize: 30, lineHeight: 1 }}>{big}</span>
            <span className={sans} style={{ fontSize: 14, fontWeight: 700 }}>{t}</span>
          </div>
        );
      })}
      <div className={sans} style={{ ...abs(X0 + 4 * 160 + 12, TOP + 2, CW - 4 * 160 - 12, 52), display: "flex", flexDirection: "column", justifyContent: "center", fontSize: 14, lineHeight: 1.35 }}>
        <span><b>Consent ranks first</b> among the {COUNTS.red} red rules, because of what it costs the customer, not how often it fails.</span>
        <span style={{ color: T.muted, fontSize: 12.5 }}>Simulated scenario, 1–30 November 2026, not MariBank data.</span>
      </div>

      <Card tone="white" style={{ ...abs(X0, y3, bw, h3), padding: "12px 18px" }}>
        <Label>{COUNTS.rules} rules across seven dimensions</Label>
        <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 4 }}>
          {dimCounts.map(([d, n]) => (
            <div key={d} style={{ display: "flex", alignItems: "center", gap: 10, height: 24 }}>
              <span className={sans} style={{ width: 96, fontSize: 13, fontWeight: 600 }}>{d}</span>
              <span style={{ height: 16, width: `${(n / max) * 250}px`, background: T.orange, borderRadius: "0 6px 6px 0" }} />
              <span className={serif} style={{ fontSize: 17, lineHeight: 1, color: T.deep }}>{n}</span>
            </div>
          ))}
        </div>
        <div className={sans} style={{ fontSize: 13.5, lineHeight: 1.4, marginTop: 12, paddingTop: 10, borderTop: `1px solid ${T.line}` }}>
          <b>Covering all 24 CDEs.</b> Accuracy has the most rules because many Tier 1 decisions rest on checking a value against its evidence.
        </div>
      </Card>

      <Label style={{ position: "absolute", left: rx, top: y3 - 2 }}>Data control vs DQ threshold: the consent example</Label>
      <Card tone="white" style={{ ...abs(col(0), y3 + 22, hw, h3 - 22), padding: "12px 16px", borderTop: `4px solid ${T.ink}`, display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Gate n={2} size={24} />
          <div className={serif} style={{ fontSize: 20, lineHeight: 1.1 }}>Data control</div>
        </div>
        <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.deep, marginTop: 8 }}>Preventive</div>
        <div className={sans} style={{ fontSize: 14, lineHeight: 1.38, marginTop: 4 }}>Stops the bad record. If consent is not confirmed at Gate 2, no offer is sent.</div>
        <div className={sans} style={{ fontSize: 13.5, lineHeight: 1.38, marginTop: 10, background: T.cream, borderRadius: 8, padding: "8px 10px" }}>
          Consent platform says <b>opted out</b>; the engine’s copy still says <b>opted in</b>. The record is held until the copies match.
        </div>
        <div className={sans} style={{ fontSize: 13.5, fontWeight: 700, color: T.red.text, marginTop: "auto" }}>Result: 7 prompts to 5 customers slipped through</div>
      </Card>
      <Card tone="white" style={{ ...abs(col(1), y3 + 22, hw, h3 - 22), padding: "12px 16px", borderTop: `4px solid ${T.orange}`, display: "flex", flexDirection: "column" }}>
        <div className={serif} style={{ fontSize: 20, lineHeight: 1.1, minHeight: 26, display: "flex", alignItems: "center" }}>DQ threshold</div>
        <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.deep, marginTop: 8 }}>Detective</div>
        <div className={sans} style={{ fontSize: 14, lineHeight: 1.38, marginTop: 4 }}>Shows whether the data is fit for use, against a line agreed with the data owner.</div>
        <div className={sans} style={{ fontSize: 13.5, lineHeight: 1.38, marginTop: 10, background: T.cream, borderRadius: 8, padding: "8px 10px" }}>
          Consent copy match: <b>{resultText(r12)}</b> ({r12.failed} of {fmtInt(r12.assessed)} failed). The line is 100%, so any shortfall is red.
        </div>
        <div className={sans} style={{ fontSize: 13.5, fontWeight: 700, color: T.red.text, marginTop: "auto", display: "flex", alignItems: "center", gap: 7 }}>
          {dot(T.red.edge)}Red: the owner remediates
        </div>
      </Card>

      <div style={{ ...abs(X0, y3 + h3 + 12, CW, 46), background: T.ink, color: T.white, borderRadius: 10, padding: "0 22px", boxSizing: "border-box", display: "flex", alignItems: "center", gap: 18 }}>
        <Label color={T.orange} style={{ whiteSpace: "nowrap" }}>Why consent ranks first</Label>
        <span className={serif} style={{ fontSize: 16, fontStyle: "italic", lineHeight: 1.25 }}>
          The send check passes 99.9995%, yet 7 prompts reached 5 opted-out customers: a failure rate cannot show how much a failure matters.
        </span>
      </div>
    </Frame>
  );
}

/* ------------------------------------------------------------------ 15 · pitfalls and root causes (report Section 08) */

const ISSUE_ROWS: { n: number; issue: string; failed: string; pass: string; contained: boolean; impact: string }[] = [
  { n: 1, issue: "Consent withdrawal", failed: "18 delayed requests; 7 prompts to 5 customers", pass: "99.40% · 99.9995%", contained: false, impact: "Potentially unauthorised outreach" },
  { n: 2, issue: "Duplicate response events", failed: "11,700 event records", pass: "98.70%", contained: false, impact: "Distorted ROI and model feedback" },
  { n: 3, issue: "Unmapped MCCs", failed: "34,661 transactions", pass: "97.10%", contained: true, impact: "Missed cross-selling" },
  { n: 4, issue: "Consent copies", failed: "640 combinations", pass: "99.98%", contained: true, impact: "Recommendations suppressed" },
  { n: 5, issue: "Missing income", failed: "1,200 customers", pass: "97.60%", contained: true, impact: "Eligible customers excluded" },
];
const CAUSE_CATS: { name: string; text: string; hit: boolean }[] = [
  { name: "Manual data entry", text: "One amber rule only: birth dates keyed as 1 January.", hit: true },
  { name: "External parties", text: "None: the scheme’s codes were valid.", hit: false },
  { name: "Program logic or transformation", text: "Code map not updated (3), no send-time check (1), events reprocessed (2), intraday changes missed (4).", hit: true },
  { name: "Data operations", text: "Nightly batch (1), app release (2), daily sync (4).", hit: true },
  { name: "End-user computing", text: "None; critical spreadsheets still need controls.", hit: false },
];

export function PitfallsRoot(p: NewProps) {
  const tw = 700;
  const rx = X0 + tw + 20;
  const rw = CW - tw - 20;
  const ty = TOP + 22;
  const chain: [string, string][] = [
    ["Data quality defect", "New merchant codes are not added to the category map."],
    ["Customer data", "Travel spend drops out of the spending profile."],
    ["Next best action engine", "A suitable card offer may be missed."],
    ["Business consequence", "Missed cross-selling, inaccurate segments, weaker insights."],
  ];
  const chH = 52;
  const chG = 12;
  const cg = 10;
  const cw = (CW - 4 * cg) / 5;
  const cy = TOP + 326;
  return (
    <Frame p={p}>
      <Label style={{ position: "absolute", left: X0, top: TOP + 2 }}>Five issues, ranked by consequence, not by count</Label>
      <Table
        x={X0}
        y={ty}
        w={tw}
        cols={[{ h: "Issue and what it causes", w: 3.1 }, { h: "What failed", w: 2.2 }, { h: "Pass rate", w: 1.3 }, { h: "Contained?", w: 1.75 }]}
        rows={ISSUE_ROWS.map((i) => [
          <div key="i" style={{ display: "flex", gap: 10, alignItems: "baseline" }}>
            <span className={serif} style={{ fontSize: 20, lineHeight: 1, color: T.orange }}>{i.n}</span>
            <span>
              <span className={serif} style={{ fontSize: 16, lineHeight: 1.1, fontWeight: 400 }}>{i.issue}</span>
              <br />
              <span style={{ fontSize: 12.5, color: T.muted }}>{i.impact}</span>
            </span>
          </div>,
          i.failed,
          i.pass,
          <div key="c" style={{ display: "flex", alignItems: "center", gap: 7, fontWeight: 700, color: i.contained ? T.green.text : T.red.text }}>
            {dot(i.contained ? T.green.edge : T.red.edge)}
            {i.contained ? "Contained" : "Not contained"}
          </div>,
        ])}
        fs={13}
        headH={26}
        pad="5px 12px"
        boldFirst={false}
        rowBg={(i) => (i % 2 ? T.white : "#FFFAF6")}
        rowStyle={() => ({ minHeight: 46 })}
      />
      <Label style={{ position: "absolute", left: rx, top: TOP + 2 }}>Defect to business consequence: unmapped MCCs</Label>
      {chain.map(([h, t], i) => {
        const y = ty + i * (chH + chG);
        const last = i === 3;
        return (
          <div key={h}>
            <div style={{ ...abs(rx, y, rw, chH), background: last ? T.ink : T.cream, color: last ? T.white : T.ink, borderRadius: 10, borderLeft: `5px solid ${T.orange}`, padding: "5px 14px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: last ? T.orange : T.deep }}>{h}</div>
              <div className={sans} style={{ fontSize: 13, lineHeight: 1.25, marginTop: 1 }}>{t}</div>
            </div>
            {i < 3 && <Arrow style={{ position: "absolute", left: rx + 18, top: y + chH - 2, fontSize: 16, transform: "rotate(90deg)", lineHeight: 1 }} />}
          </div>
        );
      })}
      <Label style={{ position: "absolute", left: X0, top: cy - 22 }}>Root-cause verdict: five categories, tested against the evidence</Label>
      {CAUSE_CATS.map((c, i) => (
        <div key={c.name} style={{ ...abs(X0 + i * (cw + cg), cy, cw, 116), background: c.hit ? T.peach : "transparent", border: c.hit ? "none" : `1.5px dashed ${T.muted}`, borderTop: c.hit ? `4px solid ${T.orange}` : undefined, borderRadius: 10, padding: "8px 12px", boxSizing: "border-box" }}>
          <div className={serif} style={{ fontSize: 15, lineHeight: 1.12 }}>{c.name}</div>
          <div className={sans} style={{ fontSize: 12.5, lineHeight: 1.3, marginTop: 5, color: c.hit ? T.ink : T.muted }}>{c.text}</div>
        </div>
      ))}
      <div className={serif} style={{ ...abs(X0, cy + 122, CW, 28), background: T.ink, color: T.white, borderRadius: 8, padding: "0 20px", boxSizing: "border-box", display: "flex", alignItems: "center", fontSize: 15, fontStyle: "italic" }}>
        Most causes are program logic and data operations. A cause stays a hypothesis until the data proves it.
      </div>
    </Frame>
  );
}

/* ------------------------------------------------------------------ 21 · owners, principles and roles (report Section 09) */

export function Stakeholders(p: NewProps) {
  const g = 12;
  const ow = (CW - 3 * g) / 4;
  const lw = 640;
  const rx = X0 + lw + 22;
  const rw = CW - lw - 22;
  const pw = (lw - 2 * g) / 3;
  const rwc = (rw - 2 * 8) / 3;
  const y1 = TOP + 24;
  const y2 = y1 + 74 + 22;
  const bg = { dark: T.ink, orange: T.orange, peach: T.peach, sand: T.sand, white: T.white } as const;
  const roles: [string, string, string][] = [...ROLES9, ["Both", "Consumer and provider", "white"]];
  return (
    <Frame p={p}>
      <Label style={{ position: "absolute", left: X0, top: TOP + 2 }}>Proposed owners, matched to the CDE register</Label>
      {OWNERS.map(([h, t], i) => {
        const dark = i === 3;
        return (
          <div key={h} style={{ ...abs(X0 + i * (ow + g), y1, ow, 74), background: dark ? T.ink : T.peach, color: dark ? T.white : T.ink, borderRadius: 10, borderLeft: `5px solid ${T.orange}`, padding: "0 14px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div className={serif} style={{ fontSize: 18, lineHeight: 1.1 }}>{h}</div>
            <div className={sans} style={{ fontSize: 13.5, lineHeight: 1.25, marginTop: 3, color: dark ? "rgba(255,255,255,0.9)" : T.deep }}>{t}</div>
          </div>
        );
      })}
      <Label style={{ position: "absolute", left: X0, top: y2 }}>Six principles for choosing a data owner</Label>
      {PRINCIPLES.map(([h, t], i) => (
        <Card key={h} tone="white" style={{ ...abs(X0 + (i % 3) * (pw + g), y2 + 24 + Math.floor(i / 3) * (110 + g), pw, 110), padding: "10px 12px" }}>
          <div style={{ display: "flex", gap: 8, alignItems: "baseline" }}>
            <span className={serif} style={{ fontSize: 22, lineHeight: 1, color: T.orange }}>{i + 1}</span>
            <span className={serif} style={{ fontSize: 16.5, lineHeight: 1.12 }}>{h}</span>
          </div>
          <div className={sans} style={{ fontSize: 13.5, lineHeight: 1.32, marginTop: 6, color: T.deep }}>{t}</div>
        </Card>
      ))}
      <Label style={{ position: "absolute", left: rx, top: y2 }}>Stakeholder roles: who does what</Label>
      {roles.map(([k, v, tone], i) => {
        const dark = tone === "dark" || tone === "orange";
        return (
          <div key={k} style={{ ...abs(rx + (i % 3) * (rwc + 8), y2 + 24 + Math.floor(i / 3) * (76 + 8), rwc, 76), background: bg[tone as keyof typeof bg], color: dark ? T.white : T.ink, borderRadius: 10, border: tone === "white" ? `1px solid ${T.line}` : "none", padding: "8px 10px", boxSizing: "border-box" }}>
            <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: tone === "orange" ? T.ink : tone === "dark" ? T.orange : T.deep }}>{k}</div>
            <div className={serif} style={{ fontSize: 14.5, lineHeight: 1.15, marginTop: 3 }}>{v}</div>
          </div>
        );
      })}
      <Txt x={X0} y={y2 + 24 + 2 * 110 + g + 14} w={CW} size={12} color={T.muted} italic style={{ textAlign: "right" }}>
        Proposals, not current appointments. External providers (MyInfo, card schemes, Credit Bureau Singapore, Shopee if approved) are not accountable roles: MariBank owners stay accountable. Owners set requirements and acceptable quality; stewards apply standards and run checks.
      </Txt>
    </Frame>
  );
}

/* ------------------------------------------------------------------ 22 · three lines of defence (report Section 09, Table 10) */

const LINE_COLS: { n: string; head: string; who: string; does: string; case_: string; tone: "peach" | "sand" | "dark" }[] = [
  { n: "1st", head: "Direct responsibility", who: "Data owners, NBA product owner, stewards, Operations, data engineering, Technology", does: "Operate controls, monitor DQ, resolve defects, manage their risks", case_: "Marketing is accountable for consent data. Operations and Technology run the consent record, suppression and send-time checks.", tone: "peach" },
  { n: "2nd", head: "Oversight and challenge", who: "DMO in its oversight capacity, independent Risk, Compliance, DPO", does: "Set standards, review adherence, challenge, oversee remediation", case_: "The DMO, Risk, Compliance and the DPO challenge. DMO operations stay separate from its oversight.", tone: "sand" },
  { n: "3rd", head: "Independent assurance", who: "Internal Audit, reporting to the Audit Committee", does: "Assess governance and control effectiveness", case_: "Internal Audit provides assurance that the consent controls work.", tone: "dark" },
];

export function ThreeLines(p: NewProps) {
  const g = 14;
  const w = (CW - 2 * g) / 3;
  const y0 = TOP + 6;
  const h = 306;
  return (
    <Frame p={p}>
      {LINE_COLS.map((l, i) => {
        const dark = l.tone === "dark";
        return (
          <div key={l.n} style={{ ...abs(X0 + i * (w + g), y0, w, h), borderRadius: 12, overflow: "hidden", border: `1px solid ${T.line}`, background: T.white, boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
            <div style={{ background: dark ? T.ink : l.tone === "peach" ? T.peach : T.sand, color: dark ? T.white : T.ink, padding: "10px 16px", display: "flex", gap: 12, alignItems: "center" }}>
              <span className={serif} style={{ fontSize: 34, lineHeight: 1, color: T.orange }}>{l.n}</span>
              <span className={sans} style={{ fontSize: 12.5, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: dark ? T.orange : T.deep }}>{l.head}</span>
            </div>
            <div style={{ padding: "10px 16px", flex: 1, display: "flex", flexDirection: "column" }}>
              <Label color={T.muted}>Who at MariBank (proposed)</Label>
              <div className={sans} style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.3, marginTop: 3 }}>{l.who}</div>
              <Label color={T.muted} style={{ marginTop: 8 }}>Responsibility</Label>
              <div className={sans} style={{ fontSize: 13.5, lineHeight: 1.3, marginTop: 3 }}>{l.does}</div>
              <div className={sans} style={{ marginTop: "auto", background: T.cream, borderLeft: `4px solid ${T.orange}`, borderRadius: 6, padding: "7px 10px", fontSize: 13.5, lineHeight: 1.3 }}>
                <b style={{ color: T.deep }}>In the consent withdrawal case: </b>{l.case_}
              </div>
            </div>
          </div>
        );
      })}
      <div style={{ ...abs(X0, y0 + h + 14, CW, 92), background: T.ink, color: T.white, borderRadius: 12, padding: "0 24px", boxSizing: "border-box", display: "flex", alignItems: "center", gap: 20 }}>
        <Label color={T.orange} style={{ whiteSpace: "nowrap" }}>Human in the loop</Label>
        <div className={sans} style={{ fontSize: 14.5, lineHeight: 1.4 }}>
          The engine recommends, but people stay accountable. Marketing, Credit Risk and Compliance approve the offers, eligibility rules and frequency caps; each approved rule set is versioned, and only pre-approved offers are delivered. Risk validates and challenges the engine independently, and staff review exceptions, complaints, model drift and rule changes.
        </div>
      </div>
    </Frame>
  );
}

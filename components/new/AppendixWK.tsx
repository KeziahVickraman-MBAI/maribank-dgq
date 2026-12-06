"use client";

/**
 * Appendix R and S, from Wee Khee's enhanced backup slides: the pitfalls and root causes of all 12 red and amber rules, and
 * the remediation plan for the five priority issues. Figures are the hypothetical assessment's (slide 14); causes are
 * hypotheses until the data owner confirms them.
 */
import type { ReactNode } from "react";
import { Frame, T, X0, CW, abs, type NewProps } from "./ui";

const sans = "font-sans";
const serif = "font-serif";
const Y0 = 128; // content starts under a one-line appendix title

function Sub({ children }: { children: ReactNode }) {
  return <div className={sans} style={{ ...abs(X0, Y0, CW, 16), fontSize: 12, color: T.muted, whiteSpace: "nowrap" }}>{children}</div>;
}

const head = { fontSize: 11, fontWeight: 700, letterSpacing: "0.04em", color: T.deep, lineHeight: 1.2 } as const;

/* ------------------------------------------------------------------ R · pitfalls and root causes of all 12 rules */

type RC = { issue?: string; amber?: boolean; rule: string; cde: string; found: string; harm: string; contained: boolean; cause: string; cat: string };
const ROWS: RC[] = [
  { issue: "1  Consent withdrawal", rule: "R11 Consent timing", cde: "C10 Consent effective time", found: "18 of 3,000 withdrawals late · 99.40% vs 100%", harm: "Unauthorised outreach; regulatory consequences", contained: false, cause: "Nightly unsubscribe batch", cat: "4 Data operations" },
  { issue: "", rule: "R33 Prompts after withdrawal", cde: "C10, C23 Prompt dispatch time", found: "7 prompts to 5 customers · 99.9995% vs 100%", harm: "Each failure can reach a customer", contained: false, cause: "No authoritative send-time check", cat: "3 Program logic" },
  { issue: "2  Duplicate response events", rule: "R26 Event uniqueness", cde: "C20 Response event ID", found: "11,700 of 900,000 events twice · 98.70% vs 99.9%", harm: "Distorted campaign ROI and model feedback", contained: false, cause: "Reprocessing after a timeout; app release", cat: "3 and 4 (shared)" },
  { issue: "3  Unmapped MCCs", rule: "R19 MCC coverage", cde: "C18 Merchant category code; map RD01", found: "34,661 of 1.2 million transactions · 97.10% vs 99.5%", harm: "Missed cross-selling opportunities", contained: true, cause: "New scheme codes not added to our map", cat: "3 Program logic" },
  { issue: "4  Inconsistent consent copies", rule: "R12 Consent consistency", cde: "C07 Consent permission", found: "640 of 4 million records differ · 99.98% vs 100%", harm: "Appropriate offers suppressed", contained: true, cause: "Feature store copies consent once a day", cat: "3 and 4 (shared)" },
  { issue: "5  Missing income", rule: "R8 Income completeness", cde: "C04 Annual income", found: "1,200 of 50,000 customers · 97.60% vs 99.5%", harm: "Potentially eligible customers excluded", contained: true, cause: "Savings onboarding does not collect income", cat: "Fit-for-purpose gap" },
  { amber: true, rule: "R1 Customer ID uniqueness", cde: "C01 Customer ID", found: "140 customers with two IDs · 99.93% vs 99.99%", harm: "Both IDs blocked from offers", contained: true, cause: "New ID issued on re-onboarding", cat: "3 Program logic" },
  { amber: true, rule: "R7 Birth date plausibility", cde: "C03 Date of birth", found: "400 dates lack the year-only flag · 99.80% vs 99.9%", harm: "Credit offers blocked until confirmed", contained: true, cause: "1 January keyed by hand", cat: "1 Manual entry" },
  { amber: true, rule: "R9 Income timeliness", cde: "C05 Income verification date", found: "1,440 of 40,000 stale · 96.40% vs 98%", harm: "Offers blocked; refresh requested", contained: true, cause: "Income not refreshed after 12 months", cat: "4 Data operations" },
  { amber: true, rule: "R10 Consent completeness", cde: "C07–C09 Consent fields", found: "960 blank records · 99.98% vs 100%", harm: "Missing value counts as No; no breach", contained: true, cause: "New purpose added without default records", cat: "4 Data operations" },
  { amber: true, rule: "R14 Account status consistency", cde: "C12 Account status", found: "15 accounts · 99.70% vs 99.9%", harm: "Each account reviewed by operations", contained: true, cause: "Rule misses late merchant credits", cat: "3 Program logic" },
  { amber: true, rule: "R21 Balance snapshot timeliness", cde: "C19 Savings end-of-day balance", found: "1 of 30 snapshots late · 96.67% vs 100%", harm: "Previous snapshot used; prompts paused", contained: true, cause: "Overnight batch overran", cat: "4 Data operations" },
];
const TALLY: [string, string, string][] = [
  ["1 Manual data entry", "1 rule", "R7 (amber)"],
  ["2 External parties", "None", "The scheme’s codes were valid"],
  ["3 Program logic or data transformation", "6 rules", "R33, R19, R1, R14; shared: R26, R12"],
  ["4 Data operations", "6 rules", "R11, R9, R10, R21; shared: R26, R12"],
  ["5 End-user computing", "None", "Critical spreadsheets still need controls"],
  ["Outside the five", "1 rule", "R8: data never collected for credit"],
];

export function AppRootCausesWK(p: NewProps) {
  const cols: { h: string; w: number }[] = [
    { h: "Issue (slide 14)", w: 150 },
    { h: "Rule", w: 148 },
    { h: "Critical data element", w: 150 },
    { h: "What the rule found · rate vs threshold", w: 186 },
    { h: "Pitfall: business consequence", w: 172 },
    { h: "Contained?", w: 82 },
    { h: "Root-cause hypothesis", w: 172 },
    { h: "Category", w: 0 },
  ];
  cols[7].w = CW - cols.slice(0, 7).reduce((a, c) => a + c.w, 0);
  const xs = cols.map((_, i) => X0 + cols.slice(0, i).reduce((a, c) => a + c.w, 0));
  const ty = Y0 + 24;
  const hh = 28;
  const rh = 30;
  const tallyY = ty + hh + ROWS.length * rh + 12;
  return (
    <Frame p={p}>
      <Sub>Hypothetical assessment, not MariBank data · Issue numbers as on slide 14 · A cause stays a hypothesis until the data owner confirms it</Sub>
      <div style={{ ...abs(X0, ty, CW, hh), background: "#FFF1E7", borderRadius: "8px 8px 0 0" }} />
      {cols.map((c, i) => (
        <div key={c.h} className={sans} style={{ ...abs(xs[i] + 8, ty, c.w - 12, hh), display: "flex", alignItems: "center", ...head }}>{c.h}</div>
      ))}
      {ROWS.map((r, k) => {
        const y = ty + hh + k * rh;
        const cells: ReactNode[] = [
          r.amber ? (
            <span key="i" style={{ display: "inline-flex", alignItems: "center", gap: 6, color: T.amber.text, fontWeight: 600 }}>
              <span style={{ width: 7, height: 7, borderRadius: 99, background: T.amber.edge }} /> Amber rule
            </span>
          ) : (
            <b key="i" style={{ color: T.ink }}>{r.issue}</b>
          ),
          <b key="r" style={{ fontWeight: 600 }}>{r.rule}</b>,
          r.cde,
          r.found,
          r.harm,
          <span key="c" style={{ fontWeight: 700, color: r.contained ? T.green.text : T.red.text }}>{r.contained ? "Contained" : "Uncontained"}</span>,
          r.cause,
          <span key="g" style={{ fontWeight: 600, color: r.cat.startsWith("Fit") ? T.deep : T.ink }}>{r.cat}</span>,
        ];
        return (
          <div key={r.rule}>
            <div style={{ ...abs(X0, y, CW, rh), background: k % 2 ? T.white : "#FFFBF8", borderTop: `1px solid ${k === 6 ? "#E9C987" : "#F1E7DE"}` }} />
            {cells.map((c, i) => (
              <div key={i} className={sans} style={{ ...abs(xs[i] + 8, y, cols[i].w - 12, rh), display: "flex", alignItems: "center", fontSize: 11.5, lineHeight: 1.22, color: T.ink }}>
                <span>{c}</span>
              </div>
            ))}
          </div>
        );
      })}
      {/* the five categories from class, tallied across the 12 rules */}
      <div className={sans} style={{ ...abs(X0, tallyY, CW, 14), fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.deep }}>Root-cause tally across the 12 rules · the five categories from class</div>
      {TALLY.map(([n, c, d], i) => {
        const w = (CW - 5 * 8) / 6;
        const outside = i === 5;
        return (
          <div key={n} className={sans} style={{ ...abs(X0 + i * (w + 8), tallyY + 20, w, 640 - tallyY - 20), borderRadius: 10, background: outside ? "#FFF1E7" : "#F6F0EA", boxSizing: "border-box", padding: "6px 10px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, lineHeight: 1.2, color: T.ink }}>{n}</div>
            <div style={{ fontSize: 11, lineHeight: 1.25, color: T.muted }}>
              <b style={{ color: T.deep }}>{c}</b> {d}
            </div>
          </div>
        );
      })}
    </Frame>
  );
}

/* ------------------------------------------------------------------ S · remediation plan for the five priority issues */

const PLAN: { issue: string; meta: string; cause: string; tactical: string; strategic: string; control: [string, string]; owner: string; timing: [string, string]; retest: string; contained: boolean }[] = [
  { issue: "1  Consent withdrawal", meta: "R11, R33 · C10, C23", contained: false, cause: "Unsubscribes arrive in a nightly batch; no authoritative send-time check", tactical: "Suppress affected outreach, correct consent records and investigate affected customers", strategic: "An authoritative real-time consent service, with send-time validation at Gate 2", control: ["Fail-closed consent at Gate 2", "Checks for prompts after withdrawal"], owner: "Head of Marketing; DPO oversight", timing: ["Days", "2 months"], retest: "R11 and R33 at 100% for 14 consecutive days, plus seeded tests" },
  { issue: "2  Duplicate response events", meta: "R26 · C20", contained: false, cause: "The app resends an event after a timeout; delivery is not idempotent", tactical: "De-duplicate on event ID; reconcile outcomes; restate affected campaign ROI", strategic: "Idempotent event processing (each event counted once) in a validated pipeline", control: ["Idempotent processing", "Anomaly detection after each app release"], owner: "Head of Marketing; Technology supports", timing: ["1 to 2 weeks", "Next release"], retest: "Duplicates at or below 0.1% for two weeks; ROI signed off by Finance" },
  { issue: "3  Unmapped MCCs", meta: "R19 · C18, RD01", contained: true, cause: "New card-scheme codes were not added to our category map", tactical: "Correct the missing mappings and rebuild affected customer spending profiles", strategic: "Embed mapping updates into governed card-scheme release and change controls", control: ["Reference data change control", "Daily unmapped-code alert"], owner: "Head of Cards", timing: ["1 to 2 weeks", "2 months"], retest: "R19 at or above 99.5% for three weekly runs; mapping verified" },
  { issue: "4  Inconsistent consent copies", meta: "R12 · C07", contained: true, cause: "The feature store copies consent once a day, so same-day changes lag", tactical: "Refresh the copy more often; keep mismatched records blocked until reconciled", strategic: "The same authoritative consent service as issue 1 (one source, no copies)", control: ["Single authoritative source", "Source-to-target reconciliation"], owner: "Head of Marketing", timing: ["2 weeks", "2 months"], retest: "R12 at 100% match for 14 consecutive days" },
  { issue: "5  Missing income", meta: "R8 · C04", contained: true, cause: "Savings onboarding does not collect income needed for credit offers", tactical: "Obtain verified income (for example MyInfo) where relevant to a credit offer", strategic: "Proportionate income collection: only where needed, with consent", control: ["Mandatory-field check before a credit offer", "Income completeness on the dashboard"], owner: "Head of Credit Risk", timing: ["1 month", "4 months"], retest: "R8 at or above 99.5% for one month, unchanged population" },
];

export function AppRemediationWK(p: NewProps) {
  const cols: { h: string; w: number }[] = [
    { h: "Issue · rules and data", w: 150 },
    { h: "Root-cause hypothesis", w: 152 },
    { h: "Tactical: correct and contain", w: 166 },
    { h: "Strategic: address the underlying cause", w: 166 },
    { h: "Control that prevents recurrence", w: 162 },
    { h: "Owner", w: 106 },
    { h: "Indicative timing from detection", w: 104 },
    { h: "Retest before closure", w: 0 },
  ];
  cols[7].w = CW - cols.slice(0, 7).reduce((a, c) => a + c.w, 0);
  const xs = cols.map((_, i) => X0 + cols.slice(0, i).reduce((a, c) => a + c.w, 0));
  const ty = Y0 + 24;
  const hh = 34;
  const rh = 78;
  const by = ty + hh + PLAN.length * rh + 12;
  const cell = (i: number, y: number, c: ReactNode) => (
    <div key={i} className={sans} style={{ ...abs(xs[i] + 8, y, cols[i].w - 14, rh), display: "flex", alignItems: "center", fontSize: 11.5, lineHeight: 1.28, color: T.ink }}>
      <div>{c}</div>
    </div>
  );
  return (
    <Frame p={p}>
      <Sub>Proposed plan from a hypothetical assessment, not MariBank data · Timing is indicative and counted from detection · Retests are proposed, not achieved</Sub>
      <div style={{ ...abs(X0, ty, CW, hh), background: "#FFF1E7", borderRadius: "8px 8px 0 0" }} />
      {cols.map((c, i) => (
        <div key={c.h} className={sans} style={{ ...abs(xs[i] + 8, ty, c.w - 14, hh), display: "flex", alignItems: "center", ...head, color: i === 3 ? T.orange : T.deep }}>{c.h}</div>
      ))}
      {PLAN.map((r, k) => {
        const y = ty + hh + k * rh;
        return (
          <div key={r.issue}>
            <div style={{ ...abs(X0, y, CW, rh), background: k % 2 ? T.white : "#FFFBF8", borderTop: "1px solid #F1E7DE" }} />
            <div style={{ ...abs(xs[3] + 2, y + 6, cols[3].w - 4, rh - 12), border: `1.5px solid ${T.orange}`, borderRadius: 8, boxSizing: "border-box" }} />
            {cell(0, y, <><b>{r.issue}</b><div style={{ marginTop: 2, fontSize: 11, color: T.muted }}>{r.meta} · <span style={{ fontWeight: 700, color: r.contained ? T.green.text : T.red.text }}>{r.contained ? "Contained" : "Uncontained"}</span></div></>)}
            {cell(1, y, <span style={{ color: T.muted }}>{r.cause}</span>)}
            {cell(2, y, r.tactical)}
            {cell(3, y, r.strategic)}
            {cell(4, y, <><div><b style={{ color: T.deep }}>Preventive:</b> {r.control[0]}</div><div style={{ marginTop: 2 }}><b style={{ color: T.deep }}>Detective:</b> {r.control[1]}</div></>)}
            {cell(5, y, <b style={{ fontWeight: 600 }}>{r.owner}</b>)}
            {cell(6, y, <><div><span style={{ color: T.muted }}>Tactical:</span> {r.timing[0]}</div><div><span style={{ color: T.muted }}>Strategic:</span> {r.timing[1]}</div></>)}
            {cell(7, y, <span style={{ color: T.green.text, fontWeight: 600 }}>{r.retest}</span>)}
          </div>
        );
      })}
      {/* closing an issue, and the one service that fixes two issues */}
      <div className={sans} style={{ ...abs(X0, by, 780, 640 - by), background: "#FFF3EB", border: "1px solid #FFD2B8", borderRadius: 12, boxSizing: "border-box", padding: "8px 16px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 3 }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.deep }}>Close an issue only after</div>
        <div style={{ fontSize: 12.5, color: T.ink, whiteSpace: "nowrap" }}>The cause is validated <span style={{ color: T.orange }}>›</span> The remediation is tested <span style={{ color: T.orange }}>›</span> The control is shown to work <span style={{ color: T.orange }}>›</span> The owner signs off</div>
        <div style={{ fontSize: 11.5, color: T.muted }}>Restoring the pass rate is not enough. Then monitor continuously.</div>
      </div>
      <div className={sans} style={{ ...abs(X0 + 796, by, CW - 796, 640 - by), background: T.white, border: `1.5px solid ${T.orange}`, borderRadius: 12, boxSizing: "border-box", padding: "8px 14px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div className={serif} style={{ fontSize: 15, color: T.ink }}>One service, two issues</div>
        <div style={{ marginTop: 2, fontSize: 11.5, lineHeight: 1.3, color: T.ink }}>A single authoritative consent service fixes issues 1 and 4 (rules R11, R33 and R12), avoiding overlapping projects.</div>
      </div>
    </Frame>
  );
}

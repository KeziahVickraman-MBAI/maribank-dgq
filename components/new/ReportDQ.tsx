"use client";

/**
 * Slides 16 to 18 of the report-aligned deck: the data quality method (Section 07, Figure 6, Table 6), the thresholds and
 * controls, and the results (Table 7, Figure 7 and the five priority issues of Table 8). Counts and rates come from
 * data/dq.ts, which follows the report's Appendix J.
 */
import { COUNTS, DIMENSIONS, RULE, RULES, passRate, resultText, statusOf } from "@/data/dq";
import { POPULATION, fmtInt, fmtMillions } from "@/data/config";
import { Card, Chip, Frame, Gate, InsightBar, Label, STATUS_STYLE, StatusTag, T, X0, CW, abs, type NewProps } from "./ui";
import { Arrow, TOP, Table, Tag, Txt } from "./ReportUI";

const sans = "font-sans";

/* ------------------------------------------------------------------ 16 · method */

const STEPS = [
  ["Profiling", "Nulls, duplicates, defaults, outliers"],
  ["Classification", "Identifiers, dates, amounts, reference data"],
  ["Rule design", "Business and technical rules"],
  ["Thresholds", "By business need and risk"],
  ["Measurement", "Pass rates and failures"],
  ["Reporting", "Dashboard; issues flagged"],
];
const T6 = [
  ["Customer ID (C01)", "Identifier", "Several IDs per NRIC/FIN token", "Uniqueness", "R1 (T): one ID per token"],
  ["Date of birth (C03)", "Date", "Default dates; mixed precision", "Conformity", "R7 (T): format; defaults flagged"],
  ["Annual income (C04)", "Amount", "Missing; 0 or 99,999 placeholders", "Completeness", "R8 (B): present for offer population"],
  ["Consent time (C10)", "Date/time", "Lag from withdrawal to update", "Timeliness", "R11 (B): updated within 24 hours"],
  ["MCC (C18)", "External reference", "Valid codes not in category map", "Coverage", "R19 (B): every valid MCC mapped"],
  ["Event ID (C20)", "Identifier", "Duplicate event IDs", "Uniqueness", "R26 (T): each event ID stored once"],
];

export function DqMethod(p: NewProps) {
  const sw = (CW - 6 * 14 - 150) / 6;
  const dimCounts = DIMENSIONS.map((d) => [d, RULES.filter((r) => r.dim === d).length] as const).sort((a, b) => b[1] - a[1]);
  const half = (CW - 16) / 2;
  return (
    <Frame p={p}>
      {STEPS.map(([h, t], i) => (
        <div key={h}>
          <Card tone="cream" style={{ ...abs(X0 + i * (sw + 14), TOP - 6, sw, 66), padding: "6px 10px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span className="font-serif" style={{ fontSize: 20, lineHeight: 1, color: T.orange }}>{i + 1}</span>
              <span className={sans} style={{ fontSize: 13, fontWeight: 700 }}>{h}</span>
            </div>
            <div className={sans} style={{ fontSize: 12, lineHeight: 1.22, marginTop: 3 }}>{t}</div>
          </Card>
          <Arrow style={{ position: "absolute", left: X0 + i * (sw + 14) + sw + 1, top: TOP + 14, fontSize: 16 }} />
        </div>
      ))}
      <Card tone="dark" style={{ ...abs(X0 + 6 * (sw + 14), TOP - 6, 150, 66), padding: "6px 10px", display: "flex", flexDirection: "column", justifyContent: "center", textAlign: "center" }}>
        <div className={sans} style={{ fontSize: 13, fontWeight: 700 }}>Root cause and remediation</div>
        <div className={sans} style={{ fontSize: 12, opacity: 0.8 }}>Section 08</div>
      </Card>
      <Label style={{ position: "absolute", left: X0, top: TOP + 72 }}>From profiling to rule design: illustrative examples</Label>
      <Table
        x={X0}
        y={TOP + 92}
        w={CW}
        cols={[{ h: "CDE", w: 2 }, { h: "Data type", w: 1.5 }, { h: "Profiling consideration", w: 3 }, { h: "Dimension", w: 1.5 }, { h: "Proposed DQ rule", w: 3.2 }]}
        rows={T6}
        rowBg={(i) => (i % 2 ? T.white : "#FFFAF6")}
        pad="4px 10px"
        headH={26}
      />
      <Card tone="cream" style={{ ...abs(X0, TOP + 300, half, 170), padding: "10px 16px" }}>
        <Label>Illustrative scenario, not MariBank data</Label>
        <div className={sans} style={{ fontSize: 14, lineHeight: 1.4, marginTop: 8 }}>
          One month, November 2026: <b>{fmtInt(POPULATION.customers)}</b> active customers, <b>{fmtInt(POPULATION.activeCards)}</b> cards, <b>{fmtMillions(POPULATION.cardTransactions)}</b> card transactions and <b>{fmtMillions(POPULATION.promptsDispatched)}</b> prompts. No actual MariBank data or record-level synthetic datasets were assessed, so the results do not estimate real defect rates or control effectiveness.
        </div>
      </Card>
      <Card tone="cream" style={{ ...abs(X0 + half + 16, TOP + 300, half, 170), padding: "10px 16px" }}>
        <Label>{COUNTS.rules} rules across seven dimensions</Label>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 }}>
          {dimCounts.map(([d, n]) => (
            <Chip key={d} tone="plain">{d} <b>{n}</b></Chip>
          ))}
        </div>
        <div className={sans} style={{ fontSize: 12.5, lineHeight: 1.3, marginTop: 8 }}>
          The rules cover all 24 CDEs as an initial, risk-based set. Accuracy dominates because many Tier 1 decisions depend on matching a value to its evidence. B: business rule; T: technical rule.
        </div>
      </Card>
    </Frame>
  );
}

/* ------------------------------------------------------------------ 17 · thresholds and controls */

/** Lecture 7 standard band: 95% and up is "Very good". The line is only shown while it is true of every rule. */
const VERY_GOOD = 95;

export function Controls(p: NewProps) {
  const r12 = RULE("R12");
  const lowest = Math.min(...RULES.map(passRate));
  const allVeryGood = lowest >= VERY_GOOD;
  const s = p.step; // 0 start, 1 record travels and is blocked, 2 gauge fills and turns red
  const half = (CW - 16) / 2;
  const py = TOP + 90;
  const ph = 200;
  const track = { x: 30, w: 330 };
  const ty = 112;
  return (
    <Frame p={p}>
      <Card tone="peach" style={{ ...abs(X0, TOP - 6, half, 88), padding: "8px 14px" }}>
        <div className={sans} style={{ fontSize: 13.5, fontWeight: 700, color: T.deep }}>Record- and process-level controls</div>
        <div className={sans} style={{ fontSize: 12.5, lineHeight: 1.3, marginTop: 3 }}>Critical Tier 1 decision controls operate fail-closed: a customer without established consent gets no offer. R24 samples and can suspend a rule version; R33 detects late prompts; R21 checks snapshot timing.</div>
      </Card>
      <Card tone="peach" style={{ ...abs(X0 + half + 16, TOP - 6, half, 88), padding: "8px 14px" }}>
        <div className={sans} style={{ fontSize: 13.5, fontWeight: 700, color: T.deep }}>Population-level reporting thresholds</div>
        <div className={sans} style={{ fontSize: 12.5, lineHeight: 1.3, marginTop: 3 }}>These trigger remediation: green at or above the green threshold, amber at or above red but below green, red below the red threshold. Eleven zero-tolerance rules set both at 100%.</div>
      </Card>

      {/* left: record-level control */}
      <Card tone="white" style={{ ...abs(X0, py, half, ph), padding: "10px 16px", overflow: "hidden" }}>
        <Label>Record-level control · fail-closed</Label>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8 }}>
          <Card tone="cream" style={{ padding: "4px 10px", flex: 1 }}>
            <div className={sans} style={{ fontSize: 12, color: T.muted }}>Consent platform (authoritative)</div>
            <div className={sans} style={{ fontSize: 14, fontWeight: 700 }}>Withdrawn: N</div>
          </Card>
          <span className="font-serif" style={{ fontSize: 24, color: T.deep }}>≠</span>
          <Card tone="cream" style={{ padding: "4px 10px", flex: 1 }}>
            <div className={sans} style={{ fontSize: 12, color: T.muted }}>Feature-store copy of consent</div>
            <div className={sans} style={{ fontSize: 14, fontWeight: 700 }}>Opted in: Y</div>
          </Card>
        </div>
        <div style={{ position: "absolute", left: track.x, top: ty + 28, width: track.w + 92, height: 2, background: T.line }} />
        <div
          key={`rec-${p.run}`}
          className={sans}
          style={{ position: "absolute", top: ty + 10, left: track.x, width: 130, height: 38, transform: `translateX(${s >= 1 ? track.w - 150 : 0}px)`, transition: "transform 1.5s cubic-bezier(.4,0,.2,1)", background: s >= 1 ? "#FFF3EE" : T.white, border: `1.5px solid ${s >= 1 ? T.red.edge : T.ink}`, borderRadius: 8, padding: "3px 9px", fontSize: 12, lineHeight: 1.2, boxSizing: "border-box" }}
        >
          <b>Customer record</b>
          <br />
          consent copy: Y
        </div>
        <div style={{ position: "absolute", left: track.x + track.w - 12, top: ty + 6, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
          <Gate n={2} size={30} />
          <span className={sans} style={{ fontSize: 12, fontWeight: 700, color: T.deep }}>Gate 2</span>
        </div>
        <div className={sans} style={{ position: "absolute", left: 16, right: 16, top: ty + 70, display: "flex", justifyContent: "flex-end", opacity: s >= 1 ? 1 : 0, transition: "opacity .5s 1.3s" }}>
          <span style={{ background: T.red.bg, color: T.red.text, border: `1.5px solid ${T.red.edge}`, borderRadius: 8, padding: "5px 12px", fontSize: 14, fontWeight: 700 }}>Blocked: no prompt until copies match</span>
        </div>
      </Card>

      {/* right: population threshold; R12's green and red lines are both 100% */}
      <Card tone="white" style={{ ...abs(X0 + half + 16, py, half, ph), padding: "10px 16px", overflow: "hidden" }}>
        <Label>Population threshold</Label>
        <div className={sans} style={{ fontSize: 12.5, color: T.muted, marginTop: 3 }}>R12 · the feature store’s consent equals the consent platform</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginTop: 6 }}>
          <span className="font-serif" style={{ fontSize: 42, lineHeight: 1, color: s >= 2 ? T.red.text : T.ink, transition: "color .6s" }}>{resultText(r12)}</span>
          <span className={sans} style={{ fontSize: 13, color: T.muted }}>{fmtInt(r12.failed)} failed of {fmtInt(r12.assessed)}</span>
        </div>
        <div style={{ position: "absolute", left: 16, right: 36, top: 112, height: 20, borderRadius: 10, background: T.cream, border: `1px solid ${T.line}`, overflow: "hidden" }}>
          <div key={`g-${p.run}`} style={{ width: s >= 2 ? `${((passRate(r12) - 99.9) / 0.1) * 100}%` : "0%", height: "100%", background: s >= 2 ? T.red.edge : T.line, transition: "width 1.4s cubic-bezier(.4,0,.2,1), background .6s" }} />
        </div>
        <div style={{ position: "absolute", right: 36, top: 104, width: 3, height: 36, background: T.green.edge, borderRadius: 2 }} />
        <div className={sans} style={{ position: "absolute", left: 16, top: 142, fontSize: 12, color: T.muted }}>← lower pass rate</div>
        <div className={sans} style={{ position: "absolute", right: 16, top: 142, fontSize: 12, fontWeight: 700, color: T.green.text, textAlign: "right" }}>green and red lines: both 100%</div>
        <div className={sans} style={{ position: "absolute", left: 16, right: 16, top: 170, opacity: s >= 2 ? 1 : 0, transition: "opacity .5s .9s", display: "flex", alignItems: "center", gap: 10 }}>
          <StatusTag s="red" />
          <span style={{ fontSize: 13.5, fontWeight: 700, color: T.red.text }}>Any shortfall is red, so remediation by the owner is triggered</span>
        </div>
      </Card>

      {/* consent timing */}
      <Card tone="cream" style={{ ...abs(X0, py + ph + 10, CW, 100), padding: "8px 16px" }}>
        <Label>Consent timing: three times kept apart</Label>
        <div className={sans} style={{ fontSize: 12.5, lineHeight: 1.32, marginTop: 4 }}>
          <b>Request time</b> is when the customer asked to withdraw. <b>Effective time (C10)</b> is when the withdrawal takes effect; by policy it equals the request time. <b>Engine update time</b> is when the engine’s copy changed. <b>R11</b> measures propagation from request to engine update against a proposed 24-hour internal service level, not a statutory deadline. <b>R33</b> compares each prompt’s dispatch time (C23) with the effective time in the consent platform, so a prompt sent during a propagation delay is caught.
        </div>
      </Card>
      {allVeryGood ? (
        <Txt x={X0} y={py + ph + 118} w={CW} size={14}>
          All {COUNTS.rules} rules would score <b>“Very good”</b> on the Lecture 7 band ({VERY_GOOD}% and up; the lowest is {lowest.toFixed(2)}%), yet <b style={{ color: T.red.text }}>{COUNTS.red} are red</b>. The standard band is from Lecture 7, not the report.
        </Txt>
      ) : null}
      <InsightBar style={abs(X0, py + ph + 146, CW, 40)}>Only record-level controls stop bad data reaching a customer; the dashboard shows how healthy the process is.</InsightBar>
    </Frame>
  );
}

/* ------------------------------------------------------------------ 18 · results */

/** Figure 7 of the report, cell by cell: each row lists its rule ids by dimension. */
type Row = [string, Partial<Record<(typeof DIMENSIONS)[number], string>>];
const LEFT: Row[] = [
  ["C01 Customer ID", { Completeness: "R2", Consistency: "R3", Uniqueness: "R1" }],
  ["C02 NRIC/FIN token", { Accuracy: "R5", Conformity: "R4" }],
  ["C03 Date of birth", { Accuracy: "R6", Conformity: "R7" }],
  ["C04 Annual income", { Accuracy: "R28", Completeness: "R8" }],
  ["C05 Income verified date", { Timeliness: "R9" }],
  ["C06 Days past due", { Accuracy: "R22", Timeliness: "R23" }],
  ["C07 Consent value", { Consistency: "R12" }],
  ["C07–C09 Consent fields", { Completeness: "R10" }],
  ["C08–C09 Channel, purpose", { Accuracy: "R30" }],
  ["C10 Consent effective time", { Timeliness: "R11" }],
  ["C10+C23 Sent after opt-out", { Consistency: "R33" }],
  ["C11–C12 Product, status", { Accuracy: "R13" }],
];
const RIGHT: Row[] = [
  ["C12 Account status", { Consistency: "R14" }],
  ["C13 Eligibility flag", { Accuracy: "R24" }],
  ["C14 Rule version", { Completeness: "R25" }],
  ["C15 Transaction ID", { Completeness: "R17", Uniqueness: "R29" }],
  ["C16–C17 Amount, currency", { Accuracy: "R16" }],
  ["C17 Currency code", { Conformity: "R15" }],
  ["C18 MCC", { Conformity: "R18", Coverage: "R19" }],
  ["C19 EOD balance", { Accuracy: "R20", Timeliness: "R21" }],
  ["C20 Event ID", { Uniqueness: "R26" }],
  ["C21–C22 Offer ID, outcome", { Accuracy: "R27" }],
  ["C23 Prompt dispatch time", { Accuracy: "R31" }],
  ["C24 Response receipt time", { Consistency: "R32" }],
];
const ABBR: Record<string, string> = { Accuracy: "Acc", Completeness: "Com", Conformity: "Conf", Consistency: "Cons", Coverage: "Cov", Timeliness: "Time", Uniqueness: "Uniq" };

/** The five priority issues, in the report's order (Tables 7 and 8). */
const ISSUES: { n: number; issue: string; rules: string; failed: string; pass: string; contained: boolean; impact: string }[] = [
  { n: 1, issue: "Consent withdrawal", rules: "R11 with R33", failed: "18 delayed requests; 7 prompts to 5 customers", pass: "99.40% · 99.9995%", contained: false, impact: "Outdated consent used; potentially unauthorised outreach" },
  { n: 2, issue: "Duplicate response events", rules: "R26", failed: "11,700 event records", pass: "98.70%", contained: false, impact: "Distorted ROI and model feedback" },
  { n: 3, issue: "Unmapped MCCs", rules: "R19", failed: "34,661 transactions", pass: "97.10%", contained: true, impact: "Missed cross-selling" },
  { n: 4, issue: "Consent copies", rules: "R12", failed: "640 combinations", pass: "99.98%", contained: true, impact: "Recommendations suppressed" },
  { n: 5, issue: "Missing income", rules: "R8", failed: "1,200 customers", pass: "97.60%", contained: true, impact: "Eligible customers excluded" },
];

export function Results(p: NewProps) {
  const labelW = 170;
  const colW = 34;
  const panelW = labelW + 7 * colW;
  const rh = 20;
  const top = TOP + 24;
  const rx = X0 + 2 * panelW + 26;
  const rw = X0 + CW - rx;
  const panel = (rows: Row[], x: number) => (
    <div>
      {DIMENSIONS.map((d, i) => (
        <div key={d} className={sans} style={{ ...abs(x + labelW + i * colW, top, colW, 18), textAlign: "center", fontSize: 12, fontWeight: 700, color: T.muted }}>{ABBR[d]}</div>
      ))}
      {rows.map(([label, cells], ri) => (
        <div key={label}>
          <div className={sans} style={{ ...abs(x, top + 20 + ri * rh, labelW, rh), fontSize: 12, lineHeight: `${rh}px`, whiteSpace: "nowrap", overflow: "hidden" }}>{label}</div>
          {DIMENSIONS.map((d, ci) => {
            const id = cells[d];
            if (!id) return <div key={d} style={{ ...abs(x + labelW + ci * colW + 2, top + 22 + ri * rh, colW - 4, rh - 4), background: "#FBF9F7", borderRadius: 4 }} />;
            const c = STATUS_STYLE[statusOf(RULE(id))];
            return (
              <div key={d} className={sans} title={`${id} ${resultText(RULE(id))}`} style={{ ...abs(x + labelW + ci * colW + 1, top + 21 + ri * rh, colW - 2, rh - 2), background: c.bg, border: `1px solid ${c.edge}`, color: c.text, borderRadius: 4, fontSize: 12, fontWeight: 700, lineHeight: `${rh - 4}px`, textAlign: "center", boxSizing: "border-box" }}>{id}</div>
            );
          })}
        </div>
      ))}
    </div>
  );
  return (
    <Frame p={p}>
      <div className={sans} style={{ ...abs(X0, TOP - 6, 2 * panelW + 10, 24), display: "flex", alignItems: "baseline", gap: 10, fontSize: 14, fontWeight: 700 }}>
        {COUNTS.rules} proposed rules:
        <span style={{ color: T.green.text }}>{COUNTS.green} green</span>·<span style={{ color: T.amber.text }}>{COUNTS.amber} amber</span>·<span style={{ color: T.red.text }}>{COUNTS.red} red</span>
        <span style={{ fontSize: 12, fontWeight: 400, color: T.muted }}>illustrative scenario, 1–30 November 2026</span>
      </div>
      {panel(LEFT, X0)}
      {panel(RIGHT, X0 + panelW + 10)}
      {/* findings */}
      <div className={sans} style={{ ...abs(rx, TOP - 6, rw), fontSize: 12.5, lineHeight: 1.32 }}>
        <Label>Findings</Label>
        <div style={{ marginTop: 4 }}>Six red rules form five issues, because R11 and R33 are one consent issue.</div>
        <div style={{ marginTop: 6 }}><b>Significance cannot be judged by failure rate alone.</b> R33 passes at 99.9995%, yet seven prompts reached five customers after withdrawal, so consent ranks first.</div>
        <div style={{ marginTop: 6 }}>R26 and R19 fail more often but less severely. Their financial scale could be estimated reliably only through controlled measurement.</div>
      </div>
      <Table
        x={X0}
        y={top + 20 + 12 * rh + 12}
        w={CW}
        cols={[{ h: "Priority issue", w: 2.1 }, { h: "Rules", w: 1.1 }, { h: "Failed", w: 2.6 }, { h: "Pass rate", w: 1.5 }, { h: "Assumed baseline", w: 1.3 }, { h: "Business implication", w: 3 }]}
        rows={ISSUES.map((i) => [`${i.n}  ${i.issue}`, i.rules, i.failed, i.pass, <Tag key="t" tone={i.contained ? "green" : "red"}>{i.contained ? "Contained" : "Uncontained"}</Tag>, i.impact])}
        fs={12}
        headH={24}
        pad="3px 10px"
      />
    </Frame>
  );
}

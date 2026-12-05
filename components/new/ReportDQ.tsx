"use client";

/**
 * Slides 16 to 18 of the report-aligned deck: the data quality method (Section 07, Figure 6, Table 6), the thresholds and
 * controls, and the results (Table 7, Figure 7 and the five priority issues of Table 8). Counts and rates come from
 * data/dq.ts, which follows the report's Appendix J.
 */
import { COUNTS, DIMENSIONS, RULE, RULES, passRate, resultText, statusOf } from "@/data/dq";
import { POPULATION, fmtInt, fmtMillions } from "@/data/config";
import { Card, Frame, Gate, Label, STATUS_STYLE, StatusTag, T, X0, CW, abs, type NewProps } from "./ui";
import { Arrow, TOP, Table, Tag } from "./ReportUI";

const sans = "font-sans";

/* ------------------------------------------------------------------ 16 · method */

/** The six steps of the method, each with the same rule (R11, consent timing) followed through it. */
const STEPS: [string, string][] = [
  ["Profiling", "Look for problems in the data"],
  ["Classification", "Label each field by type and tier"],
  ["Rule design", "Write a rule that can be tested"],
  ["Thresholds", "Set green and red lines by risk"],
  ["Measurement", "Count the passes and failures"],
  ["Reporting", "Show it on the dashboard"],
];

export function DqMethod(p: NewProps) {
  const r11 = RULE("R11");
  const st = statusOf(r11);
  const gapS = 20;
  const sw = (CW - 5 * gapS) / 6;
  const examples = [
    "Consent copies lag behind withdrawals",
    "C10 consent time: a date and time, Tier 1",
    "R11: the copy is updated within 24 hours of a withdrawal",
    `Zero tolerance: green and red both at ${r11.green}%`,
    `${fmtInt(r11.assessed)} withdrawals tested, ${r11.failed} were late: ${resultText(r11)}`,
    "Red: flagged to the Head of Marketing to fix",
  ];
  const tiles = [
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
  const by = TOP + 310; // bars card
  return (
    <Frame p={p}>
      {/* the simulated month */}
      <div style={{ ...abs(X0, TOP - 4, lw, 64), background: T.ink, color: T.white, borderRadius: 12, padding: "8px 16px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div className="font-serif" style={{ fontSize: 24, lineHeight: 1.05 }}>November 2026</div>
        <div className={sans} style={{ fontSize: 12.5, fontWeight: 700, color: T.orange, marginTop: 3 }}>Simulated, not MariBank data</div>
      </div>
      {tiles.map(([big, t], i) => (
        <Card key={t} tone="cream" style={{ ...abs(X0 + lw + tg + i * (tw + tg), TOP - 4, tw, 64), display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", borderTop: `3px solid ${T.orange}` }}>
          <span className="font-serif" style={{ fontSize: 26, lineHeight: 1, color: T.deep, whiteSpace: "nowrap" }}>{big}</span>
          <span className={sans} style={{ fontSize: 13, lineHeight: 1.2, marginTop: 4 }}>{t}</span>
        </Card>
      ))}

      {/* one rule, followed through the six steps */}
      <Label style={{ position: "absolute", left: X0, top: TOP + 76 }}>How the test works: follow one rule, R11 consent timing, through the six steps</Label>
      {STEPS.map(([h, g], i) => {
        const x = X0 + i * (sw + gapS);
        const last = i === 5;
        return (
          <div key={h}>
            <div style={{ ...abs(x, TOP + 100, sw, 196), borderRadius: 12, overflow: "hidden", border: `1px solid ${T.line}`, boxSizing: "border-box", display: "flex", flexDirection: "column", background: T.white }}>
              <div style={{ background: T.cream, padding: "10px 12px", height: 84, boxSizing: "border-box" }}>
                <div style={{ display: "flex", alignItems: "baseline", gap: 7 }}>
                  <span className="font-serif" style={{ fontSize: 22, lineHeight: 1, color: T.orange }}>{i + 1}</span>
                  <span className={sans} style={{ fontSize: 14.5, fontWeight: 700 }}>{h}</span>
                </div>
                <div className={sans} style={{ fontSize: 13, lineHeight: 1.25, marginTop: 6, color: T.muted }}>{g}</div>
              </div>
              <div style={{ flex: 1, padding: "10px 12px", background: last ? STATUS_STYLE[st].bg : T.peach, borderTop: `3px solid ${last ? STATUS_STYLE[st].edge : T.orange}` }}>
                <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: last ? STATUS_STYLE[st].text : T.deep }}>Example</div>
                <div className={sans} style={{ fontSize: 14, lineHeight: 1.3, fontWeight: 600, marginTop: 4, color: last ? STATUS_STYLE[st].text : T.ink }}>{examples[i]}</div>
              </div>
            </div>
            {!last && <Arrow style={{ position: "absolute", left: x + sw + 2, top: TOP + 188, fontSize: 18 }} />}
          </div>
        );
      })}

      {/* 33 rules across seven dimensions */}
      <Card tone="white" style={{ ...abs(X0, by, CW, 160), padding: "12px 20px" }}>
        <Label>{COUNTS.rules} rules across seven dimensions, covering all 24 CDEs</Label>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 18, marginTop: 8, height: 108 }}>
          {dimCounts.map(([d, n]) => (
            <div key={d} style={{ width: 78, textAlign: "center" }}>
              <div className="font-serif" style={{ fontSize: 22, lineHeight: 1, color: T.deep }}>{n}</div>
              <div style={{ height: Math.max(8, (n / max) * 56), background: T.orange, borderRadius: "6px 6px 0 0", margin: "4px 14px 0" }} />
              <div className={sans} style={{ fontSize: 12.5, fontWeight: 600, borderTop: `2px solid ${T.ink}`, paddingTop: 5 }}>{d}</div>
            </div>
          ))}
          <div className={sans} style={{ flex: 1, alignSelf: "center", marginLeft: 12, fontSize: 14, lineHeight: 1.4, paddingLeft: 20, borderLeft: `1px solid ${T.line}` }}>
            <b>Accuracy leads</b> because many Tier 1 decisions depend on matching a value to its evidence. The rules are an initial, risk-based set, and the results do not estimate real defect rates.
          </div>
        </div>
      </Card>
    </Frame>
  );
}

/* ------------------------------------------------------------------ 17 · thresholds and controls */


export function Controls(p: NewProps) {
  const r12 = RULE("R12");
  const s = p.step; // 0 start, 1 record travels and is blocked, 2 gauge fills and turns red
  const half = (CW - 16) / 2;
  const py = TOP + 60;
  const ph = 200;
  const track = { x: 30, w: 330 };
  const ty = 112;
  return (
    <Frame p={p}>
      {[
        ["Record level", "stops the bad record", "Tier 1 controls fail closed: no established consent, no offer."],
        ["Population level", "shows how healthy the data is", "Green, amber or red against set thresholds; red triggers a fix by the owner."],
      ].map(([a, b2, c], i) => (
        <div key={a} style={{ ...abs(X0 + i * (half + 16), TOP - 6, half, 58) }}>
          <div className="font-serif" style={{ fontSize: 22, lineHeight: 1.1 }}><span style={{ color: T.orange }}>{a}</span> {b2}</div>
          <div className={sans} style={{ fontSize: 14, lineHeight: 1.3, marginTop: 5, color: T.muted }}>{c}</div>
        </div>
      ))}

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

      {/* consent timing: four moments on one line */}
      <Card tone="cream" style={{ ...abs(X0, py + ph + 12, CW, 182), padding: "10px 20px" }}>
        <Label>Consent timing: four moments, and the two rules that watch them</Label>
        {(() => {
          const xs = [110, 410, 710, 1010];
          const lineY = 86;
          const nodes: [string, string][] = [
            ["Request time", "The customer asks to withdraw"],
            ["Effective time (C10)", "Takes effect; same as the request"],
            ["Engine update time", "The engine’s copy of consent changes"],
            ["Prompt sent (C23)", "A marketing prompt is dispatched"],
          ];
          return (
            <div style={{ position: "relative", height: 144, marginTop: 8 }}>
              <div style={{ position: "absolute", left: 20, right: 20, top: lineY, height: 2, background: T.line }} />
              {/* R11: request to engine update */}
              <div className={sans} style={{ position: "absolute", left: xs[0], top: 22, width: xs[2] - xs[0], height: 14, borderTop: `3px solid ${T.orange}`, borderLeft: `3px solid ${T.orange}`, borderRight: `3px solid ${T.orange}`, borderRadius: "6px 6px 0 0", boxSizing: "border-box" }} />
              <div className={sans} style={{ position: "absolute", left: xs[0], top: 2, width: xs[2] - xs[0], textAlign: "center", fontSize: 13, fontWeight: 700, color: T.deep }}>R11 · request to engine update within 24 hours</div>
              {/* R33: effective time to prompt */}
              <div style={{ position: "absolute", left: xs[1], top: 58, width: xs[3] - xs[1], height: 14, borderTop: `3px solid ${T.red.edge}`, borderLeft: `3px solid ${T.red.edge}`, borderRight: `3px solid ${T.red.edge}`, borderRadius: "6px 6px 0 0", boxSizing: "border-box" }} />
              {nodes.map(([h, g], i) => (
                <div key={h}>
                  <div style={{ position: "absolute", left: xs[i] - 8, top: lineY - 7, width: 16, height: 16, borderRadius: "50%", background: i === 3 ? T.red.edge : T.orange, border: `3px solid ${T.cream}`, boxSizing: "content-box" }} />
                  <div className={sans} style={{ position: "absolute", left: xs[i] - 120, top: lineY + 14, width: 240, textAlign: "center" }}>
                    <div style={{ fontSize: 14, fontWeight: 700 }}>{h}</div>
                    <div style={{ fontSize: 13, lineHeight: 1.25, color: T.muted, marginTop: 2 }}>{g}</div>
                  </div>
                </div>
              ))}
              <div className={sans} style={{ position: "absolute", left: xs[1], top: 38, width: xs[3] - xs[1], textAlign: "center", fontSize: 13, fontWeight: 700, color: T.red.text }}>R33 · no prompt after the effective time</div>
            </div>
          );
        })()}
      </Card>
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

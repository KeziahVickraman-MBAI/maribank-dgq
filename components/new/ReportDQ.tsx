"use client";

/**
 * Slides 16 to 18 of the report-aligned deck: the data quality method (Section 07, Figure 6, Table 6), the thresholds and
 * controls, and the results (Table 7, Figure 7 and the five priority issues of Table 8). Counts and rates come from
 * data/dq.ts, which follows the report's Appendix J.
 */
import { COUNTS, DIMENSIONS, RULE, RULES, passRate, resultText, statusOf } from "@/data/dq";
import { POPULATION, fmtInt, fmtMillions } from "@/data/config";
import { Card, Frame, Gate, Label, STATUS_STYLE, StatusTag, T, X0, CW, abs, type NewProps } from "./ui";
import { Arrow, TOP, Table } from "./ReportUI";

const sans = "font-sans";

/* ------------------------------------------------------------------ 16 · method */

/** The six steps of the method, each with the same rule (R11, consent timing) followed through it. */
const STEPS: [string, string][] = [
  ["Profiling", "Spot what is wrong in the data"],
  ["Classification", "Sort each field by type and tier"],
  ["Rule design", "Turn it into a rule we can test"],
  ["Thresholds", "Draw the green and red lines by risk"],
  ["Measurement", "Count what passes and what fails"],
  ["Reporting", "Put it on the dashboard"],
];

export function DqMethod(p: NewProps) {
  const r11 = RULE("R11");
  const st = statusOf(r11);
  const gapS = 20;
  const sw = (CW - 5 * gapS) / 6;
  const examples = [
    "Opt-outs reach the engine late",
    "Consent time is a date and time, and a Tier 1 field",
    "The engine’s copy must update within 24 hours of an opt-out",
    `No slack: green and red are both ${r11.green}%`,
    `${fmtInt(r11.assessed)} opt-outs checked, ${r11.failed} came late: ${resultText(r11)}`,
    "Red, so the Head of Marketing gets it to fix",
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
  const by = TOP + 322; // bars card
  return (
    <Frame p={p}>
      {/* the simulated month */}
      <div style={{ ...abs(X0, TOP + 6, lw, 64), background: T.ink, color: T.white, borderRadius: 12, padding: "8px 16px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div className="font-serif" style={{ fontSize: 24, lineHeight: 1.05 }}>November 2026</div>
        <div className={sans} style={{ fontSize: 12.5, fontWeight: 700, color: T.orange, marginTop: 3 }}>Simulated, not MariBank data</div>
      </div>
      {tiles.map(([big, t], i) => (
        <Card key={t} tone="cream" style={{ ...abs(X0 + lw + tg + i * (tw + tg), TOP + 6, tw, 64), display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", borderTop: `3px solid ${T.orange}` }}>
          <span className="font-serif" style={{ fontSize: 26, lineHeight: 1, color: T.deep, whiteSpace: "nowrap" }}>{big}</span>
          <span className={sans} style={{ fontSize: 13, lineHeight: 1.2, marginTop: 4 }}>{t}</span>
        </Card>
      ))}

      {/* one rule, followed through the six steps */}
      <Label style={{ position: "absolute", left: X0, top: TOP + 88 }}>Follow one rule, consent timing, through the six steps</Label>
      {STEPS.map(([h, g], i) => {
        const x = X0 + i * (sw + gapS);
        const last = i === 5;
        return (
          <div key={h}>
            <div style={{ ...abs(x, TOP + 112, sw, 196), borderRadius: 12, overflow: "hidden", border: `1px solid ${T.line}`, boxSizing: "border-box", display: "flex", flexDirection: "column", background: T.white }}>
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
            {!last && <Arrow style={{ position: "absolute", left: x + sw + 2, top: TOP + 200, fontSize: 18 }} />}
          </div>
        );
      })}

      {/* 33 rules across seven dimensions */}
      <Card tone="white" style={{ ...abs(X0, by, CW, 152), padding: "12px 20px" }}>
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
            <b>Accuracy has the most rules</b> because so many Tier 1 decisions rest on checking a value against its evidence. This is a first, risk-based set, and the results say nothing about MariBank’s real defect rates.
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
  const py = TOP + 86;
  const ph = 200;
  const track = { x: 30, w: 330 };
  const ty = 98;
  return (
    <Frame p={p}>
      {[0, 1].map((i) => (
        <div key={i} style={{ ...abs(X0 + i * (half + 16), TOP + 4, half, 292), border: `1.5px dashed ${T.muted}`, borderRadius: 14, boxSizing: "border-box" }} />
      ))}
      {[
        ["Data control", "stops the bad record", "A preventive control at Gate 2: if consent isn’t confirmed, no offer is sent."],
        ["DQ threshold", "shows whether the data is fit for use", "Measured against a threshold agreed with the data owner; red goes on the dashboard and triggers remediation."],
      ].map(([a, b2, c], i) => (
        <div key={a + "t"} style={{ ...abs(X0 + i * (half + 16) + 18, TOP + 14, half - 36, 68) }}>
          <div className="font-serif" style={{ fontSize: 22, lineHeight: 1.1 }}><span style={{ color: T.orange }}>{a}</span> {b2}</div>
          <div className={sans} style={{ fontSize: 14, lineHeight: 1.3, marginTop: 5, color: T.muted }}>{c}</div>
        </div>
      ))}

      {/* left: record-level control */}
      <Card tone="white" style={{ ...abs(X0 + 12, py, half - 24, ph), padding: "10px 16px", overflow: "hidden" }}>
        <Label>Data control · preventive</Label>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 8 }}>
          <Card tone="cream" style={{ padding: "4px 10px", flex: 1 }}>
            <div className={sans} style={{ fontSize: 12, color: T.muted }}>Consent platform (the source of truth)</div>
            <div className={sans} style={{ fontSize: 14, fontWeight: 700 }}>Customer has opted out</div>
          </Card>
          <span className="font-serif" style={{ fontSize: 24, color: T.deep }}>≠</span>
          <Card tone="cream" style={{ padding: "4px 10px", flex: 1 }}>
            <div className={sans} style={{ fontSize: 12, color: T.muted }}>Feature-store copy of consent</div>
            <div className={sans} style={{ fontSize: 14, fontWeight: 700 }}>Still shows opted in</div>
          </Card>
        </div>
        <div style={{ position: "absolute", left: track.x, top: ty + 28, width: track.w + 92, height: 2, background: T.line }} />
        <div
          key={`rec-${p.run}`}
          className={sans}
          style={{ position: "absolute", top: ty + 10, left: track.x, width: 150, height: 38, transform: `translateX(${s >= 1 ? track.w - 192 : 0}px)`, transition: "transform 1.5s cubic-bezier(.4,0,.2,1)", background: s >= 1 ? "#FFF3EE" : T.white, border: `1.5px solid ${s >= 1 ? T.red.edge : T.ink}`, borderRadius: 8, padding: "3px 9px", fontSize: 12, lineHeight: 1.2, boxSizing: "border-box" }}
        >
          <b>Customer record</b>
          <br />
          copy says: opted in
        </div>
        <div style={{ position: "absolute", left: track.x + track.w - 12, top: ty + 6, display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
          <Gate n={2} size={30} />
          <span className={sans} style={{ fontSize: 12, fontWeight: 700, color: T.deep }}>Gate 2</span>
        </div>
        <div className={sans} style={{ position: "absolute", left: 16, right: 16, top: ty + 62, display: "flex", justifyContent: "flex-end", opacity: s >= 1 ? 1 : 0, transition: "opacity .5s 1.3s" }}>
          <span style={{ background: T.red.bg, color: T.red.text, border: `1.5px solid ${T.red.edge}`, borderRadius: 8, padding: "5px 12px", fontSize: 14, fontWeight: 700 }}>Blocked: no prompt until copies match</span>
        </div>
      </Card>

      {/* right: population threshold; R12's green and red lines are both 100% */}
      <Card tone="white" style={{ ...abs(X0 + half + 16 + 12, py, half - 24, ph), padding: "10px 16px", overflow: "hidden" }}>
        <Label>DQ threshold · detective</Label>
        <div className={sans} style={{ fontSize: 12.5, color: T.muted, marginTop: 3 }}>Consent copy match · the feature store’s consent equals the consent platform</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginTop: 6 }}>
          <span className="font-serif" style={{ fontSize: 42, lineHeight: 1, color: s >= 2 ? T.red.text : T.ink, transition: "color .6s" }}>{resultText(r12)}</span>
          <span className={sans} style={{ fontSize: 13, color: T.muted }}>{fmtInt(r12.failed)} failed of {fmtInt(r12.assessed)}</span>
        </div>
        <div style={{ position: "absolute", left: 16, right: 36, top: 112, height: 20, borderRadius: 10, background: T.cream, border: `1px solid ${T.line}`, overflow: "hidden" }}>
          <div key={`g-${p.run}`} style={{ width: s >= 2 ? `${((passRate(r12) - 99.9) / 0.1) * 100}%` : "0%", height: "100%", background: s >= 2 ? T.red.edge : T.line, transition: "width 1.4s cubic-bezier(.4,0,.2,1), background .6s" }} />
        </div>
        <div style={{ position: "absolute", right: 36, top: 104, width: 3, height: 36, background: T.green.edge, borderRadius: 2 }} />
        <div className={sans} style={{ position: "absolute", left: 16, top: 142, fontSize: 12, color: T.muted }}>← lower pass rate</div>
        <div className={sans} style={{ position: "absolute", right: 16, top: 142, fontSize: 12, fontWeight: 700, color: T.green.text, textAlign: "right" }}>threshold: 100% (zero tolerance)</div>
        <div className={sans} style={{ position: "absolute", left: 16, right: 16, top: 170, opacity: s >= 2 ? 1 : 0, transition: "opacity .5s .9s", display: "flex", alignItems: "center", gap: 10 }}>
          <StatusTag s="red" />
          <span style={{ fontSize: 13.5, fontWeight: 700, color: T.red.text }}>Any shortfall is red, so remediation by the owner is triggered</span>
        </div>
      </Card>

      {/* a worked example: how an opt-out can still be missed */}
      <Card tone="cream" style={{ ...abs(X0, py + ph + 22, CW, 172), padding: "10px 20px" }}>
        <Label>A worked example: how an opt-out can still be missed</Label>
        <div style={{ display: "flex", alignItems: "stretch", gap: 10, marginTop: 8, height: 118 }}>
          {[
            ["1", "Customer opts out", "Unsubscribes reach the consent platform in a nightly batch.", null],
            ["2", "Engine still shows opt-in", "Its copy of consent is refreshed only once a day.", "Consent timing check: the copy is updated within 24 hours"],
            ["3", "A prompt is sent anyway", "The engine acts on the old copy before it changes.", "Opt-out send check: catches any prompt sent after the opt-out"],
          ].map(([n, h, t, rule]) => (
            <div key={n} style={{ display: "contents" }}>
              <div style={{ flex: 1, background: T.white, border: `1px solid ${T.line}`, borderRadius: 10, padding: "10px 14px", display: "flex", flexDirection: "column" }}>
                <div className="font-serif" style={{ fontSize: 17, lineHeight: 1.1 }}><span style={{ color: T.orange }}>{n}</span> {h}</div>
                <div className={sans} style={{ fontSize: 13.5, lineHeight: 1.3, marginTop: 5 }}>{t}</div>
                {rule ? <div className={sans} style={{ fontSize: 12.5, fontWeight: 700, color: T.deep, marginTop: "auto" }}>{rule}</div> : null}
              </div>
              <span className="font-serif" style={{ alignSelf: "center", fontSize: 22, color: T.orange }}>→</span>
            </div>
          ))}
          <div style={{ flex: 1, background: T.red.bg, border: `1.5px solid ${T.red.edge}`, borderRadius: 10, padding: "10px 14px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.red.text }}>November result</div>
            <div className="font-serif" style={{ fontSize: 19, lineHeight: 1.15, color: T.red.text, marginTop: 4 }}>18 late updates, 7 prompts to 5 customers</div>
          </div>
        </div>
      </Card>
    </Frame>
  );
}

/* ------------------------------------------------------------------ 18 · results */

/** The five priority issues, in the report's order (Tables 7 and 8). */
const ISSUES: { n: number; issue: string; rules: string; failed: string; pass: string; contained: boolean; impact: string }[] = [
  { n: 1, issue: "Consent withdrawal", rules: "R11 with R33", failed: "18 delayed requests; 7 prompts to 5 customers", pass: "99.40% · 99.9995%", contained: false, impact: "Outdated consent used; potentially unauthorised outreach" },
  { n: 2, issue: "Duplicate response events", rules: "R26", failed: "11,700 event records", pass: "98.70%", contained: false, impact: "Distorted ROI and model feedback" },
  { n: 3, issue: "Unmapped MCCs", rules: "R19", failed: "34,661 transactions", pass: "97.10%", contained: true, impact: "Missed cross-selling" },
  { n: 4, issue: "Consent copies", rules: "R12", failed: "640 combinations", pass: "99.98%", contained: true, impact: "Recommendations suppressed" },
  { n: 5, issue: "Missing income", rules: "R8", failed: "1,200 customers", pass: "97.60%", contained: true, impact: "Eligible customers excluded" },
];

export function Results(p: NewProps) {
  const tw = 790;
  const rx = X0 + tw + 20;
  const rw = CW - tw - 20;
  const y0 = TOP + 96;
  const tiles: [string, string, "ink" | "green" | "amber" | "red"][] = [
    [String(COUNTS.rules), "rules tested", "ink"],
    [String(COUNTS.green), "green", "green"],
    [String(COUNTS.amber), "amber", "amber"],
    [String(COUNTS.red), "red", "red"],
  ];
  return (
    <Frame p={p}>
      {/* the dashboard in four numbers */}
      {tiles.map(([big, t, tone], i) => {
        const c = tone === "ink" ? { bg: T.ink, fg: T.white, edge: T.ink } : { bg: STATUS_STYLE[tone].bg, fg: STATUS_STYLE[tone].text, edge: STATUS_STYLE[tone].edge };
        return (
          <div key={t} style={{ ...abs(X0 + i * 160, TOP + 4, 150, 64), background: c.bg, color: c.fg, border: `1.5px solid ${c.edge}`, borderRadius: 12, boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
            <span className="font-serif" style={{ fontSize: 36, lineHeight: 1 }}>{big}</span>
            <span className={sans} style={{ fontSize: 14, fontWeight: 700 }}>{t}</span>
          </div>
        );
      })}
      <div className={sans} style={{ ...abs(X0 + 4 * 160 + 12, TOP + 4, CW - 4 * 160 - 12, 64), display: "flex", flexDirection: "column", justifyContent: "center", fontSize: 14, lineHeight: 1.35 }}>
        <span><b>The six red rules form 5 issues</b>, as the two consent rules relate to only 1 issue.</span>
        <span style={{ color: T.muted, fontSize: 12.5 }}>Simulated scenario, 1–30 November 2026, not MariBank data.</span>
      </div>

      {/* the five issues, in priority order */}
      <Label style={{ position: "absolute", left: X0, top: TOP + 82 }}>The five priority issues</Label>
      <Table
        x={X0}
        y={y0 + 6}
        w={tw}
        cols={[{ h: "Issue and what it causes", w: 3.1 }, { h: "What failed", w: 2.3 }, { h: "Pass rate", w: 1.3 }, { h: "In November", w: 1.4 }]}
        rows={ISSUES.map((i) => [
          <div key="i" style={{ display: "flex", gap: 10, alignItems: "baseline" }}>
            <span className="font-serif" style={{ fontSize: 22, lineHeight: 1, color: T.orange }}>{i.n}</span>
            <span>
              <span className="font-serif" style={{ fontSize: 17, lineHeight: 1.1, fontWeight: 400 }}>{i.issue}</span>
              <br />
              <span style={{ fontSize: 13, color: T.muted }}>{i.impact}</span>
            </span>
          </div>,
          i.failed,
          i.pass,
          <div key="c" style={{ display: "flex", alignItems: "center", gap: 7, fontWeight: 700, color: i.contained ? T.green.text : T.red.text }}>
            <span style={{ width: 9, height: 9, borderRadius: "50%", background: i.contained ? T.green.edge : T.red.edge, flexShrink: 0 }} />
            {i.contained ? "Contained" : "Not contained"}
          </div>,
        ])}
        fs={14}
        headH={30}
        pad="9px 12px"
        boldFirst={false}
        rowBg={(i) => (i % 2 ? T.white : "#FFFAF6")}
      />

      {/* why consent ranks first */}
      <div style={{ ...abs(rx, y0 + 6, rw, 355), background: T.ink, color: T.white, borderRadius: 14, padding: "20px 22px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
        <Label color={T.orange}>Why consent ranks first</Label>
        <div className="font-serif" style={{ fontSize: 46, lineHeight: 1, marginTop: 12 }}>99.9995%</div>
        <div className={sans} style={{ fontSize: 14, opacity: 0.85, marginTop: 4 }}>pass rate of the opt-out send check</div>
        <div className={sans} style={{ fontSize: 15, marginTop: 18, color: T.orange, fontWeight: 700 }}>and yet</div>
        <div className="font-serif" style={{ fontSize: 22, lineHeight: 1.2, marginTop: 4 }}>7 prompts reached 5 customers who had already opted out.</div>
        <div className={sans} style={{ fontSize: 14, lineHeight: 1.35, marginTop: "auto", paddingTop: 12, borderTop: "1px solid rgba(255,255,255,0.2)", opacity: 0.9 }}>
          A failure rate alone cannot tell us how much a failure matters. Duplicate events and unmapped MCCs fail more often, but less severely.
        </div>
      </div>
    </Frame>
  );
}

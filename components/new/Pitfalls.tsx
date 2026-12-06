"use client";

/**
 * Section 05, after the results: pitfalls ranked by consequence, root causes as hypotheses, and remediation with
 * prevention (report Section 08, Table 8, Figure 8, Figure 9, Table 9; Appendix J). Counts and thresholds follow the report.
 * All counts are hypothetical, from the simulated November 2026 test.
 */
import { RULE } from "@/data/dq";
import { Card, Frame, Label, T, X0, CW, abs, type NewProps } from "./ui";
import { Arrow, END, TOP, Table } from "./ReportUI";

const sans = "font-sans";
const RIGHT = X0 + CW;

const dot = (c: string, s = 9) => <span style={{ width: s, height: s, borderRadius: "50%", background: c, flexShrink: 0, display: "inline-block" }} />;

/** "97.10% · target 99.5%, red below 98%" from the rule's own two lines; rules at 100 / 100 read "target 100%". */
function line(id: string, shown: string) {
  const r = RULE(id);
  return r.green === 100 && r.red === 100 ? `${shown} · target 100%` : `${shown} · target ${r.green}%, red below ${r.red}%`;
}

/* ------------------------------------------------------------------ A · pitfalls */

const PITFALLS: {
  n: number;
  quote: string;
  cde: string;
  ids: string;
  tier: string;
  what: string;
  rates: string[];
  contained: boolean;
  because: string;
}[] = [
  {
    n: 1,
    quote: "Customer said stop. We still sent.",
    cde: "Consent effective time, prompt dispatch time",
    ids: "C10, C23",
    tier: "Tier 1 · timeliness, consistency",
    what: "7 prompts after “stop”, to 5 customers. 18 of 3,000 withdrawals late.",
    rates: [line("R33", "99.9995%") + " (R33)", line("R11", "99.40%") + " (R11)"],
    contained: false,
    because: "reached customers; potential regulatory breach, lost trust.",
  },
  {
    n: 2,
    quote: "One tap, counted twice.",
    cde: "Response event ID",
    ids: "C20",
    tier: "Tier 2 · uniqueness",
    what: "11,700 of 900,000 response events stored twice.",
    rates: [line("R26", "98.70%") + " (R26)"],
    contained: false,
    because: "reached reports; overstated campaign effect.",
  },
  {
    n: 3,
    quote: "New shop code, no category.",
    cde: "Merchant category code, category map",
    ids: "C18, RD01",
    tier: "Tier 2 · coverage",
    what: "34,661 of 1.2 million card transactions have no category.",
    rates: [line("R19", "97.10%") + " (R19)"],
    contained: true,
    because: "no wrong offer sent, but cross-selling is missed.",
  },
  {
    n: 4,
    quote: "Two consent records disagree.",
    cde: "Consent permission",
    ids: "C07",
    tier: "Tier 1 · consistency",
    what: "640 of 4 million consent records differ from the master.",
    rates: [line("R12", "99.98%") + " (R12)"],
    contained: true,
    because: "offer blocked, but appropriate offers are suppressed.",
  },
  {
    n: 5,
    quote: "Never asked, so cannot offer.",
    cde: "Annual income",
    ids: "C04",
    tier: "Tier 1 · completeness",
    what: "1,200 of 50,000 customers have no income on file.",
    rates: [line("R8", "97.60%") + " (R8)"],
    contained: true,
    because: "offer blocked, but potentially eligible customers are excluded.",
  },
];

export function Pitfalls(p: NewProps) {
  const gap = 12;
  const cw = (CW - 4 * gap) / 5;
  const cy = TOP + 2;
  const ch = 322;
  const chainY = cy + ch + 12;
  const boxes: [string, string][] = [
    ["Data quality defect", "New merchant codes are not added to the category map."],
    ["Customer data", "Travel spend drops out of the spending profile."],
    ["NBA engine", "A suitable card offer may be missed; insights understate travel."],
    ["Business consequence", "Missed cross-selling, inaccurate segments, weaker insights."],
  ];
  const aw = 30;
  const bw = (CW - 3 * aw) / 4;
  return (
    <Frame p={p}>
      {PITFALLS.map((f, i) => {
        const c = f.contained ? T.amber : T.red;
        return (
          <Card
            key={f.n}
            tone="white"
            style={{ ...abs(X0 + i * (cw + gap), cy, cw, ch), borderTop: `4px solid ${c.edge}`, padding: "11px 13px 11px", display: "flex", flexDirection: "column" }}
          >
            <div style={{ display: "flex", gap: 8, alignItems: "baseline" }}>
              <span className="font-serif" style={{ fontSize: 24, lineHeight: 1, color: T.orange }}>{f.n}</span>
              <span className="font-serif" style={{ fontSize: 17, lineHeight: 1.18 }}>“{f.quote}”</span>
            </div>
            <div className={sans} style={{ fontSize: 12.5, lineHeight: 1.3, color: T.muted, marginTop: 9 }}>
              {f.cde} <span style={{ whiteSpace: "nowrap" }}>({f.ids})</span>
            </div>
            <div className={sans} style={{ fontSize: 12.5, lineHeight: 1.3, fontWeight: 700, marginTop: 3 }}>{f.tier}</div>
            <div className={sans} style={{ fontSize: 13.5, lineHeight: 1.3, marginTop: 9, paddingTop: 8, borderTop: `1px solid ${T.line}` }}>{f.what}</div>
            <div className={sans} style={{ fontSize: 12.5, lineHeight: 1.3, color: T.muted, marginTop: 8 }}>
              {f.rates.map((r) => (
                <div key={r}>{r}</div>
              ))}
            </div>
            <div className={sans} style={{ marginTop: "auto", paddingTop: 8, borderTop: `1px solid ${T.line}`, fontSize: 13, lineHeight: 1.3 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 7, fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase", fontSize: 12, color: c.text }}>
                {dot(c.edge)}
                {f.contained ? "Contained" : "Uncontained"}
              </div>
              <div style={{ marginTop: 3 }}>{f.because}</div>
            </div>
          </Card>
        );
      })}

      {/* pitfall 3, followed through */}
      <Label style={{ position: "absolute", left: X0, top: chainY }}>Follow pitfall 3 through</Label>
      {boxes.map(([h, t], i) => (
        <div key={h}>
          <Card
            tone={i === 3 ? "peach" : "cream"}
            style={{ ...abs(X0 + i * (bw + aw), chainY + 20, bw, 66), padding: "7px 12px", display: "flex", flexDirection: "column", justifyContent: "center" }}
          >
            <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: T.deep }}>{h}</div>
            <div className={sans} style={{ fontSize: 13.5, lineHeight: 1.28, marginTop: 2 }}>{t}</div>
          </Card>
          {i < 3 ? <Arrow style={{ position: "absolute", left: X0 + i * (bw + aw) + bw + 5, top: chainY + 40 }} /> : null}
        </div>
      ))}
      <div className="font-serif" style={{ ...abs(X0, chainY + 94, CW), fontSize: 16, fontStyle: "italic", lineHeight: 1.2 }}>
        Controls blocked wrong offers, but good offers were lost too.
      </div>
      <div className={sans} style={{ ...abs(X0, 646, 700), fontSize: 12, color: T.muted, whiteSpace: "nowrap" }}>
        Illustrative scenario · hypothetical counts
      </div>
    </Frame>
  );
}

/* ------------------------------------------------------------------ B · root causes */

const EVIDENCE: [string, string][] = [
  ["Source records", "Was the data wrong when it arrived?"],
  ["System logs", "What ran or changed, and when?"],
  ["Lineage", "Where on the path did the data change?"],
  ["Reconciliation", "Do the source and the target agree?"],
];

const HOPS: { stage: string; text: string; ev: string; verdict?: "break" | "ok" }[] = [
  { stage: "Symptom", text: "Rule R19 turns red: valid codes are missing from the map.", ev: "Dashboard: coverage is below target" },
  { stage: "Features", text: "Spending profile: travel spend drops out.", ev: "Profile has no category for the new codes" },
  { stage: "Curate", text: "Category map: the new code is not in the map.", ev: "Evidence: version history; codes vs map", verdict: "break" },
  { stage: "Capture", text: "Card platform: the transaction carries the code.", ev: "Passes the code check", verdict: "ok" },
  { stage: "Source", text: "Card scheme release: the new merchant code is issued.", ev: "Evidence: scheme release; the code is valid", verdict: "ok" },
];

const CATEGORIES: { name: string; text: string; hit: boolean }[] = [
  { name: "Manual data entry", text: "One amber rule only: birth dates keyed as 1 January.", hit: true },
  { name: "External parties", text: "None: the scheme’s codes were valid.", hit: false },
  { name: "Program logic or transformation", text: "Code map not updated (3), no send-time check (1), events reprocessed (2), intraday changes missed (4).", hit: true },
  { name: "Data operations", text: "Nightly batch (1), app release (2), daily sync (4).", hit: true },
  { name: "End-user computing", text: "None; critical spreadsheets still need controls.", hit: false },
];

export function RootCauses(p: NewProps) {
  const s = HOPS.length - 1; // the whole walk is shown at once
  const lw = 252;
  const mx = X0 + lw + 16;
  const mw = 556;
  const rx = mx + mw + 16;
  const rw = RIGHT - rx;
  const y0 = TOP + 24;
  return (
    <Frame p={p}>
      {/* left: four kinds of evidence */}
      <Label style={{ position: "absolute", left: X0, top: TOP + 2 }}>Four kinds of evidence</Label>
      {EVIDENCE.map(([h, t], i) => (
        <Card key={h} tone="cream" style={{ ...abs(X0, y0 + i * 72, lw, 64), padding: "6px 14px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div className="font-serif" style={{ fontSize: 16, lineHeight: 1.1 }}>{h}</div>
          <div className={sans} style={{ fontSize: 12.5, lineHeight: 1.25, color: T.muted, marginTop: 2 }}>{t}</div>
        </Card>
      ))}

      {/* centre: walk back from the symptom */}
      <Label style={{ position: "absolute", left: mx, top: TOP + 2 }}>Walk back from the symptom: merchant code (C18)</Label>
      {HOPS.map((h, i) => {
        const on = i <= s;
        const c = h.verdict === "break" ? T.red : h.verdict === "ok" ? T.green : null;
        const showV = on && c;
        return (
          <div key={h.stage}>
            <Card
              tone="white"
              style={{
                ...abs(mx, y0 + i * 58, mw, 52),
                padding: "4px 14px",
                display: "flex",
                alignItems: "center",
                gap: 14,
                opacity: on ? 1 : 0.35,
                                borderLeft: `5px solid ${showV ? c.edge : T.sand}`,
                background: showV && h.verdict === "break" ? T.red.bg : T.white,
              }}
            >
              <span className="font-serif" style={{ fontSize: 17, width: 78, flexShrink: 0, color: T.deep }}>{h.stage}</span>
              <span style={{ flex: 1 }}>
                <div className={sans} style={{ fontSize: 14, lineHeight: 1.25, fontWeight: 600 }}>{h.text}</div>
                <div className={sans} style={{ fontSize: 12.5, lineHeight: 1.25, color: T.muted, marginTop: 2 }}>{h.ev}</div>
              </span>
              {showV ? (
                <span className={sans} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 800, letterSpacing: "0.06em", color: c.text, flexShrink: 0 }}>
                  {dot(c.edge)}
                  {h.verdict === "break" ? "BREAK" : "OK"}
                </span>
              ) : null}
            </Card>
            {i < HOPS.length - 1 ? (
              <span className="font-serif" style={{ position: "absolute", left: mx + 40, top: y0 + i * 58 + 52, fontSize: 12, lineHeight: "6px", color: T.orange, opacity: i < s ? 1 : 0.35 }}>↓</span>
            ) : null}
          </div>
        );
      })}
      <div className="font-serif" style={{ ...abs(mx, y0 + 4 * 58 + 56, mw), fontSize: 14, fontStyle: "italic", lineHeight: 1.25 }}>
        Start at the symptom and test each hop until the data is right again. The break is the hop in between.
      </div>

      {/* right: the verdict against the five root-cause categories */}
      <Label style={{ position: "absolute", left: rx, top: TOP + 2 }}>Verdict · (n) is the pitfall</Label>
      {(() => {
        const hs = [46, 46, 80, 46, 46];
        let y = y0;
        return CATEGORIES.map((c, i) => {
          const top = y;
          y += hs[i] + 8;
          return (
            <Card key={c.name} tone="white" style={{ ...abs(rx, top, rw, hs[i]), padding: "6px 12px", borderLeft: `5px solid ${c.hit ? T.orange : T.sand}`, display: "flex", flexDirection: "column", justifyContent: "center", opacity: c.hit ? 1 : 0.85 }}>
              <div className={sans} style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.2 }}>{c.name}</div>
              <div className={sans} style={{ fontSize: 12.5, lineHeight: 1.25, color: T.muted, marginTop: 2 }}>{c.text}</div>
            </Card>
          );
        });
      })()}
      <div className={sans} style={{ ...abs(rx, y0 + 46 * 4 + 80 + 5 * 8 + 2, rw), fontSize: 12.5, lineHeight: 1.3, color: T.muted }}>
        Missing income (5) is a fitness-for-purpose gap: the data collected was fit for savings, not for credit.
      </div>

      {/* defect to business consequence: unmapped merchant codes */}
      <Label style={{ position: "absolute", left: X0, top: y0 + 4 * 58 + 100 }}>Defect to business consequence · <span style={{ color: T.ink }}>if Daniel’s airline carried a newly issued code</span></Label>
      {(
        [
          ["Defect", "The new merchant code is missing from the category map."],
          ["Customer data", "Daniel’s flight is not classed as travel and drops out of his profile."],
          ["Engine", "The no-FX-fee card is never ranked for him."],
          ["Consequence", "A good offer is missed, and insights understate travel."],
        ] as [string, string][]
      ).map(([h, t], i) => {
        const cw2 = (lw + 16 + mw - 3 * 26) / 4;
        const last = i === 3;
        return (
          <div key={h}>
            <div className={sans} style={{ ...abs(X0 + i * (cw2 + 26), y0 + 4 * 58 + 120, cw2, 60), background: last ? T.ink : T.cream, color: last ? T.white : T.ink, borderRadius: 10, borderLeft: `5px solid ${T.orange}`, padding: "6px 10px", boxSizing: "border-box", fontSize: 12.5, lineHeight: 1.28 }}>
              <b style={{ color: last ? T.orange : T.deep }}>{h}: </b>{t}
            </div>
            {i < 3 && <span className="font-serif" style={{ position: "absolute", left: X0 + i * (cw2 + 26) + cw2 + 5, top: y0 + 4 * 58 + 134, fontSize: 18, color: T.orange }}>→</span>}
          </div>
        );
      })}

      {/* bottom line */}
      <div className="font-serif" style={{ ...abs(X0, END - 36, CW, 36), background: T.ink, color: T.white, borderRadius: 10, display: "flex", alignItems: "center", padding: "0 22px", fontSize: 17, boxSizing: "border-box" }}>
        Each cause stays a hypothesis until its owner confirms it with evidence. Only then is the fix designed.
      </div>
    </Frame>
  );
}

/* ------------------------------------------------------------------ C · remediation and prevention */

const FIXES: [string, string, string, string, string, string][] = [
  ["Consent withdrawal", "C10, C23", "Suppress outreach, add a send-time check, investigate.", "One real-time consent service.", "Head of Marketing; DPO oversight", "Both rules 100% for 14 days"],
  ["Duplicate events", "C20", "De-duplicate, reconcile outcomes, correct reports.", "Process each event once (idempotent), validated pipeline.", "Head of Marketing; Technology", "No more than 0.1% duplicates for two weeks"],
  ["Unmapped codes", "C18, RD01", "Map the codes, rebuild features.", "Mapping built into scheme-release change control.", "Head of Cards", "At least 99.5% for three weekly runs"],
  ["Consent copies", "C07", "Refresh, keep suppression until reconciled.", "The same shared consent service.", "Head of Marketing", "100% match for 14 days"],
  ["Missing income", "C04", "Obtain verified income where relevant to credit.", "Proportionate income collection.", "Head of Credit Risk", "At least 99.5% for a month"],
];

export function FixPrevent(p: NewProps) {
  const th = 30;
  const rowH = 48;
  const ty = TOP + 12;
  const tEnd = ty + th + FIXES.length * rowH + 6;
  const colGap = 14;
  const cw = (CW - 2 * colGap) / 3;
  const cols: [string, string, string][] = [
    ["Preventive", "stop bad data entering", "Mandatory-field and valid-value checks, fail-closed consent, reference data change control, idempotent processing."],
    ["Detective", "spot it quickly", "DQ dashboard, source-to-target reconciliation, anomaly detection, checks for prompts after withdrawal."],
    ["Corrective", "put it right", "Correct defective data, rebuild features, correct financial reporting, implement and verify remediation."],
  ];
  const cy = tEnd + 42;
  return (
    <Frame p={p}>
      <Table
        x={X0}
        y={ty}
        w={CW}
        cols={[{ h: "Pitfall", w: 1.5 }, { h: "Tactical fix", w: 2 }, { h: "Strategic fix", w: 2 }, { h: "Owner", w: 1.5 }, { h: "Retest", w: 1.6 }]}
        rows={FIXES.map(([n, ids, tac, str, own, ret], i) => [
          <div key="n">
            <span className="font-serif" style={{ color: T.orange, fontSize: 17, marginRight: 8, fontWeight: 400 }}>{i + 1}</span>
            {n} <span style={{ fontSize: 12, fontWeight: 400, color: T.muted }}>({ids})</span>
          </div>,
          tac,
          str,
          own,
          ret,
        ])}
        fs={13}
        headH={th}
        pad="5px 10px"
        rowBg={(i) => (i % 2 ? T.white : "#FFFAF6")}
        rowStyle={() => ({ minHeight: rowH })}
      />
      <div className="font-serif" style={{ ...abs(X0, tEnd + 10, CW), fontSize: 16, fontStyle: "italic", lineHeight: 1.2 }}>
        Close an issue only when the cause is validated and the control is tested.
      </div>
      {cols.map(([h, sub, t], i) => (
        <Card key={h} tone="cream" style={{ ...abs(X0 + i * (cw + colGap), cy, cw, 88), padding: "9px 14px" }}>
          <div className="font-serif" style={{ fontSize: 18, lineHeight: 1.1 }}>
            <span style={{ color: T.orange }}>{h}</span> <span style={{ fontSize: 14, color: T.muted }}>· {sub}</span>
          </div>
          <div className={sans} style={{ fontSize: 13, lineHeight: 1.3, marginTop: 5 }}>{t}</div>
        </Card>
      ))}
      <div className={sans} style={{ ...abs(X0, cy + 96, CW, 34), background: T.ink, color: T.white, borderRadius: 10, display: "flex", alignItems: "center", gap: 16, padding: "0 18px", boxSizing: "border-box", fontSize: 13.5 }}>
        <Label color={T.orange} style={{ whiteSpace: "nowrap" }}>AI helps</Label>
        <span>Anomaly detection, predictive modelling, suggested corrections. <b>AI suggests; owners approve.</b> It never overwrites consent, income or eligibility data.</span>
      </div>
    </Frame>
  );
}

/* ------------------------------------------------------------------ appendix · root causes of all 12 */

const ALL12: { name: string; id: string; amber?: boolean; cde: string; failed: string; cause: string; cat: string; contained: boolean }[] = [
  { name: "Consent timing", id: "R11", cde: "C10", failed: "18 of 3,000 withdrawals over 24 hours", cause: "Nightly unsubscribe batch", cat: "4 · Operations", contained: false },
  { name: "Prompts after withdrawal", id: "R33", cde: "C10, C23", failed: "7 prompts to 5 customers", cause: "No authoritative send-time check", cat: "3 · Program logic", contained: false },
  { name: "Duplicate response events", id: "R26", cde: "C20", failed: "11,700 of 900,000 duplicates", cause: "Reprocessing after timeout; app release", cat: "3, 4", contained: false },
  { name: "Unmapped merchant codes", id: "R19", cde: "C18", failed: "34,661 of 1.2 million unmapped", cause: "New scheme codes not mapped", cat: "3 · Program logic", contained: true },
  { name: "Consent copies", id: "R12", cde: "C07", failed: "640 of 4 million", cause: "Feature store copies once a day", cat: "3, 4", contained: true },
  { name: "Missing income", id: "R8", cde: "C04", failed: "1,200 of 50,000", cause: "Savings onboarding does not collect income", cat: "Fitness-for-purpose gap", contained: true },
  { name: "Customer ID uniqueness", id: "R1", amber: true, cde: "C01", failed: "140 customers with two IDs", cause: "New ID issued on re-onboarding", cat: "3 · Program logic", contained: true },
  { name: "Birth date plausibility", id: "R7", amber: true, cde: "C03", failed: "400 dates without the year-only flag", cause: "1 January keyed by hand", cat: "1 · Manual entry", contained: true },
  { name: "Income timeliness", id: "R9", amber: true, cde: "C05", failed: "1,440 of 40,000 stale", cause: "Income not refreshed after 12 months", cat: "4 · Operations", contained: true },
  { name: "Consent completeness", id: "R10", amber: true, cde: "C07–C09", failed: "960 blank records", cause: "New purpose added without defaults", cat: "4 · Operations", contained: true },
  { name: "Account status consistency", id: "R14", amber: true, cde: "C12", failed: "15 accounts", cause: "Rule misses late merchant credits", cat: "3 · Program logic", contained: true },
  { name: "Balance snapshot timeliness", id: "R21", amber: true, cde: "C19", failed: "1 of 30 snapshots late", cause: "Overnight batch overran", cat: "4 · Operations", contained: true },
];

export function AppRootCauses(p: NewProps) {
  return (
    <Frame p={p}>
      <Label style={{ position: "absolute", left: X0, top: TOP - 6 }}>
        Categories: 1 manual entry · 2 external parties · 3 program logic or transformation · 4 data operations · 5 end-user computing
      </Label>
      <Table
        x={X0}
        y={TOP + 14}
        w={CW}
        cols={[{ h: "Rule", w: 2.1 }, { h: "CDE", w: 0.8 }, { h: "What failed", w: 2.3 }, { h: "Root cause hypothesis", w: 2.6 }, { h: "Category", w: 1.5 }, { h: "Contained", w: 0.9 }]}
        rows={ALL12.map((r) => [
          <span key="r" style={{ display: "flex", alignItems: "center", gap: 8 }}>
            {dot(r.amber ? T.amber.edge : T.red.edge)}
            <span>
              {r.name} <span style={{ fontWeight: 400, color: T.muted, fontSize: 12 }}>({r.id})</span>
            </span>
          </span>,
          r.cde,
          r.failed,
          r.cause,
          r.cat,
          <span key="c" style={{ fontWeight: 700, color: r.contained ? T.green.text : T.red.text }}>{r.contained ? "Yes" : "No"}</span>,
        ])}
        fs={13}
        headH={28}
        pad="5px 10px"
        rowBg={(i) => (i % 2 ? T.white : "#FFFAF6")}
      />
      <div className={sans} style={{ ...abs(X0, 646, 1100), fontSize: 12, color: T.muted, whiteSpace: "nowrap" }}>
        Red dot: red rule · amber dot: amber rule. Categories are our mapping; causes are hypotheses until owners confirm. Counts are hypothetical.
      </div>
    </Frame>
  );
}

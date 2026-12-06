"use client";

/**
 * Slides 14-16: one illustrative case study, followed end to end. Daniel's airline payment carries a merchant category
 * code (MCC) that the category map (RD01) does not hold, so rule R19 (MCC coverage) turns red. Slide 14 measures and
 * reports it, slide 15 investigates the root cause and assesses impact, slide 16 remediates and sustains the fix.
 * Sources: report Sections 07-08 (Table 6, Figure 7, Figure 8, Table 7 scenario 1, Table 8 row 1, Figure 9, AI/ML
 * checks) and Appendix H (Tables H1, H2). All values are the report's illustrative scenario, not MariBank findings.
 */
import type { ReactNode } from "react";
import { AlertTriangle, ArrowLeft, ArrowRight, BarChart3, Check, FileSearch, GitBranch, Scale, ScrollText, Search, ShieldCheck, Sparkles, Target, UserCheck, Users, Wrench } from "lucide-react";
import { useDeckNav } from "@/components/deck/Journey";
import { Card, Frame, InsightBar, Label, T, X0, CW, abs, type NewProps } from "./ui";
import { TOP } from "./ReportUI";

const sans = "font-sans";
const PEACH_EDGE = "#FFD2B8";

/* ------------------------------------------------------------------ shared: the case journey strip */

const JOURNEY: { name: string; phase: string }[] = [
  { name: "Measure and report", phase: "Phase 4 · steps 10, 13" },
  { name: "Investigate root cause", phase: "Phase 4 · step 11" },
  { name: "Assess impact", phase: "Phase 4 · step 12" },
  { name: "Remediate", phase: "Phase 5 · step 14" },
  { name: "Retest", phase: "Phase 5 · step 14" },
  { name: "Monitor", phase: "Phase 5 · step 15" },
];

/** The six-stage journey of the case, with the stages this slide covers highlighted. Height 40. */
function CaseStrip({ on }: { on: number[] }) {
  const { goId, numOf } = useDeckNav();
  const n13 = numOf("new-test");
  const lw = 190;
  const g = 14;
  const cw = (CW - lw - 6 * g) / 6;
  const first = Math.min(...on);
  return (
    <>
      <div className={sans} onClick={() => goId("new-test")} style={{ ...abs(X0, TOP, lw, 40), cursor: "pointer", borderRadius: 10, background: T.ink, color: T.white, boxSizing: "border-box", padding: "0 12px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.orange, lineHeight: 1.2 }}>Case journey</div>
        <div style={{ fontSize: 12, lineHeight: 1.25, marginTop: 1 }}>DQ lifecycle phases{n13 ? `, Slide ${n13}` : ""}</div>
      </div>
      {JOURNEY.map((j, i) => {
        const x = X0 + lw + g + i * (cw + g);
        const active = on.includes(i);
        const done = i < first;
        return (
          <div key={j.name}>
            <div className={sans} style={{ ...abs(x, TOP, cw, 40), borderRadius: 10, background: active ? T.orange : done ? T.peach : T.white, color: active ? T.white : T.ink, border: `1px solid ${active ? T.orange : done ? PEACH_EDGE : T.line}`, boxSizing: "border-box", padding: "0 10px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 12.5, fontWeight: 700, lineHeight: 1.15, whiteSpace: "nowrap" }}>
                {done ? <Check size={13} strokeWidth={3} color={T.deep} /> : null}
                {j.name}
              </div>
              <div style={{ fontSize: 12, lineHeight: 1.2, marginTop: 1, color: active ? "#FFE3D2" : T.muted, whiteSpace: "nowrap" }}>{j.phase}</div>
            </div>
            {i < JOURNEY.length - 1 ? (
              <span style={{ ...abs(x + cw, TOP + 12, g, 16), display: "flex", alignItems: "center", justifyContent: "center" }}>
                <ArrowRight size={14} strokeWidth={2.75} color={T.orange} />
              </span>
            ) : null}
          </div>
        );
      })}
    </>
  );
}

/** "Slide N →" as a clickable pill. */
function NextPill({ id, text, dark = false }: { id: string; text: string; dark?: boolean }) {
  const { goId, numOf } = useDeckNav();
  const n = numOf(id);
  return (
    <button type="button" onClick={() => goId(id)} className={sans} style={{ all: "unset", cursor: "pointer", borderRadius: 999, background: dark ? T.ink : T.orange, color: T.white, padding: "5px 12px", fontSize: 12.5, fontWeight: 700, display: "inline-flex", alignItems: "center", gap: 6, whiteSpace: "nowrap" }}>
      {text}
      {n ? ` · Slide ${n}` : ""}
      <ArrowRight size={14} strokeWidth={2.5} />
    </button>
  );
}

function IllustrativeTag({ text = "Illustrative · not MariBank data" }: { text?: string }) {
  return (
    <span className={sans} style={{ fontSize: 12, fontWeight: 700, color: T.white, background: T.ink, borderRadius: 999, padding: "1px 8px", whiteSpace: "nowrap" }}>
      {text}
    </span>
  );
}

const Y = TOP + 52; // content starts below the journey strip

/* ------------------------------------------------------------------ slide 14: measure and report */

type S = "g" | "a" | "r" | "";
const DIMS = ["Acc", "Com", "Conf", "Cons", "Cov", "Time", "Uniq"];
/** Worst status per CDE group and dimension in the report's illustrative scenario (Figure 7; red and amber rules from Table 6). */
const GRID: { name: string; cells: S[] }[] = [
  { name: "Customer identity", cells: ["g", "g", "a", "", "", "", "a"] },
  { name: "Income", cells: ["g", "r", "", "", "", "a", ""] },
  { name: "Credit standing", cells: ["g", "", "", "g", "", "", ""] },
  { name: "Marketing consent", cells: ["", "a", "g", "r", "", "r", ""] },
  { name: "Product holdings", cells: ["g", "", "", "a", "", "", ""] },
  { name: "Offer eligibility", cells: ["g", "", "", "g", "", "", ""] },
  { name: "Card transactions", cells: ["g", "", "g", "", "r", "", "g"] },
  { name: "Savings balances", cells: ["g", "", "", "", "", "a", ""] },
  { name: "Offer responses", cells: ["", "", "", "g", "", "g", "r"] },
  { name: "Prompt dispatch", cells: ["", "", "", "", "", "g", ""] },
];
const CELL = { g: T.green, a: T.amber, r: T.red } as const;
const MCC_ROW = 6;
const MCC_COL = 4;

const RULE_STEPS: { h: string; step: string; t: string }[] = [
  { h: "Business requirement", step: "Lifecycle step 3", t: "Valid merchant codes must map to approved spending categories" },
  { h: "Profiling", step: "Lifecycle step 5", t: "Merchant code frequencies, reference data, unmapped values" },
  { h: "Classification", step: "Lifecycle step 6", t: "External reference data and the associated internal mappings" },
  { h: "Technical rule", step: "Lifecycle step 8", t: "Validate transaction MCCs against the approved mapping table" },
];

const USES: { icon: ReactNode; h: string; t: string }[] = [
  { icon: <BarChart3 size={16} color={T.white} />, h: "Monitor", t: "Every CDE and dimension daily against its owner’s threshold" },
  { icon: <Target size={16} color={T.white} />, h: "Prioritise", t: "Rank by customer, regulatory and financial consequence" },
  { icon: <Users size={16} color={T.white} />, h: "Escalate", t: "Red rules to their owner; open issues to the DGC monthly" },
  { icon: <Wrench size={16} color={T.white} />, h: "Act", t: "Each red issue gets an owner, a root cause and a retest" },
];

/** A threshold gauge from LO% to 100%: red below the red line, amber between, green at or above the green line. */
function Gauge({ x, y, w, value }: { x: number; y: number; w: number; value: number }) {
  const lo = 96;
  const px = (v: number) => ((v - lo) / (100 - lo)) * w;
  const red = 98;
  const green = 99.5;
  const bh = 16;
  return (
    <div style={abs(x, y, w, 64)}>
      <div style={{ ...abs(0, 22, px(red), bh), background: T.red.bg, border: `1px solid ${T.red.edge}`, borderRadius: "6px 0 0 6px", boxSizing: "border-box" }} />
      <div style={{ ...abs(px(red), 22, px(green) - px(red), bh), background: T.amber.bg, borderTop: `1px solid ${T.amber.edge}`, borderBottom: `1px solid ${T.amber.edge}`, boxSizing: "border-box" }} />
      <div style={{ ...abs(px(green), 22, w - px(green), bh), background: T.green.bg, border: `1px solid ${T.green.edge}`, borderRadius: "0 6px 6px 0", boxSizing: "border-box" }} />
      {/* the threshold lines */}
      {[
        { v: red, t: "Red line 98%", c: T.red.text },
        { v: green, t: "Green 99.5%", c: T.green.text },
      ].map((l) => (
        <div key={l.v} className={sans} style={{ ...abs(px(l.v) - 60, 0, 120, 18), textAlign: "center", fontSize: 12, fontWeight: 700, color: l.c, whiteSpace: "nowrap" }}>
          {l.t}
        </div>
      ))}
      {/* the result marker */}
      <div style={{ ...abs(px(value) - 1.5, 16, 3, bh + 12), background: T.ink, borderRadius: 2 }} />
      <div className={sans} style={{ ...abs(px(value) - 50, 46, 100, 18), textAlign: "center", fontSize: 12, fontWeight: 800, color: T.ink }}>
        97.1%
      </div>
      <div className={sans} style={{ ...abs(0, 46, 40, 18), fontSize: 12, color: T.muted }}>{lo}%</div>
      <div className={sans} style={{ ...abs(w - 40, 46, 40, 18), textAlign: "right", fontSize: 12, color: T.muted }}>100%</div>
    </div>
  );
}

/** The report's five illustrative pitfalls, in its priority order (Section 08); values are illustrative, not MariBank data. */
const PITFALLS: { name: string; note?: string; contained: boolean; ours?: boolean; wide?: boolean }[] = [
  { name: "Opt-outs not honoured in time", note: "99.9995% vs 100%", contained: false, wide: true },
  { name: "Duplicate response events overstate ROI", contained: false, wide: true },
  { name: "Unmapped merchant codes", contained: true, ours: true },
  { name: "Consent copy lags the platform", contained: true },
  { name: "Missing income for credit offers", contained: true },
];

export function CaseDashboard(p: NewProps) {
  const dw = 388; // dashboard card
  const dh = 288;
  const link = 34; // the connector between dashboard and rule card
  const rx = X0 + dw + link;
  const rw = CW - dw - link;
  const nameW = 116;
  const cw = (dw - 24 - nameW) / DIMS.length;
  const rh = 19;
  const gy = 70; // grid top inside the card
  const cellY = Y + gy + MCC_ROW * rh + (rh - 4) / 2;
  const uy = Y + dh + 12;
  const uh = 56;
  const by = uy + uh + 12;
  const sg = 18;
  const sw = (rw - 32 - 3 * sg) / 4;
  return (
    <Frame p={p}>
      <CaseStrip on={[0]} />

      {/* the management dashboard, illustrated */}
      <Card tone="white" style={{ ...abs(X0, Y, dw, dh), padding: "10px 12px" }}>
        <div className={sans} style={{ fontSize: 14.5, fontWeight: 700, lineHeight: 1.2 }}>DQ dashboard: CDE group by dimension</div>
        <div style={{ marginTop: 5 }}>
          <IllustrativeTag />
        </div>
        <div className={sans} style={{ ...abs(12 + nameW, gy - 18, cw * DIMS.length, 16), display: "flex" }}>
          {DIMS.map((d, j) => (
            <span key={d} style={{ width: cw, textAlign: "center", fontSize: 12, fontWeight: 700, color: j === MCC_COL ? T.deep : T.muted }}>{d}</span>
          ))}
        </div>
        {GRID.map((r, i) => (
          <div key={r.name} className={sans} style={{ ...abs(i === MCC_ROW ? 6 : 12, gy + i * rh - (i === MCC_ROW ? 2 : 0), i === MCC_ROW ? dw - 12 : dw - 24, i === MCC_ROW ? rh + 1 : rh - 3), display: "flex", alignItems: "center", ...(i === MCC_ROW ? { background: T.peach, border: `1.5px solid ${T.orange}`, borderRadius: 6, paddingLeft: 6, boxSizing: "border-box" } : {}) }}>
            <span style={{ width: nameW, fontSize: 12, fontWeight: i === MCC_ROW ? 800 : 600, color: i === MCC_ROW ? T.deep : T.ink, whiteSpace: "nowrap" }}>{r.name}</span>
            {r.cells.map((c, j) => {
              const mcc = i === MCC_ROW && j === MCC_COL;
              return (
                <span
                  key={j}
                  style={{ width: cw - 4, margin: "0 2px", height: rh - 5, borderRadius: 4, background: c ? CELL[c].bg : "#FAF7F4", border: mcc ? `2.5px solid ${T.orange}` : c ? `1px solid ${CELL[c].edge}` : `1px dashed ${T.line}`, boxShadow: mcc ? `0 0 0 2px ${T.peach}` : "none", boxSizing: "border-box" }}
                />
              );
            })}
          </div>
        ))}
        <div className={sans} style={{ ...abs(12, gy + GRID.length * rh + 8, dw - 24, 16), fontSize: 12, lineHeight: 1.3, color: T.muted, display: "flex", columnGap: 8, whiteSpace: "nowrap" }}>
          {(["g", "a", "r"] as const).map((k) => (
            <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}>
              <span style={{ width: 11, height: 11, borderRadius: 3, background: CELL[k].bg, border: `1px solid ${CELL[k].edge}` }} />
              {k === "g" ? "Green" : k === "a" ? "Amber" : "Red"}
            </span>
          ))}
          <span>· Blank: no rule · Cov coverage</span>
        </div>
      </Card>

      {/* connector: the highlighted row opens up into the rule card */}
      <div style={{ ...abs(X0 + dw - 6, cellY - 1, link + 6, 2), background: T.orange }} />
      <span style={{ ...abs(rx - 10, cellY - 6, 12, 12), borderRadius: 999, background: T.orange }} />

      {/* the MCC rule, from business requirement to status */}
      <div className={sans} style={{ ...abs(rx, Y, rw, dh), borderRadius: 12, background: T.white, border: `2px solid ${T.orange}`, boxSizing: "border-box" }}>
        <div style={{ ...abs(16, 10, rw - 32, 24), display: "flex", alignItems: "center", gap: 10 }}>
          <span className="font-serif" style={{ fontSize: 19, lineHeight: 1 }}>The case: merchant code coverage</span>
          <span style={{ fontSize: 12.5, color: T.muted, whiteSpace: "nowrap" }}>Rule R19 · CDE C18 · reference table RD01</span>
          <span style={{ marginLeft: "auto" }}>
            <IllustrativeTag text="Illustrative" />
          </span>
        </div>
        <div style={{ ...abs(16, 38, rw - 32, 18), fontSize: 13, lineHeight: 1.3 }}>
          Suppose a scheme update adds airline codes the category map lacks, and Daniel’s airline payment carries one.
        </div>

        {/* how the rule is built: four lifecycle steps */}
        {RULE_STEPS.map((s, i) => (
          <div key={s.h}>
            <div style={{ ...abs(16 + i * (sw + sg), 62, sw, 108), borderRadius: 10, background: i === 3 ? T.peach : T.cream, border: `1px solid ${i === 3 ? PEACH_EDGE : "transparent"}`, boxSizing: "border-box", padding: "8px 10px" }}>
              <div style={{ fontSize: 13.5, fontWeight: 800, color: T.deep, lineHeight: 1.2, whiteSpace: "nowrap" }}>{s.h}</div>
              <div style={{ fontSize: 12, color: T.muted, marginTop: 1 }}>{s.step}</div>
              <div style={{ fontSize: 13, lineHeight: 1.3, marginTop: 4 }}>{s.t}</div>
            </div>
            {i < 3 ? (
              <span style={{ ...abs(16 + i * (sw + sg) + sw, 62 + 46, sg, 16), display: "flex", alignItems: "center", justifyContent: "center" }}>
                <ArrowRight size={15} strokeWidth={2.75} color={T.orange} />
              </span>
            ) : null}
          </div>
        ))}

        {/* threshold and result */}
        <div style={{ ...abs(16, 178, rw - 32, 1), background: T.line }} />
        <div style={{ ...abs(16, 186, 160, 92) }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: T.muted, whiteSpace: "nowrap" }}>Illustrative pass rate</div>
          <div className="font-serif" style={{ fontSize: 44, lineHeight: 1, color: T.red.text, marginTop: 4 }}>97.1%</div>
          <div style={{ marginTop: 6, display: "inline-flex", alignItems: "center", gap: 6, borderRadius: 999, background: T.red.bg, border: `1px solid ${T.red.edge}`, color: T.red.text, padding: "1px 10px", fontSize: 12.5, fontWeight: 800 }}>
            <AlertTriangle size={13} strokeWidth={2.75} /> Status: Red
          </div>
        </div>
        <div style={{ ...abs(196, 190, 290, 18), fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: T.muted }}>Proposed thresholds</div>
        <Gauge x={196} y={208} w={280} value={97.1} />
        <div style={{ ...abs(rw - 16 - 200, 190, 200, 84), display: "flex", flexDirection: "column", justifyContent: "space-between", alignItems: "flex-end" }}>
          <div style={{ fontSize: 13, lineHeight: 1.32, textAlign: "right" }}>
            Below the red line, so it is escalated to the proposed owner, the <b>Head of Cards</b>.
          </div>
          <NextPill id="new-rootcause" text="Investigate why" />
        </div>
      </div>

      {/* how management uses the dashboard */}
      <div className={sans} style={{ ...abs(X0, uy, CW, uh), display: "flex", gap: 10 }}>
        <div style={{ width: 132, flexShrink: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <Label>Four purposes</Label>
          <div style={{ fontSize: 12, color: T.muted, marginTop: 3, lineHeight: 1.25 }}>The dashboard is the deliverable</div>
        </div>
        {USES.map((u) => (
          <div key={u.h} style={{ flex: 1, borderRadius: 10, background: T.cream, padding: "0 12px", display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 30, height: 30, borderRadius: 999, background: T.orange, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{u.icon}</span>
            <div>
              <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.1 }}>{u.h}</div>
              <div style={{ fontSize: 12, lineHeight: 1.28, marginTop: 2 }}>{u.t}</div>
            </div>
          </div>
        ))}
      </div>

      {/* the other pitfalls, ranked by exposure; consent leads despite the fewest failures */}
      <div className={sans} style={{ ...abs(X0, by, CW, 50), display: "flex", gap: 8 }}>
        <div style={{ width: 168, flexShrink: 0, borderRadius: 10, background: T.ink, color: T.white, padding: "0 12px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <Label color={T.orange} style={{ fontSize: 11 }}>All five pitfalls</Label>
          <div style={{ fontSize: 12, lineHeight: 1.25, marginTop: 2 }}>ranked by consequence, not failure count</div>
        </div>
        {PITFALLS.map((f, i) => (
          <div key={f.name} style={{ flex: f.wide ? (f.note ? 1.6 : 1.3) : 1, borderRadius: 10, boxSizing: "border-box", padding: "0 10px", display: "flex", alignItems: "center", gap: 8, background: i === 0 ? T.peach : f.ours ? T.white : T.cream, border: f.ours ? `1.5px solid ${T.orange}` : `1px solid ${i === 0 ? PEACH_EDGE : "transparent"}` }}>
            <span className="font-serif" style={{ fontSize: 20, lineHeight: 1, color: T.orange }}>{i + 1}</span>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontSize: 12.5, fontWeight: 700, lineHeight: 1.2 }}>{f.name}</div>
              <div style={{ fontSize: 12, lineHeight: 1.2, marginTop: 1, color: f.contained ? T.green.text : T.red.text, fontWeight: 700 }}>
                {f.note ? <span style={{ color: T.ink, fontWeight: 600 }}>{f.note} · </span> : null}
                {f.ours ? <span style={{ color: T.deep }}>This case · </span> : null}
                {f.contained ? "Contained" : "Not contained"}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* ------------------------------------------------------------------ slide 15: investigate root cause, assess impact */

const HOPS: { stage: string; where: string; text: string; tag: string; kind: "symptom" | "cause" | "ok" }[] = [
  { stage: "Consume", where: "Spending profile", text: "Travel spending is understated: the trip is left uncategorised", tag: "Symptom", kind: "symptom" },
  { stage: "Curate", where: "Category map (RD01)", text: "No category mapping exists for the new airline code", tag: "Potential root cause", kind: "cause" },
  { stage: "Capture", where: "Card platform", text: "Transaction data is correct and passes the Gate 1 code check", tag: "Data correct here", kind: "ok" },
  { stage: "Source", where: "Card scheme", text: "The merchant code is valid, issued in a scheme update", tag: "Data correct here", kind: "ok" },
];

const EVIDENCE: { icon: ReactNode; h: string; q: string }[] = [
  { icon: <FileSearch size={15} color={T.deep} />, h: "Source records", q: "Was the code valid on arrival?" },
  { icon: <ScrollText size={15} color={T.deep} />, h: "System logs", q: "When did the map last change?" },
  { icon: <GitBranch size={15} color={T.deep} />, h: "Lineage", q: "Where did the category drop?" },
  { icon: <Scale size={15} color={T.deep} />, h: "Reconciliation", q: "Codes received vs the map?" },
];

const IMPACT: string[] = ["Unmapped merchant code", "Incomplete customer spending profile", "Less relevant recommendation", "Potential missed cross-selling opportunity"];

const CATS: { name: string; note?: string; hl?: boolean }[] = [
  { name: "Manual data entry" },
  { name: "External parties", note: "trigger: scheme update" },
  { name: "Program logic or transformation", note: "working theory", hl: true },
  { name: "Data operations" },
  { name: "End-user computing" },
];

export function CaseRootCause(p: NewProps) {
  const ag = 40; // arrow gap between hops
  const hw = (CW - 3 * ag) / 4;
  const ly = Y + 22; // lineage nodes
  const lh = 128;
  const ey = ly + lh + 12; // evidence row
  const eh = 44;
  const iy = ey + eh + 18; // impact section
  const catW = 336;
  const iw = CW - catW - 20;
  const ig = 28;
  const bw = (iw - 3 * ig) / 4;
  const bh = 66;
  const tone = (k: "symptom" | "cause" | "ok") => (k === "symptom" ? T.red : k === "ok" ? T.green : null);
  return (
    <Frame p={p}>
      <CaseStrip on={[1, 2]} />

      {/* the lineage walk-back, the main visual */}
      <div className={sans} style={{ ...abs(X0, Y, CW, 18), display: "flex", alignItems: "center", gap: 10 }}>
        <Label>Walk back through the Step 5 lineage, hop by hop</Label>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 12, color: T.muted }}>
          <ArrowLeft size={13} color={T.muted} /> data flows from source to customer · the investigation runs the other way <ArrowRight size={13} color={T.orange} />
        </span>
        <span style={{ marginLeft: "auto" }}>
          <IllustrativeTag text="Illustrative case" />
        </span>
      </div>
      {HOPS.map((h, i) => {
        const x = X0 + i * (hw + ag);
        const c = tone(h.kind);
        const cause = h.kind === "cause";
        return (
          <div key={h.stage}>
            <div
              className={sans}
              style={{
                ...abs(x, ly, hw, lh),
                borderRadius: 12,
                background: cause ? T.peach : T.white,
                border: cause ? `2.5px solid ${T.orange}` : `1px solid ${T.line}`,
                borderTop: cause ? `2.5px solid ${T.orange}` : `5px solid ${c ? c.edge : T.sand}`,
                boxSizing: "border-box",
                padding: "9px 14px",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                <span className="font-serif" style={{ fontSize: 20, lineHeight: 1, color: T.deep }}>{h.stage}</span>
                <span style={{ fontSize: 12.5, fontWeight: 700, color: T.muted }}>{h.where}</span>
              </div>
              <div style={{ marginTop: 8, fontSize: 14, lineHeight: 1.32, fontWeight: 600 }}>{h.text}</div>
              <div style={{ marginTop: "auto" }}>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6, borderRadius: 999, padding: "1px 10px", fontSize: 12, fontWeight: 800, letterSpacing: "0.04em", background: cause ? T.orange : c!.bg, color: cause ? T.white : c!.text, border: `1px solid ${cause ? T.orange : c!.edge}` }}>
                  {h.kind === "ok" ? <Check size={12} strokeWidth={3} /> : h.kind === "symptom" ? <AlertTriangle size={12} strokeWidth={2.75} /> : <Search size={12} strokeWidth={2.75} />}
                  {h.tag}
                </span>
              </div>
            </div>
            {i < HOPS.length - 1 ? (
              <span style={{ ...abs(x + hw, ly + lh / 2 - 12, ag, 24), display: "flex", alignItems: "center", justifyContent: "center" }}>
                <ArrowRight size={22} strokeWidth={2.75} color={T.orange} />
              </span>
            ) : null}
          </div>
        );
      })}

      {/* validate before confirming: four kinds of evidence */}
      <div className={sans} style={{ ...abs(X0, ey, CW, eh), borderRadius: 10, border: `1.5px dashed ${T.orange}`, background: "#FFFBF8", boxSizing: "border-box", padding: "0 14px", display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ width: 200, flexShrink: 0, fontSize: 13, fontWeight: 700, lineHeight: 1.25 }}>Validate the potential cause with four kinds of evidence</div>
        {EVIDENCE.map((e) => (
          <div key={e.h} style={{ flex: 1, display: "flex", alignItems: "center", gap: 8 }}>
            <span style={{ width: 26, height: 26, borderRadius: 999, background: T.peach, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{e.icon}</span>
            <div style={{ lineHeight: 1.2 }}>
              <div style={{ fontSize: 13, fontWeight: 700 }}>{e.h}</div>
              <div style={{ fontSize: 12, color: T.muted }}>{e.q}</div>
            </div>
          </div>
        ))}
      </div>

      {/* assess impact: the downstream consequence chain */}
      <Label style={{ position: "absolute", left: X0, top: iy }}>Assess impact: from defect to business consequence</Label>
      {IMPACT.map((t, i) => {
        const x = X0 + i * (bw + ig);
        const last = i === IMPACT.length - 1;
        return (
          <div key={t}>
            <div className={sans} style={{ ...abs(x, iy + 22, bw, bh), borderRadius: 10, background: last ? T.ink : T.cream, color: last ? T.white : T.ink, borderLeft: `5px solid ${T.orange}`, boxSizing: "border-box", padding: "0 12px", display: "flex", alignItems: "center", fontSize: 14, fontWeight: 700, lineHeight: 1.28 }}>
              {t}
            </div>
            {i < IMPACT.length - 1 ? (
              <span style={{ ...abs(x + bw, iy + 22 + bh / 2 - 9, ig, 18), display: "flex", alignItems: "center", justifyContent: "center" }}>
                <ArrowRight size={16} strokeWidth={2.75} color={T.orange} />
              </span>
            ) : null}
          </div>
        );
      })}
      <div className={sans} style={{ ...abs(X0, iy + 22 + bh + 8, iw, 36), fontSize: 13, lineHeight: 1.35 }}>
        <b style={{ color: T.deep }}>For Daniel:</b> his trip would not count as travel, so the no-FX-fee Mari Credit Card invite may never be ranked for him. The control blocks no wrong offer, yet a good one is lost.
      </div>

      {/* compact reference: the five root-cause categories */}
      <Card tone="white" style={{ ...abs(X0 + iw + 20, iy, catW, 22 + bh + 8 + 36), padding: "8px 12px" }}>
        <Label color={T.muted}>Five root-cause categories</Label>
        <div className={sans} style={{ marginTop: 5, display: "flex", flexDirection: "column", gap: 2 }}>
          {CATS.map((c, i) => (
            <div key={c.name} style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12.5, lineHeight: "19px", fontWeight: c.hl ? 800 : 500, color: c.hl ? T.deep : T.ink }}>
              <span style={{ width: 17, height: 17, borderRadius: 999, background: c.hl ? T.orange : T.cream, color: c.hl ? T.white : T.muted, fontSize: 12, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{i + 1}</span>
              <span style={{ whiteSpace: "nowrap" }}>{c.name}</span>
              {c.note ? <span style={{ marginLeft: "auto", fontSize: 12, fontWeight: 600, color: c.hl ? T.deep : T.muted, whiteSpace: "nowrap" }}>{c.note}</span> : null}
            </div>
          ))}
        </div>
      </Card>

      <InsightBar label="Why lineage" style={abs(X0, 594, CW, 44)}>
        Without Step 5 lineage the break is guessed, not located. The missing mapping stays a potential cause until the evidence confirms it.
      </InsightBar>
    </Frame>
  );
}

/* ------------------------------------------------------------------ slide 16: remediate and sustain */

const VERIFY: { icon: ReactNode; h: string; t: string }[] = [
  { icon: <BarChart3 size={15} color={T.white} />, h: "Retest", t: "R19 at or above 99.5% for three weekly runs in a row; no code unmapped over 7 days" },
  { icon: <Search size={15} color={T.white} />, h: "Mapping accuracy checks", t: "Steward checks 200 sampled mappings against scheme descriptions monthly" },
  { icon: <UserCheck size={15} color={T.white} />, h: "Owner sign-off", t: "Head of Cards closes the issue only once the retest passes" },
  { icon: <ShieldCheck size={15} color={T.white} />, h: "Continuous monitoring", t: "Daily unmapped-code alert; weekly check for shifts in each category’s share of spend" },
];

const PDC: { h: string; sub: string; t: string; who: string }[] = [
  { h: "Preventive", sub: "stop it entering", t: "Change control on the category map for every card-scheme release: versioned, maker-checker, tested", who: "Data owner, with Technology (first line)" },
  { h: "Detective", sub: "spot it quickly", t: "R19 coverage on the daily dashboard, an alert for any unmapped code and a weekly spend-share drift check", who: "Stewards; the DMO assesses (second line)" },
  { h: "Corrective", sub: "put it right", t: "Confirm the cause, map the codes, rebuild profiles and retest; one issue log, reported to the DGC monthly", who: "Data owner accountable; the DMO tracks" },
];

export function CaseRemediate(p: NewProps) {
  const ay = Y; // actions
  const ah = 128;
  const ow = 196; // owner column
  const aw = (CW - ow - 2 * 14) / 2;
  const vy = ay + ah + 14; // verification
  const vh = 88;
  const vg = 24;
  const vw = (CW - 3 * vg) / 4;
  const py = vy + 22 + vh + 12; // prevent/detect/correct
  const ph = 100;
  const pg = 12;
  const pw = (CW - 2 * pg) / 3;
  const aiy = py + ph + 10;
  return (
    <Frame p={p}>
      <CaseStrip on={[3, 4, 5]} />

      {/* two differentiated actions, one accountable owner */}
      <div className={sans} style={{ ...abs(X0, ay, aw, ah), borderRadius: 12, background: T.white, border: `1px solid ${T.line}`, borderTop: `5px solid ${T.orange}`, boxSizing: "border-box", padding: "10px 16px", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ borderRadius: 999, background: T.peach, color: T.deep, padding: "1px 10px", fontSize: 12, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase" }}>Tactical</span>
          <span style={{ fontSize: 12.5, color: T.muted, fontWeight: 600 }}>Fix the data now</span>
        </div>
        <div className="font-serif" style={{ marginTop: 7, fontSize: 18, lineHeight: 1.18 }}>Correct the missing mapping and rebuild affected customer spending profiles</div>
        <div style={{ marginTop: "auto", fontSize: 12.5, lineHeight: 1.3, color: T.muted }}>Travel spend would be categorised again, so customers like Daniel could re-enter the ranking.</div>
      </div>
      <div className={sans} style={{ ...abs(X0 + aw + 14, ay, aw, ah), borderRadius: 12, background: T.ink, color: T.white, boxSizing: "border-box", padding: "10px 16px", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ borderRadius: 999, background: T.orange, color: T.white, padding: "1px 10px", fontSize: 12, fontWeight: 800, letterSpacing: "0.08em", textTransform: "uppercase" }}>Strategic</span>
          <span style={{ fontSize: 12.5, color: "#E9DFD7", fontWeight: 600 }}>Fix the cause, so it does not recur</span>
        </div>
        <div className="font-serif" style={{ marginTop: 7, fontSize: 18, lineHeight: 1.18 }}>Governed reference data change controls for card scheme updates</div>
        <div style={{ marginTop: "auto", fontSize: 12.5, lineHeight: 1.3, color: "#E9DFD7" }}>Each scheme release would trigger a reviewed map update before new codes arrive.</div>
      </div>
      <div className={sans} style={{ ...abs(X0 + 2 * aw + 28, ay, ow, ah), borderRadius: 12, background: T.peach, border: `1px solid ${PEACH_EDGE}`, boxSizing: "border-box", padding: "12px 14px", display: "flex", flexDirection: "column" }}>
        <Label>Accountable owner</Label>
        <div className="font-serif" style={{ marginTop: 6, fontSize: 22, lineHeight: 1.1 }}>Head of Cards</div>
        <div style={{ marginTop: 4, fontSize: 12.5, lineHeight: 1.3, color: T.muted }}>Proposed owner of the MCC data and the category map</div>
        <div style={{ marginTop: "auto" }}>
          <IllustrativeTag text="Proposed, not performed" />
        </div>
      </div>

      {/* how effectiveness would be verified */}
      <div className={sans} style={{ ...abs(X0, vy, CW, 18), display: "flex", alignItems: "baseline", gap: 10 }}>
        <Label>How effectiveness would be verified</Label>
        <span style={{ fontSize: 12.5, color: T.muted }}>proposed criteria; an issue closes only when its retest passes</span>
      </div>
      {VERIFY.map((v, i) => {
        const x = X0 + i * (vw + vg);
        return (
          <div key={v.h}>
            <div className={sans} style={{ ...abs(x, vy + 22, vw, vh), borderRadius: 10, background: T.cream, boxSizing: "border-box", padding: "9px 12px" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ width: 26, height: 26, borderRadius: 999, background: T.orange, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{v.icon}</span>
                <span style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.15 }}>{v.h}</span>
              </div>
              <div style={{ marginTop: 6, fontSize: 12.5, lineHeight: 1.32 }}>{v.t}</div>
            </div>
            {i < VERIFY.length - 1 ? (
              <span style={{ ...abs(x + vw, vy + 22 + vh / 2 - 8, vg, 16), display: "flex", alignItems: "center", justifyContent: "center" }}>
                <ArrowRight size={15} strokeWidth={2.75} color={T.orange} />
              </span>
            ) : null}
          </div>
        );
      })}

      {/* preventive, detective, corrective on the same example */}
      {PDC.map((c, i) => (
        <Card key={c.h} tone="white" style={{ ...abs(X0 + i * (pw + pg), py, pw, ph), padding: "9px 14px", borderLeft: `5px solid ${T.orange}`, display: "flex", flexDirection: "column" }}>
          <div className="font-serif" style={{ fontSize: 18, lineHeight: 1.1 }}>
            <span style={{ color: T.orange }}>{c.h}</span> <span className={sans} style={{ fontSize: 13, color: T.muted }}>· {c.sub}</span>
          </div>
          <div className={sans} style={{ marginTop: 5, fontSize: 13, lineHeight: 1.32 }}>{c.t}</div>
          <div className={sans} style={{ marginTop: "auto", fontSize: 12, fontWeight: 700, color: T.deep }}>{c.who}</div>
        </Card>
      ))}

      {/* AI, kept subordinate to owners */}
      <div className={sans} style={{ ...abs(X0, aiy, CW, 40), borderRadius: 10, background: T.ink, color: T.white, boxSizing: "border-box", padding: "0 18px", display: "flex", alignItems: "center", gap: 14, fontSize: 13, lineHeight: 1.3 }}>
        <Sparkles size={17} color={T.orange} style={{ flexShrink: 0 }} />
        <Label color={T.orange} style={{ whiteSpace: "nowrap" }}>AI-enabled, proposed</Label>
        <span>
          Anomaly detection flags unusual shifts; suggested corrections propose a category for an unmapped code. <b>The Head of Cards approves; a person validates each one.</b>
        </span>
      </div>
    </Frame>
  );
}

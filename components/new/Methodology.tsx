"use client";

/**
 * The methodology-led main body (report Section 03): the seven steps under three questions, the course's five-phase,
 * 15-step data quality lifecycle (Lecture 9 recap), the DQ dashboard as a management tool, policies with culture, and
 * the close back to the three use cases. All facts are the report's; DQ results are an illustrative scenario only.
 */
import type { ReactNode } from "react";
import { ArrowRight, BarChart3, Check, Database, Layers, LineChart, ShieldCheck, Sparkles, Target, Users, Wrench } from "lucide-react";
import { useDeckNav } from "@/components/deck/Journey";
import { Card, Frame, InsightBar, Label, T, X0, CW, abs, type NewProps } from "./ui";
import { TOP } from "./ReportUI";

const sans = "font-sans";

/** " · Slide N" as inline text, clickable. */
function SlideRef({ id }: { id: string }) {
  const { goId, numOf } = useDeckNav();
  const n = numOf(id);
  if (!n) return null;
  return (
    <span onClick={() => goId(id)} style={{ cursor: "pointer", color: T.deep, fontWeight: 700, whiteSpace: "nowrap" }}>
      {" "}· Slide {n}
    </span>
  );
}

/* ------------------------------------------------------------------ slide 7: seven steps, three questions */

const STEPS: { n: number; name: string; text: string; out: string; id: string }[] = [
  { n: 1, name: "Identify data requirements", text: "Work back from objectives and use cases to about 40 data elements", out: "Data inventory", id: "new-reqdom" },
  { n: 2, name: "Assess existing data and capabilities", text: "Core data assumed available; gaps in consent, income and reference data", out: "Gap assessment", id: "new-gaps" },
  { n: 3, name: "Identify critical data elements", text: "Eight criteria select 24 CDEs in two risk tiers, each with an owner", out: "CDE register", id: "new-cde" },
  { n: 4, name: "Define and document data", text: "Glossary, dictionary and register entries, with lifecycle controls", out: "Data catalogue", id: "new-docs" },
  { n: 5, name: "Establish architecture and lineage", text: "Capture–Curate–Consume, two control gates, lineage of key outputs", out: "Data flow and lineage", id: "new-arch" },
  { n: 6, name: "Assess and control data quality", text: "Business rules and thresholds become technical rules and controls", out: "DQ dashboard", id: "new-test" },
  { n: 7, name: "Investigate and remediate issues", text: "Root causes and business impact decide the fix, then a retest", out: "Remediation plan", id: "new-rootcause" },
];

const GOVERN: { name: string; id: string }[] = [
  { name: "Operating model: a lean DMO, centralised first", id: "new-gov-lead" },
  { name: "Ownership, stakeholders and three lines of defence", id: "new-owners-lines" },
  { name: "Data policies and data culture", id: "new-policy-culture" },
];

export function MethodSteps(p: NewProps) {
  const { goId } = useDeckNav();
  const g = 10;
  const w = (CW - 6 * g) / 7;
  const qy = TOP + 6;
  const cy = qy + 34;
  const ch = 286;
  const gy = cy + ch + 14;
  const dy = gy + 78;
  const q1w = 5 * w + 4 * g;
  return (
    <Frame p={p}>
      {/* the two questions the steps answer */}
      {[
        { x: X0, w: q1w, n: 1, q: "What data do I need?", s: "Steps 1–5" },
        { x: X0 + 5 * (w + g), w: 2 * w + g, n: 2, q: "Is it good enough?", s: "Steps 6–7" },
      ].map((b) => (
        <div key={b.n} className={sans} style={{ ...abs(b.x, qy, b.w, 26), borderBottom: `2px solid ${T.orange}`, display: "flex", alignItems: "center", gap: 8 }}>
          <span className="font-serif" style={{ fontSize: 20, color: T.orange, lineHeight: 1 }}>{b.n}</span>
          <span style={{ fontSize: 15, fontWeight: 700 }}>{b.q}</span>
          <span style={{ marginLeft: "auto", fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.muted }}>{b.s}</span>
        </div>
      ))}

      {/* the seven steps, each with its deliverable */}
      {STEPS.map((s, i) => {
        const x = X0 + i * (w + g);
        const dq = s.n >= 6;
        return (
          <div
            key={s.n}
            onClick={() => goId(s.id)}
            className={sans}
            style={{ ...abs(x, cy, w, ch), cursor: "pointer", borderRadius: 12, background: dq ? T.peach : T.white, border: `1px solid ${dq ? "#FFD2B8" : T.line}`, boxSizing: "border-box", padding: "12px 12px 10px", display: "flex", flexDirection: "column" }}
          >
            <span style={{ width: 28, height: 28, flexShrink: 0, alignSelf: "flex-start", borderRadius: 999, background: T.orange, color: T.white, fontSize: 14, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>{s.n}</span>
            <div className="font-serif" style={{ marginTop: 10, fontSize: 17, lineHeight: 1.15, minHeight: 60 }}>{s.name}</div>
            <div style={{ marginTop: 8, fontSize: 13, lineHeight: 1.4, color: T.muted }}>{s.text}</div>
            <div style={{ marginTop: "auto", paddingTop: 8, borderTop: `1px solid ${dq ? "#FFD2B8" : T.line}` }}>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.muted }}>Deliverable</div>
              <div style={{ marginTop: 2, fontSize: 13.5, fontWeight: 700, color: T.deep, lineHeight: 1.2 }}>{s.out}</div>
              <div style={{ marginTop: 3, fontSize: 12, color: T.muted }}>{s.n < 7 ? `→ input to step ${s.n + 1}` : "→ governance"}</div>
            </div>
          </div>
        );
      })}
      {STEPS.slice(0, 6).map((s, i) => (
        <span key={s.n} style={{ ...abs(X0 + (i + 1) * (w + g) - g / 2 - 9, cy + ch / 2 - 9, 18, 18), borderRadius: 999, background: T.white, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 1 }}>
          <ArrowRight size={14} strokeWidth={2.75} color={T.orange} />
        </span>
      ))}

      {/* question 3 runs underneath every step */}
      <div className={sans} style={{ ...abs(X0, gy, CW, 66), borderRadius: 12, border: `1.5px dashed ${T.orange}`, background: "#FFFBF8", boxSizing: "border-box", padding: "0 16px", display: "flex", alignItems: "center", gap: 16 }}>
        <div style={{ width: 300, flexShrink: 0 }}>
          <Label>Governed throughout</Label>
          <div style={{ marginTop: 4, display: "flex", alignItems: "baseline", gap: 8 }}>
            <span className="font-serif" style={{ fontSize: 20, color: T.orange, lineHeight: 1 }}>3</span>
            <span style={{ fontSize: 14.5, fontWeight: 700, lineHeight: 1.2 }}>How do I control it, and who performs the controls?</span>
          </div>
        </div>
        {GOVERN.map((gv) => (
          <div key={gv.id} onClick={() => goId(gv.id)} style={{ flex: 1, cursor: "pointer", height: 44, borderRadius: 10, background: T.white, border: `1px solid ${T.line}`, display: "flex", alignItems: "center", gap: 8, padding: "0 12px", fontSize: 13, fontWeight: 600, lineHeight: 1.25 }}>
            <ShieldCheck size={16} color={T.orange} style={{ flexShrink: 0 }} />
            {gv.name}
          </div>
        ))}
      </div>

      {/* Daniel, kept short */}
      <div className={sans} style={{ ...abs(X0, dy, CW, 44), borderRadius: 10, background: T.cream, boxSizing: "border-box", padding: "0 16px", display: "flex", alignItems: "center", gap: 14, fontSize: 13.5, lineHeight: 1.3 }}>
        <Label style={{ whiteSpace: "nowrap" }}>Running example</Label>
        <span>
          The <b>Next Best Action (NBA) engine</b> is the AI that chooses each customer’s most relevant offer. <b>Daniel</b>, a Mari Savings customer with no credit card, pays an airline in JPY by debit card: could it invite him to the no-FX-fee Mari Credit Card?
        </span>
      </div>
    </Frame>
  );
}

/* ------------------------------------------------------------------ slide 13: the five-phase, 15-step DQ lifecycle */

const PHASES: { n: number; name: string; sub: string; steps: { n: number; name: string; text: string; id?: string }[] }[] = [
  {
    n: 1,
    name: "Define & Govern",
    sub: "Ownership and quality expectations",
    steps: [
      { n: 1, name: "Identify CDEs", text: "The 24 CDEs from Step 3, in two risk tiers" },
      { n: 2, name: "Assign data ownership", text: "One accountable owner per CDE, with stewards" },
      { n: 3, name: "Determine business rules", text: "The business defines fit for use, e.g. consent valid at send time" },
      { n: 4, name: "Determine thresholds", text: "A green and a red line per rule, agreed with its owner" },
    ],
  },
  {
    n: 2,
    name: "Discover & Design",
    sub: "Understand data, design rules",
    steps: [
      { n: 5, name: "Perform profiling", text: "Nulls, ranges, defaults and permitted values per golden source" },
      { n: 6, name: "Classify data", text: "Data type (date, amount, identifier, reference) sets the rule types" },
      { n: 7, name: "Determine patterns and outliers", text: "e.g. birth dates keyed as 1 January; duplicates after an app release" },
      { n: 8, name: "Design technical rules", text: "33 rules across seven dimensions, led by accuracy" },
    ],
  },
  {
    n: 3,
    name: "Controls",
    sub: "Prevent and detect issues",
    steps: [{ n: 9, name: "Implement controls", text: "" }],
  },
  {
    n: 4,
    name: "Assess & Report",
    sub: "Measure, investigate, assess impact",
    steps: [
      { n: 10, name: "Measure", text: "Daily pass rate per rule: passed ÷ assessed" },
      { n: 11, name: "Perform root cause analysis", text: "Walk a red rule back through the lineage", id: "new-rootcause" },
      { n: 12, name: "Perform impact assessment", text: "Rank issues by business exposure", id: "new-rootcause" },
      { n: 13, name: "Report", text: "The DQ dashboard for owners and management", id: "new-results" },
    ],
  },
  {
    n: 5,
    name: "Remediate & Sustain",
    sub: "Resolve issues, keep quality",
    steps: [
      { n: 14, name: "Remediate", text: "A tactical fix now, a strategic fix at source, then a retest", id: "new-fix" },
      { n: 15, name: "Continuous monitoring", text: "Daily runs, alerts and periodic reviews keep the fix working", id: "new-fix" },
    ],
  },
];

export function DqLifecycle(p: NewProps) {
  const g = 12;
  const w = (CW - 4 * g) / 5;
  const hy = TOP + 4;
  const hh = 46;
  const sy = hy + hh + 8;
  const sh = 314; // the step stack
  const sg = 6;
  const ly = sy + sh + 8;
  const by = ly + 30 + 2;
  return (
    <Frame p={p}>
      {PHASES.map((ph, i) => {
        const x = X0 + i * (w + g);
        const ctrl = ph.n === 3;
        const k = ph.steps.length;
        const rh = (sh - (k - 1) * sg) / k;
        return (
          <div key={ph.n}>
            <div className={sans} style={{ ...abs(x, hy, w, hh), borderRadius: 10, background: ctrl ? T.orange : T.ink, color: T.white, boxSizing: "border-box", padding: "6px 12px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ fontSize: 14.5, fontWeight: 700, lineHeight: 1.15 }}>
                {ph.n} · {ph.name}
              </div>
              <div style={{ fontSize: 12, lineHeight: 1.2, opacity: 0.85, marginTop: 2 }}>{ph.sub}</div>
            </div>
            {ph.steps.map((s, j) => (
              <div key={s.n} className={sans} style={{ ...abs(x, sy + j * (rh + sg), w, rh), borderRadius: 10, background: ctrl ? T.peach : T.white, border: `1px solid ${ctrl ? "#FFD2B8" : T.line}`, boxSizing: "border-box", padding: "8px 10px", display: "flex", flexDirection: "column" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                  <span style={{ width: 20, height: 20, borderRadius: 999, border: `1.5px solid ${T.orange}`, color: T.deep, fontSize: 11.5, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{s.n}</span>
                  <span style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.15 }}>{s.name}</span>
                </div>
                {ctrl ? (
                  <div style={{ marginTop: 10, fontSize: 12.5, lineHeight: 1.4, display: "flex", flexDirection: "column", gap: 9 }}>
                    <div>
                      <b style={{ color: T.deep }}>Preventive.</b> Fail-closed record checks: a record failing a Tier 1 rule is blocked at once.
                    </div>
                    <div>
                      <b style={{ color: T.deep }}>At two gates.</b> Gate 1 as data arrives; Gate 2 just before an offer is sent.
                    </div>
                    <div>
                      <b style={{ color: T.deep }}>Detective.</b> Reconciliations and sample recalculations catch what slips through.
                    </div>
                  </div>
                ) : (
                  <div style={{ marginTop: 4, fontSize: 12, lineHeight: 1.32, color: T.muted }}>
                    {s.text}
                    {s.id && <SlideRef id={s.id} />}
                  </div>
                )}
              </div>
            ))}
          </div>
        );
      })}

      {/* continuous lifecycle */}
      <div className={sans} style={{ ...abs(X0 + 30, ly, CW - 60, 30), borderLeft: `2px solid ${T.orange}`, borderRight: `2px solid ${T.orange}`, borderBottom: `2px solid ${T.orange}`, borderRadius: "0 0 14px 14px", boxSizing: "border-box" }} />
      <div className={sans} style={{ ...abs(X0 + CW / 2 - 140, ly + 16, 280, 26), borderRadius: 999, background: T.orange, color: T.white, fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
        <LineChart size={15} strokeWidth={2.5} /> A continuous data quality lifecycle
      </div>

      {/* the two controls every rule carries */}
      {[
        { h: "Data control", q: "Is this record safe to use?", t: "Record level, preventive: a failing Tier 1 record never reaches a decision, whatever the dashboard shows." },
        { h: "DQ threshold", q: "Is the data good enough?", t: "Population level, detective: green at or above the threshold, red below the red line, amber between." },
      ].map((c, i) => (
        <Card key={c.h} tone={i === 0 ? "peach" : "white"} style={{ ...abs(X0 + i * (CW / 2 + 6), by + 6, CW / 2 - 6, 54), padding: "0 16px", display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 150, flexShrink: 0 }}>
            <div className="font-serif" style={{ fontSize: 18, lineHeight: 1.1 }}>{c.h}</div>
            <div className={sans} style={{ fontSize: 12.5, fontWeight: 700, color: T.deep, marginTop: 3 }}>{c.q}</div>
          </div>
          <div className={sans} style={{ fontSize: 13, lineHeight: 1.38 }}>{c.t}</div>
        </Card>
      ))}
    </Frame>
  );
}

/* ------------------------------------------------------------------ slide 14: the DQ dashboard as a management tool */

type S = "g" | "a" | "r" | "";
const DIMS = ["Acc", "Com", "Conf", "Cons", "Cov", "Time", "Uniq"];
const DIM_NAMES = "Acc accuracy · Com completeness · Conf conformity · Cons consistency · Cov coverage · Time timeliness · Uniq uniqueness";
/** Worst status per CDE group and dimension in the report's illustrative scenario (red and amber rules from its Table 6). */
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

const USES: { icon: ReactNode; h: string; t: string }[] = [
  { icon: <BarChart3 size={17} color={T.white} />, h: "Monitor", t: "Every CDE and dimension against the threshold its owner agreed, run daily, with the trend over time." },
  { icon: <Target size={17} color={T.white} />, h: "Prioritise by exposure", t: "Rank issues by customer, regulatory and financial consequence, not by how many records failed." },
  { icon: <Users size={17} color={T.white} />, h: "Escalate", t: "A red Tier 1 rule goes to its owner the same day; Tier 2 is reviewed weekly; open issues go to the DGC monthly." },
  { icon: <Wrench size={17} color={T.white} />, h: "Act and close", t: "Each red issue gets an owner, a root cause and a retest before it is closed." },
];

const ISSUES: { name: string; contained: boolean }[] = [
  { name: "Opt-outs not honoured in time", contained: false },
  { name: "Duplicate response events overstate ROI", contained: false },
  { name: "Merchant codes missing from the category map", contained: true },
  { name: "Consent copy lags the consent platform", contained: true },
  { name: "Income missing for a credit offer", contained: true },
];

export function DqDashboard(p: NewProps) {
  const lw = 600;
  const rx = X0 + lw + 22;
  const rw = CW - lw - 22;
  const y = TOP + 4;
  const nameW = 150;
  const cw = (lw - 32 - nameW) / DIMS.length;
  const rh = 22;
  const gy = y + 74;
  const ih = 324; // card height
  const py = y + ih + 14;
  return (
    <Frame p={p}>
      {/* the dashboard, illustrated */}
      <Card tone="white" style={{ ...abs(X0, y, lw, ih), padding: "12px 16px" }}>
        <div className={sans} style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
          <span style={{ fontSize: 15, fontWeight: 700 }}>DQ dashboard: pass rate by CDE group and dimension</span>
        </div>
        <div className={sans} style={{ marginTop: 4, display: "flex", alignItems: "center", gap: 8, fontSize: 12 }}>
          <span style={{ fontWeight: 700, color: T.white, background: T.ink, borderRadius: 999, padding: "1px 8px" }}>Illustrative scenario</span>
          <span style={{ color: T.muted }}>Assumed results to show how the dashboard is used; not MariBank data</span>
        </div>
        <div className={sans} style={{ ...abs(16 + nameW, 58, cw * DIMS.length, 16), display: "flex" }}>
          {DIMS.map((d) => (
            <span key={d} style={{ width: cw, textAlign: "center", fontSize: 12, fontWeight: 700, color: T.muted }}>{d}</span>
          ))}
        </div>
        {GRID.map((r, i) => (
          <div key={r.name} className={sans} style={{ ...abs(16, gy - y + i * rh, lw - 32, rh - 3), display: "flex", alignItems: "center" }}>
            <span style={{ width: nameW, fontSize: 12.5, fontWeight: 600 }}>{r.name}</span>
            {r.cells.map((c, j) => (
              <span key={j} style={{ width: cw - 4, margin: "0 2px", height: rh - 5, borderRadius: 4, background: c ? CELL[c].bg : "#FAF7F4", border: c ? `1px solid ${CELL[c].edge}` : `1px dashed ${T.line}`, boxSizing: "border-box" }} />
            ))}
          </div>
        ))}
        <div className={sans} style={{ ...abs(16, ih - 26, lw - 32, 16), display: "flex", alignItems: "center", gap: 12, fontSize: 12, color: T.muted }}>
          {(["g", "a", "r"] as const).map((k) => (
            <span key={k} style={{ display: "inline-flex", alignItems: "center", gap: 5 }}>
              <span style={{ width: 12, height: 12, borderRadius: 3, background: CELL[k].bg, border: `1px solid ${CELL[k].edge}` }} />
              {k === "g" ? "At or above threshold" : k === "a" ? "Below threshold" : "Below red line"}
            </span>
          ))}
          <span style={{ marginLeft: "auto" }}>Blank: no rule</span>
        </div>
      </Card>

      {/* how management uses it */}
      <div style={abs(rx, y, rw, ih)}>
        <Label>How management uses it</Label>
        <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 10 }}>
          {USES.map((u) => (
            <div key={u.h} className={sans} style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
              <span style={{ width: 32, height: 32, borderRadius: 999, background: T.orange, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{u.icon}</span>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700 }}>{u.h}</div>
                <div style={{ marginTop: 2, fontSize: 13, lineHeight: 1.38, color: T.ink }}>{u.t}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* what that ranking looks like in the scenario */}
      <div className={sans} style={{ ...abs(X0, py, CW, 22), display: "flex", alignItems: "center", gap: 10 }}>
        <Label>In the illustrative scenario, the ranking would read</Label>
        <span style={{ fontSize: 12, color: T.muted }}>{DIM_NAMES}</span>
      </div>
      <div className={sans} style={{ ...abs(X0, py + 26, CW, 52), display: "flex", gap: 8 }}>
        {ISSUES.map((s, i) => (
          <div key={s.name} style={{ flex: 1, borderRadius: 10, background: s.contained ? T.white : T.peach, border: `1px solid ${s.contained ? T.line : "#FFD2B8"}`, padding: "0 10px", boxSizing: "border-box", display: "flex", alignItems: "center", gap: 8 }}>
            <span className="font-serif" style={{ fontSize: 22, color: T.orange, lineHeight: 1 }}>{i + 1}</span>
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 700, lineHeight: 1.2 }}>{s.name}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: s.contained ? T.green.text : T.red.text, marginTop: 2 }}>{s.contained ? "Contained by a control" : "Not contained"}</div>
            </div>
          </div>
        ))}
      </div>
      <InsightBar style={abs(X0, py + 88, CW, 40)}>The smallest number on the dashboard can be the biggest problem: one ignored opt-out outranks thousands of unmapped codes.</InsightBar>
    </Frame>
  );
}

/* ------------------------------------------------------------------ slide 19: policies and culture */

const POLICIES: { name: string; owner: string; text: string; key?: boolean }[] = [
  { name: "Data Management", owner: "Head of Data; DMO", text: "One owner and one golden source per CDE; glossary, dictionary, lineage" },
  { name: "Data Quality", owner: "DMO; data owners", text: "Rules, thresholds and escalation; fixes closed only on evidence" },
  { name: "Data Sharing", owner: "DPO; Legal", text: "Approved purposes and agreements; Shopee data only within scope" },
  { name: "Personal Data Protection", owner: "DPO; Head of Marketing", text: "Authoritative consent, shared suppression list, send-time check", key: true },
  { name: "Marketing Communications", owner: "Head of Marketing", text: "Approved offers, frequency caps, preferences and reason codes" },
  { name: "Credit Eligibility and Underwriting", owner: "Designated Credit Risk authority", text: "Income verified where a credit offer needs it" },
  { name: "Model Risk and AI Governance", owner: "CRO; NBA product owner", text: "AI inventory, approved rule versions, fairness testing, oversight" },
  { name: "Access and Retention", owner: "CTO; data owners", text: "Authorised access, security, retention and controlled disposal" },
];

const CULTURE: { name: string; owner: string; blocks: string[] }[] = [
  { name: "Tone at the top", owner: "CEO; Head of Data", blocks: ["KPIs and rewards", "Corporate values", "Senior communications"] },
  { name: "Embedding into operations", owner: "Business heads; stewards", blocks: ["Decision-making", "Data-enabled processes", "Capability building"] },
  { name: "Enabling employees", owner: "DMO; CTO", blocks: ["Frameworks", "Policies", "Procedures", "Better tools"] },
  { name: "Long-term sustainability", owner: "Head of Data, with HR", blocks: ["Success stories", "Worker empowerment"] },
];

export function PolicyCulture(p: NewProps) {
  const g = 10;
  const pw = (CW - 3 * g) / 4;
  const ph = 92;
  const py = TOP + 24;
  const cy = py + 2 * ph + g + 34;
  const cw = (CW - 3 * g) / 4;
  const chh = 128;
  return (
    <Frame p={p}>
      <div className={sans} style={{ ...abs(X0, TOP, CW, 18), display: "flex", alignItems: "baseline", gap: 10 }}>
        <Label>Eight policy areas</Label>
        <span style={{ fontSize: 13, color: T.muted }}>make the controls mandatory, each with a named owner</span>
      </div>
      {POLICIES.map((pol, i) => (
        <div key={pol.name} className={sans} style={{ ...abs(X0 + (i % 4) * (pw + g), py + Math.floor(i / 4) * (ph + g), pw, ph), borderRadius: 10, background: pol.key ? T.peach : T.white, border: `1px solid ${pol.key ? "#FFD2B8" : T.line}`, borderTop: `4px solid ${pol.key ? T.orange : T.sand}`, boxSizing: "border-box", padding: "8px 12px" }}>
          <div className="font-serif" style={{ fontSize: 16, lineHeight: 1.12 }}>{pol.name}</div>
          <div style={{ marginTop: 3, fontSize: 12, fontWeight: 700, color: T.deep }}>{pol.owner}</div>
          <div style={{ marginTop: 3, fontSize: 12, lineHeight: 1.3, color: T.muted }}>{pol.text}</div>
        </div>
      ))}

      <div className={sans} style={{ ...abs(X0, cy - 26, CW, 18), display: "flex", alignItems: "baseline", gap: 10 }}>
        <Label>Twelve culture building blocks</Label>
        <span style={{ fontSize: 13, color: T.muted }}>make the controls last, in four groups, each with an owner</span>
      </div>
      {CULTURE.map((c, i) => (
        <div key={c.name} className={sans} style={{ ...abs(X0 + i * (cw + g), cy, cw, chh), borderRadius: 10, background: i === 0 ? T.ink : i === 3 ? T.orange : T.cream, color: i === 0 || i === 3 ? T.white : T.ink, boxSizing: "border-box", padding: "10px 12px", display: "flex", flexDirection: "column" }}>
          <div className="font-serif" style={{ fontSize: 17, lineHeight: 1.12 }}>{c.name}</div>
          <div style={{ marginTop: 3, fontSize: 12, fontWeight: 700, color: i === 0 ? T.orange : i === 3 ? "#FFE3D2" : T.deep }}>{c.owner}</div>
          <div style={{ marginTop: "auto", display: "flex", flexWrap: "wrap", gap: 5 }}>
            {c.blocks.map((b) => (
              <span key={b} style={{ fontSize: 12, fontWeight: 600, lineHeight: "20px", padding: "0 8px", borderRadius: 6, background: i === 0 ? "rgba(255,255,255,0.12)" : i === 3 ? "rgba(255,255,255,0.22)" : T.white, border: i === 0 || i === 3 ? "none" : `1px solid ${T.line}`, whiteSpace: "nowrap" }}>
                {b}
              </span>
            ))}
          </div>
        </div>
      ))}
      <InsightBar label="" style={abs(X0, cy + chh + 12, CW, 36)}>Policies say what must happen; culture is why people do it when no one is checking.</InsightBar>
    </Frame>
  );
}

/* ------------------------------------------------------------------ slide 20: back to the use cases and their value */

const FOUNDATION: string[] = ["Data inventory and gaps closed", "24 CDEs, each owned", "One catalogue of definitions", "Lineage and two control gates", "DQ rules, thresholds and dashboard", "Remediation that is retested", "Governance, policies and culture"];

const USE_CASES: { icon: ReactNode; name: string; text: string; data: string }[] = [
  { icon: <Sparkles size={18} color={T.white} />, name: "Cross-sell", text: "The right next product: Daniel’s no-FX-fee Mari Credit Card offer", data: "Transactions, MCC map, eligibility, consent" },
  { icon: <Target size={18} color={T.white} />, name: "Consumer targeting", text: "The right customers in each segment, with less marketing wastage", data: "Identity, consent, behaviour, responses" },
  { icon: <Layers size={18} color={T.white} />, name: "Customer experience", text: "A personal insights dashboard and timely treats such as birthdays", data: "Categorised spend, date of birth" },
];

export function ValueBack(p: NewProps) {
  const { goId } = useDeckNav();
  const y = TOP + 6;
  const h = 330;
  const fw = 300;
  const vw = 300;
  const g = 44;
  const uw = CW - fw - vw - 2 * g;
  const ux = X0 + fw + g;
  const vx = ux + uw + g;
  const arrow = (x: number) => (
    <span style={{ ...abs(x, y + h / 2 - 15, g, 30), display: "flex", alignItems: "center", justifyContent: "center" }}>
      <ArrowRight size={26} strokeWidth={2.5} color={T.orange} />
    </span>
  );
  return (
    <Frame p={p}>
      {/* the foundation the seven steps build */}
      <div className={sans} style={{ ...abs(X0, y, fw, h), borderRadius: 14, background: T.ink, color: T.white, boxSizing: "border-box", padding: "16px 18px", display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <Database size={18} color={T.orange} />
          <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: T.orange }}>Trusted data foundation</span>
        </div>
        <div className="font-serif" style={{ marginTop: 8, fontSize: 19, lineHeight: 1.2 }}>What the seven steps leave MariBank with</div>
        <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 7 }}>
          {FOUNDATION.map((f) => (
            <div key={f} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, lineHeight: 1.25 }}>
              <Check size={15} strokeWidth={3} color={T.orange} style={{ flexShrink: 0 }} />
              {f}
            </div>
          ))}
        </div>
      </div>
      {arrow(X0 + fw)}

      {/* the three use cases it serves */}
      <div style={abs(ux, y, uw, h)}>
        <Label>Three use cases, one foundation</Label>
        <div style={{ marginTop: 10, display: "flex", flexDirection: "column", gap: 10 }}>
          {USE_CASES.map((u) => (
            <Card key={u.name} tone="white" style={{ height: 94, padding: "10px 14px", display: "flex", gap: 12, alignItems: "flex-start" }}>
              <span style={{ width: 34, height: 34, borderRadius: 999, background: T.orange, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{u.icon}</span>
              <div className={sans}>
                <div className="font-serif" style={{ fontSize: 18, lineHeight: 1.1 }}>{u.name}</div>
                <div style={{ marginTop: 3, fontSize: 13, lineHeight: 1.35 }}>{u.text}</div>
                <div style={{ marginTop: 3, fontSize: 12, color: T.muted }}>
                  <b style={{ color: T.deep }}>Relies on</b> {u.data}
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
      {arrow(ux + uw)}

      {/* the value */}
      <div className={sans} style={{ ...abs(vx, y, vw, h), borderRadius: 14, background: T.orange, color: T.white, boxSizing: "border-box", padding: "16px 18px", display: "flex", flexDirection: "column" }}>
        <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "#FFE3D2" }}>Indicative annual net benefit</span>
        <div className="font-serif" style={{ marginTop: 8, fontSize: 48, lineHeight: 1 }}>S$213,000</div>
        <div style={{ marginTop: 6, fontSize: 13, lineHeight: 1.35 }}>Income Approach, Incremental Revenue Method, after additional operating costs</div>
        <div style={{ marginTop: 14, paddingTop: 10, borderTop: "1px solid rgba(255,255,255,0.35)", fontSize: 13, lineHeight: 1.4 }}>
          <b>Room to scale</b> as the same foundation serves more products and journeys.
        </div>
        <button type="button" onClick={() => goId("p7")} style={{ all: "unset", cursor: "pointer", marginTop: "auto", borderRadius: 999, background: T.white, color: T.deep, padding: "7px 14px", fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          Back to the valuation <ArrowRight size={15} strokeWidth={2.5} />
        </button>
      </div>

      {/* the honest caveat and the recommendation */}
      <div className={sans} style={{ ...abs(X0, y + h + 14, CW, 40), borderRadius: 10, border: `1px solid ${T.line}`, boxSizing: "border-box", padding: "0 16px", display: "flex", alignItems: "center", gap: 14, fontSize: 13.5, lineHeight: 1.3 }}>
        <Label color={T.muted} style={{ whiteSpace: "nowrap" }}>Necessary, not sufficient</Label>
        <span>Good data makes the value possible; model effectiveness, offer relevance, timing and execution decide how much is realised.</span>
      </div>
      <InsightBar label="Recommendation" style={abs(X0, y + h + 14 + 40 + 10, CW, 42)}>
        Proceed as a controlled pilot, and scale only when data quality, customer outcomes and financial returns justify it.
      </InsightBar>
    </Frame>
  );
}


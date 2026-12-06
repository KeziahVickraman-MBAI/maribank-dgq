"use client";

/**
 * Slides 14-16: one illustrative MCC case study, followed end to end. A card-scheme update adds airline merchant
 * category codes that the category map (RD01) lacks; Daniel's airline payment carries one, so rule R19 on CDE C18
 * turns red. Slide 14 measures and reports it, slide 15 investigates the root cause and assesses impact, slide 16
 * remediates and sustains the fix. All values are the report's illustrative scenario, not MariBank data.
 */
import { ArrowLeft, ArrowRight, BadgeCheck, Bot, Check, CircleCheck, CreditCard, Eye, FileSearch, GitBranch, LayoutDashboard, Scale, ScrollText, ShieldCheck, Target, UserCog, Wrench, type LucideIcon } from "lucide-react";
import { Frame, Label, T, X0 as X0_RAW, CW as CW_RAW, abs, type NewProps } from "./ui";
import { TOP } from "./ReportUI";
import { COUNTS, DIMENSIONS, HEAT_ROWS, RULE, passRate, statusOf } from "@/data/dq";

const sans = "font-sans";
/** Content edges snapped to whole pixels (58 to 1222) so every line and box edge is crisp. */
const X0 = Math.ceil(X0_RAW);
const CW = Math.floor(X0_RAW + CW_RAW) - X0;

/* ------------------------------------------------------------------ shared: a quiet journey marker */

const JOURNEY = ["Measure and report", "Investigate", "Assess impact", "Remediate", "Retest", "Monitor"];

/** One quiet line: the six case stages (this slide's in orange) and, at the right, the illustrative-data note. */
function Journey({ on }: { on: number[] }) {
  const first = Math.min(...on);
  return (
    <div className={sans} style={{ ...abs(X0, TOP, CW, 18), display: "flex", alignItems: "center", gap: 8, fontSize: 12.5, lineHeight: 1, whiteSpace: "nowrap" }}>
      <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: T.muted, marginRight: 4 }}>Case</span>
      {JOURNEY.map((j, i) => {
        const active = on.includes(i);
        const done = i < first;
        return (
          <span key={j} style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 3, fontWeight: active ? 800 : 500, color: active ? T.orange : done ? T.muted : "#A79C93" }}>
              {done ? <Check size={12} strokeWidth={3} /> : null}
              {j}
            </span>
            {i < JOURNEY.length - 1 ? <span style={{ color: "#C9BDB3" }}>›</span> : null}
          </span>
        );
      })}
    </div>
  );
}

const Y = TOP + 32; // content starts below the journey marker

/* ------------------------------------------------------------------ slide 14: measure, report and prioritise */

type St = "green" | "amber" | "red";
const DIM_SHORT: Record<string, string> = { Accuracy: "Acc", Completeness: "Com", Conformity: "Conf", Consistency: "Cons", Coverage: "Cov", Timeliness: "Time", Uniqueness: "Uniq" };
const RANK: Record<St, number> = { red: 3, amber: 2, green: 1 };
/** The dashboard is computed from the 33-rule assessment: each cell shows the worst status of its rules. */
const GRID = HEAT_ROWS.map((row) => ({
  name: { "Product holding": "Product holdings", "Card transaction": "Card transactions", Savings: "Savings balances", "Offer response": "Offer responses" }[row.group] ?? row.group,
  cells: DIMENSIONS.map((d) => {
    const ids = row.cells[d];
    if (!ids || !ids.length) return null;
    return ids.map((id) => statusOf(RULE(id)) as St).sort((a, b) => RANK[b] - RANK[a])[0];
  }),
}));
const CELL = { green: T.green, amber: T.amber, red: T.red } as const;

const pct = (id: string, dp = 2) => `${passRate(RULE(id)).toFixed(dp)}%`;
/** The five priority issues behind the six red rules, ranked by consequence (report "gaps and priorities"). */
const ISSUES: { name: string; harm: string; result: string; contained: boolean }[] = [
  { name: "Consent withdrawal", harm: "Potential unauthorised outreach and regulatory consequences", result: `R33 ${pct("R33", 4)} · R11 ${pct("R11")} vs 100%`, contained: false },
  { name: "Duplicate response events", harm: "Distorted campaign ROI and model feedback", result: `R26 ${pct("R26")} vs ${RULE("R26").green}%`, contained: false },
  { name: "Unmapped MCCs", harm: "Missed cross-selling opportunities", result: `R19 ${pct("R19")} vs ${RULE("R19").green}%`, contained: true },
  { name: "Inconsistent consent copies", harm: "Appropriate offers suppressed", result: `R12 ${pct("R12")} vs 100%`, contained: true },
  { name: "Missing income", harm: "Potentially eligible customers excluded", result: `R8 ${pct("R8")} vs ${RULE("R8").green}%`, contained: true },
];

/** What we recommend MariBank does: monitoring and reporting practices. */
const MONITOR_RECS: { h: string; t: string; icon: LucideIcon }[] = [
  { h: "Monitor against agreed thresholds", t: "Track data quality across CDEs through a central dashboard", icon: LayoutDashboard },
  { h: "Prioritise by business impact", t: "Weigh commercial, customer and regulatory consequences", icon: Target },
  { h: "Escalate and resolve", t: "Assign every issue, contained ones included, to its accountable owner", icon: UserCog },
];

const card = { background: T.white, border: "1px solid #EFE6DE", borderRadius: 14, boxShadow: "0 1px 2px rgba(60,30,10,0.04), 0 8px 20px rgba(60,30,10,0.06)", boxSizing: "border-box" as const };
const capsSm = { fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: T.deep, whiteSpace: "nowrap" as const };

/** "Recommended practice" and "Illustrative application" labels, used the same way on all three slides. */
function Tag({ x, y, kind }: { x: number; y: number; kind: "rec" | "app" }) {
  return (
    <span className={sans} style={{ ...abs(x, y, undefined, 20), display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: kind === "rec" ? T.white : T.deep, background: kind === "rec" ? T.orange : "#FFF1E7", border: kind === "rec" ? "none" : "1px solid #FFD2B8", borderRadius: 999, padding: "0 10px", boxSizing: "border-box", whiteSpace: "nowrap" }}>
      {kind === "rec" ? "We recommend" : "Illustrative application"}
    </span>
  );
}

export function S14(p: NewProps) {
  // recommended practices: one ribbon across the top
  const ry = Y;
  const rh = 70;
  const rw3 = (CW - 2 * 14) / 3;
  // the illustrative application beneath
  const ay = ry + rh + 16;
  const dy = ay + 52; // dashboard card and issues
  const dw = 540;
  const gx = 18;
  const nameW = 140;
  const cw = 40;
  const gr = 19; // grid row height
  const ix = X0 + dw + 24;
  const iw = X0 + CW - ix;
  const ih = 42;
  return (
    <Frame p={p}>
      <Journey on={[0]} />

      {/* what we recommend */}
      <Tag x={X0} y={ry - 26 + 26} kind="rec" />
      {MONITOR_RECS.map(({ h, t, icon: Icon }, i) => (
        <div key={h} className={sans} style={{ ...abs(X0 + i * (rw3 + 14), ry + 26, rw3, rh - 26 + 14), display: "flex", alignItems: "flex-start", gap: 11 }}>
          <span style={{ width: 34, height: 34, borderRadius: 10, background: T.orange, color: T.white, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Icon size={18} />
          </span>
          <div>
            <div className="font-serif" style={{ fontSize: 17, lineHeight: 1.15, color: T.ink }}>{h}</div>
            <div style={{ marginTop: 2, fontSize: 12.5, lineHeight: 1.3, color: T.muted }}>{t}</div>
          </div>
        </div>
      ))}

      {/* the illustrative application */}
      <div style={{ ...abs(X0, ay + 4, CW, 1), background: "#F1E7DE" }} />
      <Tag x={X0} y={ay + 14} kind="app" />
      <div className={sans} style={{ ...abs(X0 + 214, ay + 16, CW - 214, 18), fontSize: 12.5, color: T.muted }}>
        A hypothetical assessment of our 33 proposed DQ rules shows how the framework could work.
      </div>

      {/* the dashboard, computed rule by rule */}
      <div className={sans} style={{ ...abs(X0, dy, dw, 640 - dy), ...card }}>
        <div style={{ ...abs(gx, 12, dw - 2 * gx, 30), display: "flex", alignItems: "center", gap: 10 }}>
          <span className="font-serif" style={{ fontSize: 17, lineHeight: 1, color: T.ink, marginRight: 4 }}>DQ dashboard</span>
          {[
            [COUNTS.rules, "rules", T.ink, "#F6F0EA"],
            [COUNTS.green, "green", T.green.text, T.green.bg],
            [COUNTS.amber, "amber", T.amber.text, T.amber.bg],
            [COUNTS.red, "red", T.red.text, T.red.bg],
          ].map(([n, t, fg, bg]) => (
            <span key={t as string} style={{ display: "inline-flex", alignItems: "baseline", gap: 5, background: bg as string, borderRadius: 8, padding: "3px 9px" }}>
              <span className="font-serif" style={{ fontSize: 17, lineHeight: 1, color: fg as string }}>{n}</span>
              <span style={{ fontSize: 11.5, fontWeight: 600, color: fg as string }}>{t}</span>
            </span>
          ))}
        </div>
        <div style={{ ...abs(gx + nameW, 52, DIMENSIONS.length * cw, 14), display: "flex" }}>
          {DIMENSIONS.map((d) => (
            <span key={d} style={{ width: cw, textAlign: "center", fontSize: 11, fontWeight: 700, color: T.muted }}>{DIM_SHORT[d]}</span>
          ))}
        </div>
        {GRID.map((r, i) => (
          <div key={r.name} style={{ ...abs(gx, 70 + i * gr, nameW + DIMENSIONS.length * cw, gr), display: "flex", alignItems: "center" }}>
            <span style={{ width: nameW, fontSize: 12.5, color: T.ink, whiteSpace: "nowrap" }}>{r.name}</span>
            {r.cells.map((c, j) => (
              <span key={j} style={{ width: cw, display: "flex", justifyContent: "center" }}>
                <span style={{ width: 26, height: 14, borderRadius: 4, boxSizing: "border-box", background: c ? CELL[c].bg : "transparent", border: c ? `1.5px solid ${CELL[c].edge}` : "1px dashed #E7DCD2" }} />
              </span>
            ))}
          </div>
        ))}
        <div style={{ ...abs(gx + nameW + DIMENSIONS.length * cw + 16, 70, dw - (gx + nameW + DIMENSIONS.length * cw + 16) - gx, 10 * gr), display: "flex", flexDirection: "column", justifyContent: "center", gap: 7, fontSize: 11.5, color: T.muted }}>
          {(["green", "amber", "red"] as St[]).map((s) => (
            <span key={s} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 13, height: 9, borderRadius: 3, background: CELL[s].bg, border: `1.5px solid ${CELL[s].edge}` }} />
              {s[0].toUpperCase() + s.slice(1)}
            </span>
          ))}
          <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <span style={{ width: 13, height: 9, borderRadius: 3, border: "1px dashed #D9CCC1", boxSizing: "border-box" }} />
            No rule
          </span>
        </div>
        <div style={{ ...abs(gx, 70 + 10 * gr + 8, dw - 2 * gx, 16), fontSize: 12, color: T.ink, whiteSpace: "nowrap" }}>
          <b style={{ color: T.deep }}>Pass rate</b> = records passing ÷ records assessed, against green and red thresholds
        </div>
        <div style={{ ...abs(gx, 70 + 10 * gr + 30, dw - 2 * gx, 14), fontSize: 11.5, fontStyle: "italic", color: T.muted }}>* Illustrative case study</div>
      </div>

      {/* five priority issues, ranked by consequence */}
      <div className={sans} style={{ ...abs(ix, dy + 2, iw, 16), fontSize: 13, color: T.ink }}>
        <b>Six red rules, five priority issues</b> <span style={{ color: T.muted }}>· ranked by consequence, not by failure count</span>
      </div>
      {ISSUES.map((it, i) => (
        <div key={it.name} className={sans} style={{ ...abs(ix, dy + 26 + i * ih, iw, ih - 4), display: "flex", alignItems: "center", gap: 12, borderBottom: i < 4 ? "1px solid #F1E7DE" : "none" }}>
          <span className="font-serif" style={{ width: 20, fontSize: 21, lineHeight: 1, color: T.orange, flexShrink: 0 }}>{i + 1}</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.2, color: T.ink }}>{it.name}</div>
            <div style={{ fontSize: 12, lineHeight: 1.25, color: T.muted }}>{it.harm}</div>
          </div>
          <div style={{ textAlign: "right", flexShrink: 0 }}>
            <span style={{ display: "inline-block", fontSize: 10.5, fontWeight: 800, letterSpacing: "0.06em", padding: "2px 8px", borderRadius: 999, color: it.contained ? T.green.text : T.red.text, background: it.contained ? T.green.bg : T.red.bg }}>{it.contained ? "CONTAINED" : "UNCONTAINED"}</span>
            <div style={{ marginTop: 3, fontSize: 11, color: T.muted, whiteSpace: "nowrap" }}>{it.result}</div>
          </div>
        </div>
      ))}
      {/* why consequence, not frequency */}
      <div className={sans} style={{ ...abs(ix, dy + 26 + 5 * ih + 8, iw, 640 - (dy + 26 + 5 * ih + 8)), background: "#FFF3EB", borderRadius: 12, boxSizing: "border-box", padding: "9px 14px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 4, fontSize: 12.5, lineHeight: 1.35, color: T.ink }}>
        <div>
          <b style={{ color: T.deep }}>Consent ranks first</b> at {pct("R33", 4)} against a 100% threshold: very few failures, but each one can reach a customer.
        </div>
        <div>
          <b style={{ color: T.deep }}>Contained is not harmless:</b> controls block unsuitable offers, but suitable ones are lost too.
        </div>
      </div>
    </Frame>
  );
}

/* ------------------------------------------------------------------ slide 15: investigate root cause, assess impact */

const APPROACH: { h: string; t: string }[] = [
  { h: "Trace the defect to its origin", t: "Work back through the architecture" },
  { h: "Validate the suspected cause", t: "A cause is a hypothesis until proven" },
  { h: "Classify and assess impact", t: "The category decides the remediation" },
];

/** The backward investigation: the defect first, then each stage back through the architecture. */
const HOPS: { band: string; where: string; text: string; tag: string; kind: "symptom" | "cause" | "ok"; ev: number[] }[] = [
  { band: "Consume", where: "Spending profile", text: "R19 coverage red: travel spend left uncategorised", tag: "Identified defect", kind: "symptom", ev: [3] },
  { band: "Curate", where: "Category map RD01", text: "No category for the new airline code", tag: "Suspected cause", kind: "cause", ev: [2, 4] },
  { band: "Capture", where: "Card platform", text: "Transaction recorded correctly; passes Gate 1", tag: "Correctly captured", kind: "ok", ev: [1] },
  { band: "Source", where: "Card scheme", text: "New code issued in a scheme release", tag: "Valid source code", kind: "ok", ev: [1] },
];
const EVIDENCE: { n: number; t: string; icon: LucideIcon }[] = [
  { n: 1, t: "Source records", icon: FileSearch },
  { n: 2, t: "System logs", icon: ScrollText },
  { n: 3, t: "Lineage documentation", icon: GitBranch },
  { n: 4, t: "Reconciliation", icon: Scale },
];
const CATS: { name: string; note: string; hl?: "this" | "other" }[] = [
  { name: "Manual data entry", note: "Amber only" },
  { name: "External parties", note: "None: codes valid" },
  { name: "Program logic or data transformation", note: "MCC case: map not updated", hl: "this" },
  { name: "Data operations", note: "Issues 1, 2 and 4", hl: "other" },
  { name: "End-user computing", note: "None found" },
];
const IMPACT: string[] = ["Missing MCC mapping", "Incomplete spending profile", "Less relevant recommendations", "Potential missed cross-selling"];

function EvDot({ n }: { n: number }) {
  return <span style={{ width: 17, height: 17, borderRadius: 99, border: `1.2px solid ${T.orange}`, color: T.deep, fontSize: 10.5, fontWeight: 700, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{n}</span>;
}

export function S15(p: NewProps) {
  const lw = 300; // recommended approach
  const mx = X0 + lw + 30; // illustrative application
  const mw = X0 + CW - mx;
  const hg = 30;
  const hw = (mw - 3 * hg) / 4;
  const bandY = Y + 30;
  const hopY = bandY + 30;
  const hopH = 136;
  const backY = hopY + hopH + 14;
  const botY = Y + 30 + 272; // categories, below the approach panel
  const tone = (k: "symptom" | "cause" | "ok") => (k === "symptom" ? { fg: T.red.text, bg: T.red.bg } : k === "cause" ? { fg: T.white, bg: T.orange } : { fg: T.green.text, bg: T.green.bg });
  const hopX = (k: number) => mx + (3 - k) * (hw + hg); // the defect at the right (Consume), the source at the left
  return (
    <Frame p={p}>
      <Journey on={[1, 2]} />

      {/* what we recommend: an evidence-based investigation */}
      <Tag x={X0} y={Y} kind="rec" />
      <div className={sans} style={{ ...abs(X0, Y + 30, lw, botY - 18 - Y - 30), background: "#FFF6F0", border: "1px solid #FBE2D2", borderRadius: 14, boxSizing: "border-box", padding: "12px 16px", display: "flex", flexDirection: "column" }}>
        {APPROACH.map((a, i) => (
          <div key={a.h} style={{ display: "flex", gap: 11, alignItems: "flex-start", marginTop: i ? 10 : 0 }}>
            <span className="font-serif" style={{ fontSize: 24, lineHeight: 1, color: T.orange, width: 16, flexShrink: 0 }}>{i + 1}</span>
            <div>
              <div className="font-serif" style={{ fontSize: 16, lineHeight: 1.15, color: T.ink, whiteSpace: "nowrap" }}>{a.h}</div>
              <div style={{ marginTop: 2, fontSize: 12, lineHeight: 1.3, color: T.muted, whiteSpace: "nowrap" }}>{a.t}</div>
            </div>
          </div>
        ))}
        <div style={{ marginTop: "auto", paddingTop: 9, borderTop: "1px solid #FBE2D2" }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.deep }}>Evidence</div>
          <div style={{ marginTop: 6, display: "grid", gridTemplateColumns: "1.3fr 1fr", rowGap: 6, columnGap: 6 }}>
            {EVIDENCE.map(({ n, t, icon: Icon }) => (
              <span key={n} style={{ display: "inline-flex", alignItems: "center", gap: 5, fontSize: 11.5, color: T.ink, whiteSpace: "nowrap" }}>
                <EvDot n={n} />
                <Icon size={13} color={T.orange} />
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* illustrative application: investigating unmapped merchant codes */}
      <Tag x={mx} y={Y} kind="app" />
      <div className={sans} style={{ ...abs(mx + 212, Y + 1, mw - 212, 18), fontSize: 13, color: T.ink, whiteSpace: "nowrap" }}>
        <b>Investigating unmapped merchant codes (Issue 3)</b>
      </div>
      {HOPS.map((h, k) => (
        <div key={h.band} style={{ ...abs(hopX(k), bandY, hw, 22), background: "#FFEFE4", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Label>{h.band}</Label>
        </div>
      ))}
      {HOPS.map((h, k) => {
        const tn = tone(h.kind);
        return (
          <div key={h.where} className={sans} style={{ ...abs(hopX(k), hopY, hw, hopH), ...card, border: `1.5px solid ${h.kind === "cause" ? T.orange : "#EFE6DE"}`, padding: "10px 12px", display: "flex", flexDirection: "column" }}>
            <span style={{ alignSelf: "flex-start", fontSize: 10.5, fontWeight: 800, letterSpacing: "0.06em", textTransform: "uppercase", padding: "2px 8px", borderRadius: 999, color: tn.fg, background: tn.bg, whiteSpace: "nowrap" }}>{h.tag}</span>
            <div className="font-serif" style={{ marginTop: 7, fontSize: 16, lineHeight: 1.15, color: T.ink }}>{h.where}</div>
            <div style={{ marginTop: 3, fontSize: 12.5, lineHeight: 1.3, color: T.ink }}>{h.text}</div>
            <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 5, fontSize: 11, color: T.muted }}>
              Evidence
              {h.ev.map((e) => (
                <EvDot key={e} n={e} />
              ))}
            </div>
          </div>
        );
      })}
      <svg aria-hidden style={{ ...abs(0, 0, 1280, 720), pointerEvents: "none" }} viewBox="0 0 1280 720">
        {[0, 1, 2].map((k) => {
          const x1 = hopX(k) - 4;
          const x2 = hopX(k + 1) + hw + 4;
          const y = hopY + hopH / 2;
          return (
            <g key={k}>
              <line x1={x1} y1={y} x2={x2 + 7} y2={y} stroke={T.orange} strokeWidth={2} />
              <path d={`M ${x2 + 8} ${y - 4.5} L ${x2} ${y} L ${x2 + 8} ${y + 4.5} Z`} fill={T.orange} />
            </g>
          );
        })}
      </svg>
      <div className={sans} style={{ ...abs(mx, backY, mw, 18), display: "flex", alignItems: "center", gap: 8, fontSize: 12.5, color: T.ink, whiteSpace: "nowrap" }}>
        <ArrowLeft size={14} color={T.orange} />
        <span>
          <b style={{ color: T.deep }}>Tracing the defect back through the architecture:</b> valid source data can still produce poor downstream outcomes
        </span>
      </div>

      {/* five root-cause categories */}
      <div className={sans} style={{ ...abs(X0, botY, CW, 16), ...capsSm }}>Five root-cause categories</div>
      {CATS.map((c, i) => {
        const w = (CW - 4 * 10) / 5;
        const hl = c.hl === "this";
        return (
          <div key={c.name} className={sans} style={{ ...abs(X0 + i * (w + 10), botY + 22, w, 52), borderRadius: 12, boxSizing: "border-box", padding: "7px 12px", background: hl ? T.orange : c.hl === "other" ? "#FFF1E7" : "#F6F0EA", border: hl ? "none" : `1px solid ${c.hl === "other" ? "#FFD2B8" : "#EDE3DA"}`, display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.2, color: hl ? T.white : T.ink }}>{c.name}</div>
            <div style={{ fontSize: 11.5, lineHeight: 1.25, marginTop: 2, color: hl ? "#FFE9DA" : T.muted }}>{c.note}</div>
          </div>
        );
      })}

      {/* potential business impact, and the fitness-for-purpose point */}
      <div className={sans} style={{ ...abs(X0, botY + 86, CW, 30), display: "flex", alignItems: "center" }}>
        <span style={{ ...capsSm, fontSize: 11, marginRight: 12 }}>Potential business impact</span>
        {IMPACT.map((t, i) => (
          <span key={t} style={{ display: "inline-flex", alignItems: "center" }}>
            <span style={{ fontSize: 12.5, fontWeight: i === IMPACT.length - 1 ? 700 : 500, color: i === IMPACT.length - 1 ? T.deep : T.ink, background: i === IMPACT.length - 1 ? "#FFE3CF" : "#FBF7F3", borderRadius: 999, padding: "5px 11px", whiteSpace: "nowrap" }}>{t}</span>
            {i < IMPACT.length - 1 ? <ArrowRight size={14} color={T.orange} style={{ margin: "0 5px" }} /> : null}
          </span>
        ))}
      </div>
    </Frame>
  );
}

/* ------------------------------------------------------------------ slide 16: remediate, verify and prevent */

const EXAMPLES: { n: number; title: string; tactical: string; strategic: string; owner: string; verify: string; icon: LucideIcon }[] = [
  {
    n: 1,
    title: "Unmapped MCCs",
    tactical: "Correct the missing mappings and rebuild affected customer spending profiles",
    strategic: "Embed mapping updates into governed card-scheme release and change controls",
    owner: "Head of Cards",
    verify: "R19 coverage ≥99.5% for three consecutive weekly runs, with mapping correctness verified",
    icon: CreditCard,
  },
  {
    n: 2,
    title: "Consent withdrawal",
    tactical: "Suppress affected outreach, correct consent records and investigate affected customers",
    strategic: "An authoritative real-time consent service, with send-time validation at Gate 2",
    owner: "Head of Marketing, with DPO oversight",
    verify: "R11 and R33 at 100% for 14 consecutive days, with control effectiveness testing",
    icon: ShieldCheck,
  },
];
const CONTROLS3: { h: string; does: string; eg: string; icon: LucideIcon }[] = [
  { h: "Preventive", does: "Stop defects or unsafe decisions", eg: "Mandatory-field checks; fail-closed consent; reference data change control", icon: ShieldCheck },
  { h: "Detective", does: "Identify defects promptly", eg: "DQ dashboard; source-to-target reconciliation; checks for prompts after withdrawal", icon: Eye },
  { h: "Corrective", does: "Resolve defects, restore reliable data", eg: "Correct defective data; rebuild features; correct financial reporting", icon: Wrench },
];

export function S16(p: NewProps) {
  const labW = 236; // the recommended practices
  const mw = 850;
  const exW = (mw - labW - 2 * 14) / 2;
  const exX = (i: number) => X0 + labW + 14 + i * (exW + 14);
  const hy = Y + 28; // column headers
  const hh = 36;
  const lanes: { key: "tactical" | "strategic" | "verify"; n: number; label: string; sub: string; y: number; h: number }[] = [
    { key: "tactical", n: 1, label: "Tactical remediation", sub: "Correct and contain the immediate defect", y: hy + hh + 6, h: 60 },
    { key: "strategic", n: 2, label: "Strategic remediation", sub: "Address the underlying cause", y: hy + hh + 6 + 66, h: 60 },
    { key: "verify", n: 3, label: "Control verification", sub: "Test the remediation and confirm it works", y: hy + hh + 6 + 132, h: 78 },
  ];
  const mEnd = lanes[2].y + lanes[2].h;
  const px = X0 + mw + 20; // closing an issue
  const pw = X0 + CW - px;
  const cy = mEnd + 16; // controls
  const ch = 74;
  const cw3 = (CW - 2 * 14) / 3;
  const ay = cy + ch + 10;
  return (
    <Frame p={p}>
      <Journey on={[3, 4, 5]} />

      <Tag x={X0} y={Y} kind="rec" />
      <span className={sans} style={{ ...abs(X0 + labW + 14, Y), display: "inline-flex" }}>
        <Tag x={0} y={0} kind="app" />
      </span>
      <span className={sans} style={{ ...abs(X0 + CW - 420, Y, 420, 20), display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 700, color: T.deep }}>
        <BadgeCheck size={14} color={T.orange} /> Deliverable: proposed remediation and control verification plan · Step 7
      </span>

      {/* example headers */}
      {EXAMPLES.map((e, i) => {
        const Icon = e.icon;
        return (
          <div key={e.title} className={sans} style={{ ...abs(exX(i), hy, exW, hh), display: "flex", alignItems: "center", gap: 10, borderBottom: `2px solid ${T.orange}` }}>
            <span style={{ width: 26, height: 26, borderRadius: 8, background: "#FFE9DA", color: T.orange, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon size={15} />
            </span>
            <span className="font-serif" style={{ fontSize: 18, color: T.ink }}>{e.title}</span>
          </div>
        );
      })}

      {/* the three recommended practices, each applied to both examples */}
      {lanes.map((l) => (
        <div key={l.key}>
          <div className={sans} style={{ ...abs(X0, l.y, labW, l.h), display: "flex", alignItems: "center", gap: 10, background: "#FFF6F0", borderRadius: 12, padding: "0 12px", boxSizing: "border-box" }}>
            <span className="font-serif" style={{ fontSize: 22, lineHeight: 1, color: T.orange, width: 14, flexShrink: 0 }}>{l.n}</span>
            <div>
              <div className="font-serif" style={{ fontSize: 15.5, lineHeight: 1.12, color: T.ink, whiteSpace: "nowrap" }}>{l.label}</div>
              <div style={{ fontSize: 11.5, lineHeight: 1.25, color: T.muted, marginTop: 2 }}>{l.sub}</div>
            </div>
          </div>
          {EXAMPLES.map((e, i) => (
            <div key={e.title} className={sans} style={{ ...abs(exX(i), l.y, exW, l.h), borderRadius: 12, boxSizing: "border-box", padding: "8px 14px", display: "flex", flexDirection: "column", justifyContent: "center", fontSize: 12.5, lineHeight: 1.32, color: T.ink, background: T.white, border: `1px solid ${l.key === "strategic" ? T.orange : "#EFE6DE"}` }}>
              {l.key === "verify" ? (
                <>
                  <div style={{ fontWeight: 700, color: T.deep }}>{e.owner}</div>
                  <div style={{ marginTop: 2 }}>{e.verify}</div>
                </>
              ) : (
                <div>{e[l.key]}</div>
              )}
            </div>
          ))}
        </div>
      ))}

      {/* closing an issue: an acceptable pass rate is not enough */}
      <div className={sans} style={{ ...abs(px, hy, pw, mEnd - hy), background: "#FFF3EB", border: "1px solid #FFD2B8", borderRadius: 14, boxSizing: "border-box", padding: "14px 16px", display: "flex", flexDirection: "column" }}>
        <div className="font-serif" style={{ fontSize: 16.5, lineHeight: 1.2, color: T.ink }}>Restoring the pass rate is not enough</div>
        <div style={{ marginTop: 5, fontSize: 12.5, lineHeight: 1.35, color: T.muted }}>A DQ threshold met again does not prove the cause has gone. Close an issue only after:</div>
        <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 6 }}>
          {["The cause is validated", "The remediation is tested", "The control is shown to work", "The owner signs off"].map((t) => (
            <div key={t} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: T.ink }}>
              <CircleCheck size={15} color={T.orange} />
              {t}
            </div>
          ))}
        </div>
        <div style={{ marginTop: "auto", fontSize: 12, color: T.muted }}>Then monitor continuously</div>
      </div>

      {/* the controls that keep it fixed */}
      {CONTROLS3.map(({ h, does, eg, icon: Icon }, i) => (
        <div key={h} className={sans} style={{ ...abs(X0 + i * (cw3 + 14), cy, cw3, ch), ...card, padding: "10px 14px", display: "flex", gap: 12 }}>
          <span style={{ width: 32, height: 32, borderRadius: 9, background: "#FFE9DA", color: T.orange, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <Icon size={17} />
          </span>
          <div>
            <div style={{ display: "flex", alignItems: "baseline", gap: 8, whiteSpace: "nowrap" }}>
              <span className="font-serif" style={{ fontSize: 16, color: T.ink }}>{h}</span>
              <span style={{ fontSize: 12, fontWeight: 700, color: T.deep }}>{does}</span>
            </div>
            <div style={{ marginTop: 4, fontSize: 12.5, lineHeight: 1.3, color: T.ink }}>{eg}</div>
          </div>
        </div>
      ))}

      <div className={sans} style={{ ...abs(X0, ay, CW, 30), background: "#FBF4EE", borderRadius: 10, display: "flex", alignItems: "center", gap: 10, padding: "0 14px", boxSizing: "border-box", fontSize: 12.5, color: T.ink, whiteSpace: "nowrap" }}>
        <Bot size={15} color={T.orange} />
        <span>
          <b style={{ color: T.deep }}>AI-enabled DQ management:</b> anomaly detection, predictive modelling and suggested corrections, all validated and approved by data owners. AI does not change consent, income or eligibility data.
        </span>
      </div>
      <div className={sans} style={{ ...abs(X0, ay + 38, CW, 18), display: "flex", alignItems: "center", gap: 8, fontSize: 13, color: T.ink }}>
        <ArrowRight size={14} color={T.orange} />
        <span>
          These practices work only with <b style={{ color: T.deep }}>accountable owners and organisational oversight</b>, which our governance proposals provide.
        </span>
      </div>
    </Frame>
  );
}

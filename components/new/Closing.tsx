"use client";

/**
 * Section 07: the rollout and the conclusion. Content follows the report's conclusion (Section 10) and its remediation dates;
 * the phases keep the deck's names, without month ranges or targets the report does not give.
 */
import { Card, Frame, Label, T, X0, CW, abs, type NewProps } from "./ui";
import { TOP } from "./ReportUI";

const sans = "font-sans";

/* ------------------------------------------------------------------ rollout */

const PHASES: { n: string; name: string; text: string; fact: string }[] = [
  { n: "Phase 1", name: "Foundations", text: "CDE register, owners, dictionary, rules, thresholds and the consent gate", fact: "Red-rule fixes due from 4 Dec 2026 to 31 Mar 2027" },
  { n: "Phase 2", name: "Integrate", text: "Customer 360 on bank data only; controls tested; issues fixed at source", fact: "No Shopee data needed" },
  { n: "Phase 3", name: "Pilot", text: "Targeting, cross-sell and the dashboard for a controlled group, with a randomised holdout", fact: "The DMO coordinates, starting with the NBA pilot" },
  { n: "Phase 4", name: "Evaluate and scale", text: "More prompts and products; Shopee data only if consent and value are proven", fact: "Federate once maturity is shown" },
];
const CRITERIA: [string, string][] = [
  ["Data quality", "Every Tier 1 rule green and the eleven zero-tolerance rules at 100%, with no consent incident."],
  ["Business", "Uplift against the holdout group, judged against build, running and promotional costs."],
  ["AI", "Human oversight working, with no fairness finding from the second line."],
];

const DECISIONS: [string, string][] = [
  ["Fund Phase 1", "before any model is built: the foundations come first."],
  ["Give the Head of Data the mandate", "and a lean Data Management Office to use it."],
  ["Appoint owners for the 24 CDEs", "each with one named accountable owner."],
  ["Agree the success criteria", "before scaling, so the pilot has a pass mark."],
];

export function Rollout(p: NewProps) {
  const gap = 34;
  const w = (CW - 3 * gap) / 4;
  const y0 = TOP + 6;
  const ph = 168;
  const by = y0 + ph + 16;
  const lw = 640;
  const rx = X0 + lw + 20;
  const rw = CW - lw - 20;
  const dg = 10;
  const dw = (lw - dg) / 2;
  return (
    <Frame p={p}>
      {PHASES.map((ph_, i) => (
        <div key={ph_.n}>
          <div style={{ ...abs(X0 + i * (w + gap), y0, w, ph), borderRadius: 12, overflow: "hidden", border: `1px solid ${T.line}`, background: T.cream, display: "flex", flexDirection: "column", boxSizing: "border-box" }}>
            <div style={{ padding: "10px 16px 0", flex: 1 }}>
              <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: T.deep }}>{ph_.n}</div>
              <div className="font-serif" style={{ fontSize: 22, lineHeight: 1.1, marginTop: 2 }}>{ph_.name}</div>
              <div className={sans} style={{ fontSize: 13.5, lineHeight: 1.32, marginTop: 5 }}>{ph_.text}</div>
            </div>
            <div className={sans} style={{ background: i === 0 ? T.orange : T.peach, color: i === 0 ? T.white : T.deep, fontSize: 13, fontWeight: 700, lineHeight: 1.25, padding: "8px 16px" }}>{ph_.fact}</div>
          </div>
          {i < 3 && <span className="font-serif" style={{ position: "absolute", left: X0 + i * (w + gap) + w + 6, top: y0 + ph / 2 - 16, fontSize: 28, lineHeight: 1, color: T.orange }}>→</span>}
        </div>
      ))}

      {/* decisions for management */}
      <Label style={{ position: "absolute", left: X0, top: by }}>Decisions we need from management</Label>
      {DECISIONS.map(([h, t], i) => (
        <div key={h} style={{ ...abs(X0 + (i % 2) * (dw + dg), by + 24 + Math.floor(i / 2) * (108 + dg), dw, 108), background: i === 0 ? T.ink : T.peach, color: i === 0 ? T.white : T.ink, borderRadius: 12, padding: "12px 16px", boxSizing: "border-box", borderLeft: `5px solid ${T.orange}` }}>
          <div className="font-serif" style={{ fontSize: 26, lineHeight: 1, color: T.orange }}>{i + 1}</div>
          <div className="font-serif" style={{ fontSize: 17, lineHeight: 1.12, marginTop: 4 }}>{h}</div>
          <div className={sans} style={{ fontSize: 13.5, lineHeight: 1.3, marginTop: 3 }}>{t}</div>
        </div>
      ))}

      {/* success criteria */}
      <Label style={{ position: "absolute", left: rx, top: by }}>Success criteria before we scale</Label>
      {CRITERIA.map(([h, t], i) => (
        <Card key={h} tone="white" style={{ ...abs(rx, by + 24 + i * (64 + 8), rw, 64), padding: "7px 14px", borderLeft: `5px solid ${T.orange}`, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div className="font-serif" style={{ fontSize: 16, lineHeight: 1.1, color: T.deep }}>{h}</div>
          <div className={sans} style={{ fontSize: 13, lineHeight: 1.28, marginTop: 2 }}>{t}</div>
        </Card>
      ))}
      <div className={sans} style={{ ...abs(X0, by + 24 + 2 * 118 + 6, CW), textAlign: "right", fontSize: 12, fontStyle: "italic", color: T.muted }}>
        Phases and decisions are our proposal; the report has no rollout section. Benefits are judged with the holdout group, not our assumptions; remediation dates are in the appendix.
      </div>
    </Frame>
  );
}

/* ------------------------------------------------------------------ conclusion */

const COLS: { head: string; items: string[] }[] = [
  { head: "Why it matters", items: ["Value depends on data that is good enough for its purpose.", "Unmapped merchant codes miss sales; outdated consent costs trust; duplicate events distort ROI."] },
  { head: "What makes it last", items: ["Critical data elements point limited effort where errors matter most; lineage shows how a defect reaches a customer.", "Owners, governance and a shared culture turn fixes into lasting controls."] },
  { head: "What it does not guarantee", items: ["Model quality, customer receptiveness, responsible data use and execution also decide the result.", "Our assessments need validating on MariBank’s own data, and Shopee data stays conditional."] },
];

export function Conclusion(p: NewProps) {
  const gap = 14;
  const w = (CW - 2 * gap) / 3;
  const h = 216;
  return (
    <Frame p={p}>
      {COLS.map((c, i) => (
        <div key={c.head} style={{ ...abs(X0 + i * (w + gap), TOP + 4, w, h), borderRadius: 12, padding: "18px 20px", boxSizing: "border-box", background: i === 2 ? T.white : T.cream, border: i === 2 ? `1.5px dashed ${T.muted}` : "none", borderTop: i === 2 ? undefined : `4px solid ${T.orange}`, display: "flex", flexDirection: "column" }}>
          <div className="font-serif" style={{ fontSize: 23, lineHeight: 1.1, color: i === 2 ? T.ink : T.deep }}>{c.head}</div>
          <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 10 }}>
            {c.items.map((t) => (
              <div key={t} className={sans} style={{ fontSize: 15.5, lineHeight: 1.35, display: "flex", gap: 8 }}>
                <span style={{ color: T.orange, fontWeight: 700 }}>›</span>
                <span>{t}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
      <div style={{ ...abs(X0, TOP + h + 22, CW, 92), background: T.ink, color: T.white, borderRadius: 14, padding: "0 28px", boxSizing: "border-box", display: "flex", alignItems: "center", gap: 20 }}>
        <span className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: T.orange, whiteSpace: "nowrap" }}>The point</span>
        <span className="font-serif" style={{ fontSize: 22, lineHeight: 1.25, fontStyle: "italic" }}>MariBank does not need more data to personalise. It needs 24 critical data elements in ten groups it can trust, each with a name beside it.</span>
      </div>
      <div style={{ ...abs(X0, TOP + h + 22 + 92 + 14, CW, 64), border: `1.5px solid ${T.orange}`, borderRadius: 14, padding: "0 28px", boxSizing: "border-box", display: "flex", alignItems: "center", gap: 20 }}>
        <span className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: T.deep, whiteSpace: "nowrap" }}>Recommendation</span>
        <span className={sans} style={{ fontSize: 16, lineHeight: 1.3, fontWeight: 600 }}>Adopt a controlled pilot, and scale only when data quality, customer outcomes and financial returns justify it.</span>
      </div>
    </Frame>
  );
}

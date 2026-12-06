"use client";

/**
 * Section 06 governance slides (from the teammate's Section 6 pages): Head of Data and who decides what, data owners and how
 * they are chosen, and the nine roles with the three lines of defence. Content follows the report's Section 09.
 */
import { Card, Frame, Label, T, X0, CW, abs, type NewProps } from "./ui";
import { TOP } from "./ReportUI";

const sans = "font-sans";
const foot = (y: number, text: string) => (
  <div className={sans} style={{ ...abs(X0, y, CW), textAlign: "right", fontSize: 12, fontStyle: "italic", color: T.muted }}>{text}</div>
);

/* ------------------------------------------------------------------ 18 · Head of Data leads */

const REPORTING: [string, string][] = [
  ["CRO", "Regulatory alignment, but data is cast as a control"],
  ["CTO", "Easier integration, but quality is framed as a tech issue"],
  ["CFO", "Focus narrows to financial reporting"],
];
const DECIDES: { name: string; sub: string; does: string; tone: "dark" | "orange" | "peach" | "white" }[] = [
  { name: "Board", sub: "Risk Management and Audit Committees", does: "Approves material data policies; oversees significant risks", tone: "dark" },
  { name: "Data Governance Committee", sub: "Senior cross-functional representatives", does: "Coordinates priorities, resolves ownership disputes", tone: "dark" },
  { name: "Head of Data", sub: "Reports to the CEO", does: "Leads the programme, approves standards", tone: "orange" },
  { name: "Lean DMO", sub: "Under the Head of Data", does: "Coordinates; should not become a bottleneck", tone: "peach" },
  { name: "Business and Technology", sub: "Functional link to the DMO", does: "Accountable for their data, systems and controls", tone: "white" },
];

export function GovLead(p: NewProps) {
  const lw = 500;
  const rx = X0 + lw + 40;
  const bw = 330;
  const rh = 72;
  const rg = 10;
  const y0 = TOP + 26;
  const bg = { dark: T.ink, orange: T.orange, peach: T.peach, white: T.white } as const;
  return (
    <Frame p={p}>
      {/* why the CEO */}
      <Card tone="peach" style={{ ...abs(X0, TOP, lw, 232), padding: "16px 20px" }}>
        <Label>Why report to the CEO</Label>
        <div style={{ marginTop: 10, background: T.white, border: `1.5px solid ${T.orange}`, borderRadius: 10, padding: "10px 16px", display: "flex", alignItems: "center", gap: 16 }}>
          <span className="font-serif" style={{ fontSize: 24, color: T.deep }}>CEO</span>
          <span className={sans} style={{ fontSize: 14.5, lineHeight: 1.3, flex: 1 }}>Suits the coordinating role, with risk oversight</span>
          <span className={sans} style={{ fontSize: 13, fontWeight: 700, color: T.deep, whiteSpace: "nowrap" }}>Our pick</span>
        </div>
        <div style={{ marginTop: 8 }}>
          {REPORTING.map(([r, t]) => (
            <div key={r} className={sans} style={{ display: "flex", gap: 16, padding: "6px 16px", fontSize: 14, lineHeight: 1.3 }}>
              <span style={{ width: 44, fontWeight: 700, color: T.muted }}>{r}</span>
              <span>{t}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* start centralised, then federate */}
      <Card tone="white" style={{ ...abs(X0, TOP + 246, lw, 210), padding: "14px 20px" }}>
        <Label>Start centralised, then federate</Label>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10 }}>
          <div className={sans} style={{ flex: 1, textAlign: "center", border: `1.5px dashed ${T.muted}`, borderRadius: 10, padding: "12px 6px", background: T.cream, fontSize: 14, fontWeight: 700, color: T.muted, lineHeight: 1.25 }}>Before: reactive support</div>
          <span className="font-serif" style={{ fontSize: 22, color: T.orange }}>→</span>
          <div className={sans} style={{ flex: 1, textAlign: "center", borderRadius: 10, padding: "12px 6px", background: T.ink, color: T.white, fontSize: 14, fontWeight: 700, lineHeight: 1.25 }}>Pilot: centralised</div>
          <span className="font-serif" style={{ fontSize: 22, color: T.orange }}>→</span>
          <div className={sans} style={{ flex: 1, textAlign: "center", border: `1.5px solid ${T.orange}`, borderRadius: 10, padding: "12px 6px", fontSize: 14, fontWeight: 700, color: T.deep, lineHeight: 1.25 }}>Later: federated</div>
        </div>
        <div className={sans} style={{ fontSize: 13.5, lineHeight: 1.35, marginTop: 12, paddingTop: 10, borderTop: `1px solid ${T.line}` }}>
          <b style={{ color: T.deep }}>Maturity yardstick: DCAM.</b> Federate only once ownership, documentation, stewardship and data quality are shown to hold (for example, two quarters within threshold), assessed periodically against DCAM without presuming a score.
        </div>
      </Card>

      {/* who decides what */}
      <Label style={{ position: "absolute", left: rx, top: TOP }}>Who decides what</Label>
      <div style={{ ...abs(rx + 6, y0 + 20, 2, 5 * rh + 4 * rg - 40), background: T.orange, opacity: 0.5 }} />
      {DECIDES.map((d, i) => {
        const y = y0 + i * (rh + rg);
        const dark = d.tone === "dark" || d.tone === "orange";
        return (
          <div key={d.name}>
            <span style={{ ...abs(rx, y + rh / 2 - 6, 12, 12), borderRadius: "50%", background: d.tone === "orange" ? T.ink : T.orange, border: `3px solid ${T.white}`, boxSizing: "content-box", marginLeft: 0, marginTop: -3 }} />
            <div style={{ ...abs(rx + 30, y, bw, rh), background: bg[d.tone], color: dark ? T.white : T.ink, borderRadius: 10, border: d.tone === "white" ? `1px solid ${T.line}` : "none", padding: "0 18px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div className={sans} style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.15 }}>{d.name}</div>
              <div className={sans} style={{ fontSize: 13.5, lineHeight: 1.25, marginTop: 2, color: d.tone === "peach" ? T.deep : dark ? "rgba(255,255,255,0.88)" : T.muted }}>{d.sub}</div>
            </div>
            <span style={{ ...abs(rx + 30 + bw + 14, y + rh / 2 - 2, 14, 4), background: T.orange, borderRadius: 2 }} />
            <div className={sans} style={{ ...abs(rx + 30 + bw + 38, y, X0 + CW - (rx + 30 + bw + 38), rh), display: "flex", alignItems: "center", fontSize: 15, lineHeight: 1.3 }}>{d.does}</div>
          </div>
        );
      })}
      {foot(TOP + 2 * 232 - 14 + 14, "Proposed. Reporting-line effects are tendencies, not certainties.")}
    </Frame>
  );
}

/* ------------------------------------------------------------------ 19 · data owners and how we choose them */

const OWNER_CARDS: [string, string][] = [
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

export function GovOwners(p: NewProps) {
  const gap = 14;
  const ow = (CW - 3 * gap) / 4;
  const pw = (CW - 5 * gap) / 6;
  const t0 = TOP + 24; // two-line title
  const py = t0 + 166;
  return (
    <Frame p={p}>
      <Label style={{ position: "absolute", left: X0, top: t0 }}>Proposed owners, matched to the CDE register</Label>
      {OWNER_CARDS.map(([h, t], i) => {
        const dark = i === 3;
        return (
          <div key={h} style={{ ...abs(X0 + i * (ow + gap), t0 + 36, ow, 84), background: dark ? T.ink : T.peach, color: dark ? T.white : T.ink, borderRadius: 12, borderLeft: `5px solid ${T.orange}`, padding: "0 18px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div className="font-serif" style={{ fontSize: 20, lineHeight: 1.1 }}>{h}</div>
            <div className={sans} style={{ fontSize: 14.5, lineHeight: 1.3, marginTop: 5, color: dark ? "rgba(255,255,255,0.9)" : T.deep }}>{t}</div>
          </div>
        );
      })}
      <Label style={{ position: "absolute", left: X0, top: py }}>Six principles for choosing a data owner</Label>
      <div style={{ ...abs(X0 + pw / 2, py + 62, CW - pw, 2), background: T.orange, opacity: 0.45 }} />
      {PRINCIPLES.map(([h, t], i) => (
        <div key={h}>
          <span className="font-serif" style={{ ...abs(X0 + i * (pw + gap) + pw / 2 - 22, py + 40, 44, 44), borderRadius: "50%", background: T.orange, color: T.white, border: `4px solid ${T.white}`, boxSizing: "content-box", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22, boxShadow: "0 0 0 1px rgba(255,97,0,0.2)" }}>{i + 1}</span>
          <Card tone="white" style={{ ...abs(X0 + i * (pw + gap), py + 112, pw, 136), padding: "14px 14px" }}>
            <div className="font-serif" style={{ fontSize: 18, lineHeight: 1.12 }}>{h}</div>
            <div className={sans} style={{ fontSize: 14, lineHeight: 1.35, marginTop: 8, color: T.deep }}>{t}</div>
          </Card>
        </div>
      ))}
      {foot(py + 112 + 136 + 16, "Proposals, not current appointments. Owners set requirements and acceptable quality; stewards apply standards and run checks.")}
    </Frame>
  );
}

/* ------------------------------------------------------------------ 20 · nine roles and three lines of defence */

const ROLES: [string, string, "dark" | "orange" | "peach" | "sand" | "white" | "dashed"][] = [
  ["Leads", "Head of Data / CDO function", "dark"],
  ["Coordinates", "Data Management Office", "dark"],
  ["Accountable", "Business data owners", "orange"],
  ["Responsible", "Business data stewards", "peach"],
  ["Systems", "System owners", "sand"],
  ["Implement", "Technical data stewards", "sand"],
  ["Supply", "Data providers", "white"],
  ["Use", "Data consumers", "white"],
  ["Both", "Consumer and provider", "dashed"],
];
const LINES: { n: string; head: string; who: string; does: string; tone: "peach" | "sand" | "dark" }[] = [
  { n: "1st", head: "Direct responsibility", who: "Data owners, NBA product owner, stewards, Operations, data engineering, Technology", does: "Operate controls, monitor data quality, resolve defects", tone: "peach" },
  { n: "2nd", head: "Oversight and challenge", who: "DMO in its oversight capacity, independent Risk, Compliance, DPO", does: "Set standards, review adherence, oversee remediation", tone: "sand" },
  { n: "3rd", head: "Independent assurance", who: "Internal Audit, reporting to the Audit Committee", does: "Assess governance and control effectiveness", tone: "dark" },
];

export function GovRoles(p: NewProps) {
  const lw = 690;
  const gap = 10;
  const cw = (lw - 2 * gap) / 3;
  const rh = 94;
  const rx = X0 + lw + 40;
  const rw = X0 + CW - rx;
  const lh = 134;
  const t0 = TOP + 16; // two-line title
  return (
    <Frame p={p}>
      <Label style={{ position: "absolute", left: X0, top: t0 }}>Proposed data stakeholder roles</Label>
      {ROLES.map(([k, v, tone], i) => {
        const bgc = { dark: T.ink, orange: T.orange, peach: T.peach, sand: T.sand, white: T.white, dashed: T.cream }[tone];
        const dark = tone === "dark" || tone === "orange";
        return (
          <div key={k} style={{ ...abs(X0 + (i % 3) * (cw + gap), t0 + 24 + Math.floor(i / 3) * (rh + gap), cw, rh), background: bgc, color: dark ? T.white : T.ink, borderRadius: 12, border: tone === "white" ? `1px solid ${T.line}` : tone === "dashed" ? `1.5px dashed ${T.muted}` : "none", padding: "0 16px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: tone === "orange" ? T.ink : tone === "dark" ? T.orange : T.deep }}>{k}</div>
            <div className="font-serif" style={{ fontSize: 19, lineHeight: 1.12, marginTop: 4 }}>{v}</div>
          </div>
        );
      })}
      <div className={sans} style={{ ...abs(X0, t0 + 24 + 3 * (rh + gap) + 6, lw, 70), background: T.cream, borderLeft: `5px solid ${T.orange}`, borderRadius: 10, padding: "0 18px", boxSizing: "border-box", display: "flex", alignItems: "center", fontSize: 14.5, lineHeight: 1.35 }}>
        External providers (MyInfo, card schemes, Credit Bureau Singapore, Shopee if approved) are not accountable roles. MariBank owners stay accountable through agreements and validation.
      </div>

      <Label style={{ position: "absolute", left: rx, top: t0 }}>Three lines of defence</Label>
      {LINES.map((l, i) => {
        const dark = l.tone === "dark";
        return (
          <div key={l.n} style={{ ...abs(rx, t0 + 24 + i * (lh + 10), rw, lh), background: dark ? T.ink : l.tone === "peach" ? T.peach : T.sand, color: dark ? T.white : T.ink, borderRadius: 12, padding: "12px 18px", boxSizing: "border-box", display: "flex", gap: 16 }}>
            <span className="font-serif" style={{ fontSize: 34, lineHeight: 1, color: T.orange, width: 56, flexShrink: 0 }}>{l.n}</span>
            <div>
              <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: dark ? T.orange : T.deep }}>{l.head}</div>
              <div className={sans} style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.25, marginTop: 4 }}>{l.who}</div>
              <div className={sans} style={{ fontSize: 14, lineHeight: 1.3, marginTop: 5, opacity: 0.9 }}>{l.does}</div>
            </div>
          </div>
        );
      })}
    </Frame>
  );
}

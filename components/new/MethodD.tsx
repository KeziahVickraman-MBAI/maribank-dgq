"use client";

/**
 * Slides 17-20: governance operating model, accountability (three lines of defence), policies and culture, conclusion.
 * Content follows report Section 09 (governance, ownership, policies, culture) and Section 10 (evaluation). Historical
 * observations are a team member's prior professional experience, not verified current MariBank operations; owners,
 * committees and policies are proposals.
 */
import type { ReactNode } from "react";
import { ArrowDown, ArrowRight, Layers, ShieldCheck, Sparkles, Target } from "lucide-react";
import { useDeckNav } from "@/components/deck/Journey";
import { Card, Frame, InsightBar, Label, T, X0, CW, abs, type NewProps } from "./ui";
import { TOP } from "./ReportUI";

const sans = "font-sans";
const serif = "font-serif";
const RIGHT = X0 + CW;

/** Arrow glyph centred in a box. */
function Arrow({ x, y, w, h, down = false }: { x: number; y: number; w: number; h: number; down?: boolean }) {
  return (
    <span style={{ ...abs(x, y, w, h), display: "flex", alignItems: "center", justifyContent: "center" }}>
      {down ? <ArrowDown size={20} strokeWidth={2.5} color={T.orange} /> : <ArrowRight size={22} strokeWidth={2.5} color={T.orange} />}
    </span>
  );
}

/* ------------------------------------------------------------------ 17 · governance operating model */

const FROM_TO: { from: string; fromSub: string; to: string; toSub: string }[] = [
  { from: "Reactive data support", fromSub: "Business teams relied on the data team for extraction requests and fixes", to: "Lean DMO under the Head of Data", toSub: "One issue register, proactive monitoring and governed self-service" },
  { from: "Limited business-facing analytics", fromSub: "Few analytical resources sat close to business decisions", to: "Business data stewards in each function", toSub: "Business-facing data expertise developed over time" },
  { from: "Competing priorities and backlogs", fromSub: "Little capacity for proactive work on recurring defects", to: "CEO-reporting Head of Data and a cross-functional DGC", toSub: "Coordinate priorities and resolve ownership disputes" },
  { from: "Quality seen as the data team’s job", fromSub: "Business functions prioritised commercial outcomes", to: "Accountable business data owners", toSub: "Set requirements and acceptable quality from the outset" },
];

const LINES_TO: [string, string][] = [
  ["CRO", "Data tends to be cast as a control"],
  ["CTO", "Quality framed as a technology issue"],
  ["CFO", "Focus narrows to financial reporting"],
];

export function GovModel(p: NewProps) {
  const fw = 320; // historical column
  const aw = 36;
  const tw = 450; // proposed column
  const tx = X0 + fw + aw;
  const rx = tx + tw + 24; // reporting-line panel
  const rw = RIGHT - rx;
  const y0 = TOP + 24;
  const rh = 56;
  const rg = 8;
  const rowsEnd = y0 + 4 * rh + 3 * rg;
  const sy = rowsEnd + 50; // evolution strip
  const sh = 84;
  // strip widths
  const w1 = 196;
  const w2 = 300;
  const w3 = 340;
  const sa = 28;
  const w4 = CW - w1 - w2 - w3 - 3 * sa;
  const x2 = X0 + w1 + sa;
  const x3 = x2 + w2 + sa;
  const x4 = x3 + w3 + sa;
  return (
    <Frame p={p}>
      {/* column heads */}
      <Label color={T.muted} style={{ position: "absolute", left: X0, top: TOP }}>Historical observations*</Label>
      <Label style={{ position: "absolute", left: tx, top: TOP }}>Proposed operating model</Label>
      <Label style={{ position: "absolute", left: rx, top: TOP }}>Why the Head of Data reports to the CEO</Label>

      {FROM_TO.map((r, i) => {
        const y = y0 + i * (rh + rg);
        return (
          <div key={r.from}>
            <div className={sans} style={{ ...abs(X0, y, fw, rh), background: T.cream, border: `1.5px dashed ${T.muted}`, borderRadius: 10, boxSizing: "border-box", padding: "0 14px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ fontSize: 14.5, fontWeight: 700, color: T.ink, lineHeight: 1.2 }}>{r.from}</div>
              <div style={{ fontSize: 12.5, lineHeight: 1.25, color: T.muted, marginTop: 2 }}>{r.fromSub}</div>
            </div>
            <Arrow x={X0 + fw} y={y} w={aw} h={rh} />
            <div className={sans} style={{ ...abs(tx, y, tw, rh), background: i === 3 ? T.peach : T.white, border: `1px solid ${i === 3 ? "#FFD2B8" : T.line}`, borderLeft: `5px solid ${T.orange}`, borderRadius: 10, boxSizing: "border-box", padding: "0 16px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div className={serif} style={{ fontSize: 17, lineHeight: 1.15 }}>{r.to}</div>
              <div style={{ fontSize: 13, lineHeight: 1.25, color: T.deep, marginTop: 2 }}>{r.toSub}</div>
            </div>
          </div>
        );
      })}
      <div className={sans} style={{ ...abs(X0, rowsEnd + 6, tx + tw - X0), fontSize: 12, fontStyle: "italic", color: T.muted, lineHeight: 1.3 }}>
        *From a team member’s prior professional experience at MariBank; not verified current operating conditions.
      </div>

      {/* reporting line, very concise */}
      <Card tone="peach" style={{ ...abs(rx, y0, rw, rowsEnd - y0), padding: "14px 16px", display: "flex", flexDirection: "column" }}>
        <div style={{ background: T.white, border: `1.5px solid ${T.orange}`, borderRadius: 10, padding: "10px 14px", display: "flex", alignItems: "center", gap: 12 }}>
          <span className={serif} style={{ fontSize: 26, color: T.deep, lineHeight: 1 }}>CEO</span>
          <span className={sans} style={{ fontSize: 13.5, lineHeight: 1.3 }}>Suits a role that coordinates across functions, with risk oversight</span>
        </div>
        <div style={{ marginTop: 10 }}>
          {LINES_TO.map(([r, t]) => (
            <div key={r} className={sans} style={{ display: "flex", gap: 12, padding: "5px 4px", fontSize: 13.5, lineHeight: 1.3, borderBottom: `1px solid rgba(199,68,0,0.15)` }}>
              <span style={{ width: 34, fontWeight: 700, color: T.muted, flexShrink: 0 }}>{r}</span>
              <span>{t}</span>
            </div>
          ))}
        </div>
        <div className={sans} style={{ marginTop: "auto", fontSize: 12, fontStyle: "italic", color: T.muted, lineHeight: 1.3 }}>Tendencies, not certainties. The CTO keeps technology platforms.</div>
      </Card>

      {/* evolution path with the DCAM readiness gate */}
      <Label style={{ position: "absolute", left: X0, top: sy - 22 }}>Evolution path: centralised first, federated when ready</Label>
      <div className={sans} style={{ ...abs(X0, sy, w1, sh), border: `1.5px dashed ${T.muted}`, background: T.cream, borderRadius: 10, boxSizing: "border-box", padding: "0 14px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.muted }}>Historical</div>
        <div style={{ fontSize: 15, fontWeight: 700, color: T.muted, marginTop: 3, lineHeight: 1.2 }}>Reactive data support</div>
      </div>
      <Arrow x={X0 + w1} y={sy} w={sa} h={sh} />
      <div className={sans} style={{ ...abs(x2, sy, w2, sh), background: T.ink, color: T.white, borderRadius: 10, boxSizing: "border-box", padding: "0 16px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.orange }}>Initial phase · NBA pilot CDEs first</div>
        <div className={serif} style={{ fontSize: 18, lineHeight: 1.15, marginTop: 3 }}>Centralised coordination</div>
        <div style={{ fontSize: 12.5, lineHeight: 1.25, marginTop: 3, color: "rgba(255,255,255,0.88)" }}>Common policies, definitions and standards</div>
      </div>
      <Arrow x={x2 + w2} y={sy} w={sa} h={sh} />
      <div className={sans} style={{ ...abs(x3, sy, w3, sh), background: T.white, border: `1.5px solid ${T.orange}`, borderRadius: 10, boxSizing: "border-box", padding: "0 14px", display: "flex", alignItems: "center", gap: 12 }}>
        <ShieldCheck size={28} color={T.orange} strokeWidth={2} style={{ flexShrink: 0 }} />
        <div>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.deep }}>Readiness gate · DCAM</div>
          <div style={{ fontSize: 12.5, lineHeight: 1.3, marginTop: 3 }}>Clear ownership, current documentation, capable stewards, sustained DQ, tested controls, resources and decision rights</div>
        </div>
      </div>
      <Arrow x={x3 + w3} y={sy} w={sa} h={sh} />
      <div className={sans} style={{ ...abs(x4, sy, w4, sh), background: T.orange, color: T.white, borderRadius: 10, boxSizing: "border-box", padding: "0 14px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#FFE3D2" }}>Preferred direction</div>
        <div className={serif} style={{ fontSize: 18, lineHeight: 1.15, marginTop: 3 }}>Federated management</div>
        <div style={{ fontSize: 12.5, lineHeight: 1.25, marginTop: 3 }}>Not a required end state</div>
      </div>

      <InsightBar label="Key insight" style={abs(X0, sy + sh + 14, CW, 42)}>
        Centralised coordination does not mean centralised data ownership: business owners are accountable from day one.
      </InsightBar>
    </Frame>
  );
}

/* ------------------------------------------------------------------ 18 · accountability: three lines of defence */

const LOD: { n: string; verb: string; who: string; does: string; consent: ReactNode; tone: "peach" | "sand" | "dark" }[] = [
  {
    n: "1st",
    verb: "Own and operate",
    who: "Business data owners, NBA product owner, stewards, Operations, data engineering, Technology",
    does: "Operate controls, monitor data quality, resolve defects",
    consent: (
      <>
        <b>Head of Marketing</b> is accountable for consent data. <b>Operations and Technology</b> run the consent record, suppression and send-time checks.
      </>
    ),
    tone: "peach",
  },
  {
    n: "2nd",
    verb: "Challenge",
    who: "DMO in its oversight capacity, independent Risk, Compliance, DPO",
    does: "Set standards, review adherence, oversee remediation",
    consent: (
      <>
        <b>The DMO, Risk, Compliance and the DPO</b> review and challenge the consent controls.
      </>
    ),
    tone: "sand",
  },
  {
    n: "3rd",
    verb: "Independently assure",
    who: "Internal Audit, reporting to the Audit Committee",
    does: "Assess governance and control effectiveness",
    consent: (
      <>
        <b>Internal Audit</b> gives independent assurance that the consent controls work, reporting to the Audit Committee.
      </>
    ),
    tone: "dark",
  },
];

const PRINCIPLES: [string, string][] = [
  ["Identify the data", "24 CDEs, e.g. Customer ID"],
  ["Proximity to capture", "Date of birth → Operations (KYC)"],
  ["Authority to change", "Card fields → Head of Cards"],
  ["Material transformation", "Derived flag → NBA product owner"],
  ["Resolve ambiguity", "FX rates → Head of Finance"],
  ["Document and hand over", "DMO records owners, overrides"],
];

const ROLES: [string, string][] = [
  ["Lead", "Head of Data; DMO coordinates"],
  ["Accountable", "Business data owners"],
  ["Responsible", "Business data stewards"],
  ["Technology", "System owners, technical stewards"],
  ["Supply and use", "Data providers, consumers, or both"],
];

const FINANCE: string[] = ["Owns the FX rate table (RD02); sits on the DGC", "Data valuation and financial impact assessment", "Reconciliation; signs off campaign measurement and ROI", "Independent validation where appropriate"];

export function Accountability(p: NewProps) {
  const { goId, numOf } = useDeckNav();
  const g = 18;
  const cw = (CW - 2 * g) / 3;
  const y0 = TOP + 22;
  const hh = 54; // column head
  const ch = 224; // column height
  const by = y0 + ch + 28; // supporting row
  const bh = 162;
  const pw = 456;
  const rw = 356;
  const fwid = CW - pw - rw - 2 * 14;
  const rxx = X0 + pw + 14;
  const fx = rxx + rw + 14;
  const cdeN = numOf("new-cde");
  return (
    <Frame p={p}>
      <Label style={{ position: "absolute", left: X0, top: TOP }}>Three lines of defence, applied to the consent case (C07–C10)</Label>
      {LOD.map((l, i) => {
        const x = X0 + i * (cw + g);
        const dark = l.tone === "dark";
        const head = { peach: T.peach, sand: T.sand, dark: T.ink }[l.tone];
        return (
          <div key={l.n}>
            <div style={{ ...abs(x, y0, cw, ch), borderRadius: 12, border: `1px solid ${T.line}`, background: T.white, overflow: "hidden", boxSizing: "border-box" }}>
              <div style={{ height: hh, background: head, color: dark ? T.white : T.ink, display: "flex", alignItems: "center", gap: 12, padding: "0 16px" }}>
                <span className={serif} style={{ fontSize: 30, lineHeight: 1, color: T.orange }}>{l.n}</span>
                <span className={sans} style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: dark ? T.white : T.deep }}>{l.verb}</span>
              </div>
              <div className={sans} style={{ padding: "10px 16px 0" }}>
                <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.28 }}>{l.who}</div>
                <div style={{ fontSize: 13, lineHeight: 1.3, color: T.muted, marginTop: 4 }}>{l.does}</div>
              </div>
              <div className={sans} style={{ position: "absolute", left: 10, right: 10, bottom: 10, height: 82, background: T.cream, borderLeft: `4px solid ${T.orange}`, borderRadius: 8, padding: "7px 12px", boxSizing: "border-box" }}>
                <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.deep }}>Consent example</div>
                <div style={{ fontSize: 13, lineHeight: 1.3, marginTop: 3 }}>{l.consent}</div>
              </div>
            </div>
            {i < 2 ? <Arrow x={x + cw} y={y0} w={g} h={hh} /> : null}
          </div>
        );
      })}
      <div className={sans} style={{ ...abs(X0, y0 + ch + 6, CW), fontSize: 12, fontStyle: "italic", color: T.muted, textAlign: "right" }}>The DMO keeps its day-to-day work separate from its oversight role.</div>

      {/* supporting: six principles */}
      <Card tone="white" style={{ ...abs(X0, by, pw, bh), padding: "10px 14px" }}>
        <Label>Six principles for assigning owners</Label>
        <div style={{ display: "grid", gridTemplateColumns: "0.9fr 1.1fr", columnGap: 10, rowGap: 6, marginTop: 8 }}>
          {PRINCIPLES.map(([h, t], i) => (
            <div key={h} className={sans} style={{ display: "flex", gap: 8 }}>
              <span className={serif} style={{ fontSize: 17, lineHeight: 1.1, color: T.orange, width: 12, flexShrink: 0 }}>{i + 1}</span>
              <div>
                <div style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.2 }}>{h}</div>
                <div style={{ fontSize: 12, lineHeight: 1.25, color: T.deep }}>{t}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* supporting: nine roles */}
      <Card tone="white" style={{ ...abs(rxx, by, rw, bh), padding: "10px 14px" }}>
        <Label>Nine stakeholder roles</Label>
        <div style={{ marginTop: 6 }}>
          {ROLES.map(([k, v]) => (
            <div key={k} className={sans} style={{ display: "flex", gap: 10, padding: "3px 0", fontSize: 12.5, lineHeight: 1.25, borderBottom: `1px solid ${T.line}` }}>
              <span style={{ width: 92, flexShrink: 0, fontWeight: 700, color: k === "Accountable" ? T.orange : T.deep }}>{k}</span>
              <span>{v}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* supporting: Finance */}
      <div className={sans} style={{ ...abs(fx, by, fwid, bh), background: T.ink, color: T.white, borderRadius: 10, padding: "10px 14px", boxSizing: "border-box" }}>
        <Label color={T.orange}>Finance’s role</Label>
        <div style={{ marginTop: 6, display: "flex", flexDirection: "column", gap: 3 }}>
          {FINANCE.map((f) => (
            <div key={f} style={{ display: "flex", gap: 7, fontSize: 12.5, lineHeight: 1.25 }}>
              <span style={{ color: T.orange, fontWeight: 700 }}>•</span>
              <span>{f}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 6, fontSize: 12, fontStyle: "italic", color: "rgba(255,255,255,0.8)", lineHeight: 1.25 }}>Distinct from Internal Audit’s third-line assurance</div>
      </div>

      {/* ownership matches the CDE register */}
      <div className={sans} style={{ ...abs(X0, by + bh + 10, CW, 30), background: T.peach, borderRadius: 8, padding: "0 14px", boxSizing: "border-box", display: "flex", alignItems: "center", gap: 12, fontSize: 13, lineHeight: 1.25 }}>
        <span style={{ flex: 1 }}>
          <b style={{ color: T.deep }}>Proposed owners match the CDE register:</b> Consumer Banking owns Customer ID (C01); Operations/KYC owns the NRIC/FIN token and date of birth (C02–C03).
        </span>
        {cdeN ? (
          <button type="button" onClick={() => goId("new-cde")} className={sans} style={{ all: "unset", cursor: "pointer", fontSize: 12, fontWeight: 700, lineHeight: "20px", padding: "0 10px", borderRadius: 999, background: T.orange, color: T.white, whiteSpace: "nowrap" }}>
            CDE register · slide {cdeN} →
          </button>
        ) : null}
      </div>
    </Frame>
  );
}

/* ------------------------------------------------------------------ 19 · policies and culture */

const POLICIES: { name: string; owner: string; status: "New" | "Amend" }[] = [
  { name: "Data Management", owner: "Head of Data; DMO", status: "New" },
  { name: "Data Quality", owner: "DMO; data owners", status: "New" },
  { name: "Data Sharing", owner: "DPO; Legal", status: "New" },
  { name: "Personal Data Protection", owner: "DPO; Head of Marketing", status: "Amend" },
  { name: "Marketing Communications", owner: "Head of Marketing", status: "Amend" },
  { name: "Credit Eligibility and Underwriting", owner: "Designated Credit Risk authority", status: "Amend" },
  { name: "Model Risk and AI Governance", owner: "CRO; NBA product owner", status: "Amend" },
  { name: "Access and Retention", owner: "CTO; data owners", status: "Amend" },
];

const CULTURE: { name: string; owner: string; blocks: string[] }[] = [
  { name: "Tone at the top", owner: "CEO; Head of Data", blocks: ["KPIs and rewards", "Corporate values", "Senior communications"] },
  { name: "Embedding into operations", owner: "Business heads; stewards", blocks: ["Decision-making", "Data-enabled processes", "Capability building"] },
  { name: "Enabling employees", owner: "DMO; CTO", blocks: ["Frameworks", "Policies", "Procedures", "Better tools"] },
  { name: "Long-term sustainability", owner: "Head of Data, with HR", blocks: ["Success stories", "Worker empowerment"] },
];

const IN_PRACTICE: [string, string][] = [
  ["KPIs and rewards", "Recognise sustainable remediation and transparent defect reporting, not merely high pass rates"],
  ["Decision-making", "Check data readiness in product and campaign decisions"],
  ["Capability building", "Train business data stewards, with role-specific data literacy"],
  ["Better tools", "Governed self-service and automated data quality monitoring"],
  ["Worker empowerment", "Employees identify and report defects, and see them fixed"],
];
const PICKED = new Set(IN_PRACTICE.map(([b]) => b));

export function PolicyCulture2(p: NewProps) {
  const lw = 460;
  const rx = X0 + lw + 36;
  const rw = RIGHT - rx;
  const y0 = TOP + 24;
  const gh = 58; // gap-assessment note
  const ph = 33; // policy row
  const g = 10;
  const gw = (rw - 3 * g) / 4;
  const ghh = 150; // culture group height
  const iy = y0 + ghh + 36; // in practice
  const ih = 34;
  const end = y0 + gh + 8 + 8 * ph;
  return (
    <Frame p={p}>
      {/* policies */}
      <div className={sans} style={{ ...abs(X0, TOP, lw, 18), display: "flex", alignItems: "baseline", gap: 10 }}>
        <Label>Policies</Label>
        <span style={{ fontSize: 13, color: T.muted }}>make the controls mandatory</span>
      </div>
      <div className={sans} style={{ ...abs(X0, y0, lw, gh), background: T.peach, borderRadius: 10, borderLeft: `5px solid ${T.orange}`, padding: "0 14px", boxSizing: "border-box", display: "flex", alignItems: "center", fontSize: 13, lineHeight: 1.3 }}>
        <span>
          <b style={{ color: T.deep }}>Gap-assess existing policies first.</b> Assuming a licensed bank already has the policies it needs, the report indicates three new policies and five amendments.
        </span>
      </div>
      {POLICIES.map((pol, i) => {
        const y = y0 + gh + 8 + i * ph;
        const isNew = pol.status === "New";
        return (
          <div key={pol.name} className={sans} style={{ ...abs(X0, y, lw, ph), display: "flex", alignItems: "center", gap: 10, borderBottom: `1px solid ${T.line}`, boxSizing: "border-box", padding: "0 4px" }}>
            <span style={{ width: 52, flexShrink: 0, textAlign: "center", fontSize: 12, fontWeight: 700, lineHeight: "18px", borderRadius: 999, background: isNew ? T.orange : T.white, color: isNew ? T.white : T.deep, border: `1px solid ${isNew ? T.orange : "#FFD2B8"}` }}>{pol.status}</span>
            <span className={serif} style={{ fontSize: 15, lineHeight: 1.1, flex: 1 }}>{pol.name}</span>
            <span style={{ fontSize: 12, fontWeight: 700, color: T.deep, textAlign: "right" }}>{pol.owner}</span>
          </div>
        );
      })}
      <div className={sans} style={{ ...abs(X0, end + 6, lw), fontSize: 12, fontStyle: "italic", color: T.muted }}>Indicative: MariBank’s policy inventory is unverified. Owners are proposals.</div>

      {/* culture */}
      <div className={sans} style={{ ...abs(rx, TOP, rw, 18), display: "flex", alignItems: "baseline", gap: 10 }}>
        <Label>Culture: twelve building blocks</Label>
        <span style={{ fontSize: 13, color: T.muted }}>make the controls last</span>
      </div>
      {CULTURE.map((c, i) => (
        <div key={c.name} className={sans} style={{ ...abs(rx + i * (gw + g), y0, gw, ghh), borderRadius: 10, background: T.cream, boxSizing: "border-box", padding: "9px 10px", display: "flex", flexDirection: "column" }}>
          <div className={serif} style={{ fontSize: 15.5, lineHeight: 1.12 }}>{c.name}</div>
          <div style={{ marginTop: 2, fontSize: 12, fontWeight: 700, color: T.deep }}>{c.owner}</div>
          <div style={{ marginTop: "auto", display: "flex", flexWrap: "wrap", gap: 4 }}>
            {c.blocks.map((b) => {
              const on = PICKED.has(b);
              return (
                <span key={b} style={{ fontSize: 12, fontWeight: 600, lineHeight: "19px", padding: "0 7px", borderRadius: 6, background: on ? T.orange : T.white, color: on ? T.white : T.ink, border: `1px solid ${on ? T.orange : T.line}`, whiteSpace: "nowrap" }}>
                  {b}
                </span>
              );
            })}
          </div>
        </div>
      ))}
      <Label style={{ position: "absolute", left: rx, top: iy - 22 }}>In practice at MariBank: selected examples</Label>
      {IN_PRACTICE.map(([b, t], i) => (
        <div key={b} className={sans} style={{ ...abs(rx, iy + i * (ih + 5), rw, ih), display: "flex", alignItems: "center", gap: 14, background: T.white, border: `1px solid ${T.line}`, borderRadius: 8, padding: "0 12px", boxSizing: "border-box" }}>
          <span style={{ width: 150, flexShrink: 0, fontSize: 13, fontWeight: 700, color: T.deep }}>{b}</span>
          <span style={{ fontSize: 13.5, lineHeight: 1.25 }}>{t}</span>
        </div>
      ))}

      <InsightBar label="Key insight" style={abs(X0, iy + 5 * (ih + 5) + 14, CW, 42)}>
        Policies say what must happen; culture is why people do it when no one is checking.
      </InsightBar>
    </Frame>
  );
}

/* ------------------------------------------------------------------ 20 · conclusion */

/* ------------------------------------------------------------------ slide 20: the target-state data-driven platform */

/**
 * Adapted, simplified version of the ACCT673 "A data driven platform" framework (Capture–Curate–Consume over data
 * management, metadata, governance and security services), applied to MariBank. Orange = a capability our seven steps
 * propose to strengthen or introduce; grey = an underlying capability that is not the project's focus.
 */
type Cap = { t: string; on?: boolean };

const STAGES: { name: string; w: number; caps: Cap[] }[] = [
  { name: "Capture", w: 0.25, caps: [{ t: "Data sources: core banking, cards, CIF with MyInfo, app events" }, { t: "Governed acquisition", on: true }, { t: "Gate 1: incoming quality validation", on: true }] },
  {
    name: "Curate",
    w: 0.45,
    caps: [{ t: "Cleanse, match, standardise" }, { t: "Customer 360", on: true }, { t: "Versioned business rules", on: true }, { t: "Reference mappings (MCC, FX, rates)", on: true }, { t: "Feature generation", on: true }],
  },
  { name: "Consume", w: 0.3, caps: [{ t: "AI Next Best Action" }, { t: "Gate 2: eligibility and consent before dispatch", on: true }, { t: "Consumer segment analytics" }, { t: "Personalised customer insights" }] },
];

const FOUNDATION: { name: string; w: number; caps: Cap[] }[] = [
  { name: "Data management", w: 0.34, caps: [{ t: "Critical data elements", on: true }, { t: "Data quality", on: true }, { t: "Lineage", on: true }, { t: "Master and reference data", on: true }] },
  { name: "Metadata management", w: 0.26, caps: [{ t: "Data catalogue", on: true }, { t: "Business glossary", on: true }, { t: "Data dictionary", on: true }] },
  { name: "Data governance", w: 0.4, caps: [{ t: "Ownership", on: true }, { t: "Stewardship", on: true }, { t: "Policies", on: true }, { t: "Data culture", on: true }, { t: "Three lines of defence", on: true }] },
];

const SERVICES: Cap[] = [{ t: "Consent", on: true }, { t: "Privacy" }, { t: "Authorised access" }, { t: "Lifecycle management", on: true }, { t: "Audit and monitoring", on: true }];

const USE_CASES: { icon: ReactNode; name: string; text: string }[] = [
  { icon: <Sparkles size={16} color={T.white} />, name: "Cross-selling", text: "The right next product, e.g. Daniel’s card invitation" },
  { icon: <Target size={16} color={T.white} />, name: "Consumer targeting", text: "The right customers, with less marketing wastage" },
  { icon: <Layers size={16} color={T.white} />, name: "Customer experience", text: "Personal spending insights and timely treats" },
];

function CapChip({ c, grow = false }: { c: Cap; grow?: boolean }) {
  return (
    <span
      className={sans}
      style={{
        flex: grow ? 1 : undefined,
        boxSizing: "border-box",
        borderRadius: 7,
        padding: "4px 8px",
        fontSize: 12,
        fontWeight: c.on ? 700 : 600,
        lineHeight: 1.22,
        background: c.on ? T.orange : "#F1ECE8",
        color: c.on ? T.white : T.muted,
        border: c.on ? "none" : `1px solid ${T.line}`,
      }}
    >
      {c.t}
    </span>
  );
}

function Band({ x, y, w, title, dark = true }: { x: number; y: number; w: number; title: string; dark?: boolean }) {
  return (
    <div className={sans} style={{ ...abs(x, y, w, 20), borderRadius: 5, background: dark ? T.ink : T.sand, color: dark ? T.white : T.ink, fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", display: "flex", alignItems: "center", justifyContent: "center" }}>
      {title}
    </div>
  );
}

export function TrustedValue(p: NewProps) {
  const pw = 870; // the platform
  const g = 8;
  const rx = X0 + pw + 26;
  const rw = RIGHT - rx;
  const y0 = TOP - 34; // the headline is one line
  const cy = y0 + 26; // chevrons
  const sy = cy + 32; // stage boxes
  const sh = 146;
  const fy = sy + sh + 10; // governance and management band
  const fh = 112;
  const vy = fy + 20 + 4 + fh + 8; // security and platform services
  let sx = X0;
  const stageX = STAGES.map((s) => {
    const w = s.w * (pw - 2 * g);
    const x = sx;
    sx += w + g;
    return { x, w };
  });
  let fx = X0;
  const foundX = FOUNDATION.map((f) => {
    const w = f.w * (pw - 2 * g);
    const x = fx;
    fx += w + g;
    return { x, w };
  });
  return (
    <Frame p={p}>
      {/* what this is, and the legend */}
      <div className={sans} style={{ ...abs(X0, y0, pw, 18), display: "flex", alignItems: "center", gap: 12, fontSize: 12, whiteSpace: "nowrap" }}>
        <span style={{ fontWeight: 700, color: T.white, background: T.ink, borderRadius: 999, padding: "1px 9px" }}>Proposed target state</span>
        <span style={{ color: T.muted }}>not an implemented or validated platform</span>
        <span style={{ marginLeft: "auto", display: "inline-flex", alignItems: "center", gap: 6 }}>
          <span style={{ width: 12, height: 12, borderRadius: 3, background: T.orange }} />
          <b>Strengthened or introduced by our seven steps</b>
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: T.muted }}>
          <span style={{ width: 12, height: 12, borderRadius: 3, background: "#F1ECE8", border: `1px solid ${T.line}` }} />
          Underlying capability
        </span>
      </div>

      {/* Capture, Curate, Consume */}
      {STAGES.map((s, i) => {
        const { x, w } = stageX[i];
        return (
          <div key={s.name}>
            <div className={sans} style={{ ...abs(x, cy, w, 26), background: T.ink, color: T.white, fontSize: 13, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase", display: "flex", alignItems: "center", justifyContent: "center", clipPath: i < 2 ? "polygon(0 0, calc(100% - 12px) 0, 100% 50%, calc(100% - 12px) 100%, 0 100%)" : undefined, borderRadius: i === 2 ? 5 : 0 }}>
              {s.name}
            </div>
            <div style={{ ...abs(x, sy, w, sh), borderRadius: 10, background: T.white, border: `1px solid ${T.line}`, boxSizing: "border-box", padding: 8, display: "flex", flexWrap: "wrap", alignContent: "flex-start", gap: 6 }}>
              {s.caps.map((c) => (
                <CapChip key={c.t} c={c} />
              ))}
            </div>
          </div>
        );
      })}

      {/* governance and management underneath every stage */}
      <Band x={X0} y={fy} w={pw} title="Data governance and management" />
      {FOUNDATION.map((f, i) => {
        const { x, w } = foundX[i];
        return (
          <div key={f.name} style={{ ...abs(x, fy + 24, w, fh), borderRadius: 10, background: "#FFF6F0", border: "1px solid #FFE0CF", boxSizing: "border-box", padding: "7px 8px" }}>
            <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: T.deep }}>{f.name}</div>
            <div style={{ marginTop: 6, display: "flex", flexWrap: "wrap", gap: 6 }}>
              {f.caps.map((c) => (
                <CapChip key={c.t} c={c} />
              ))}
            </div>
          </div>
        );
      })}

      {/* security and platform services */}
      <Band x={X0} y={vy} w={pw} title="Data security and platform services" dark={false} />
      <div style={{ ...abs(X0, vy + 24, pw, 28), display: "flex", gap: 6 }}>
        {SERVICES.map((c) => (
          <CapChip key={c.t} c={c} grow />
        ))}
      </div>
      <div className={sans} style={{ ...abs(X0, vy + 24 + 28 + 6, pw, 16), fontSize: 12, fontStyle: "italic", color: T.muted }}>
        Adapted and simplified from the ACCT673 course materials, “A data driven platform” (Capture, Curate, Consume).
      </div>

      {/* what the platform enables */}
      <div style={abs(rx, cy, rw, vy + 52 - cy)}>
        <Label>Enables three use cases</Label>
        <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 8 }}>
          {USE_CASES.map((u) => (
            <div key={u.name} className={sans} style={{ borderRadius: 10, background: T.white, border: `1px solid ${T.line}`, padding: "8px 10px", display: "flex", gap: 10, alignItems: "flex-start" }}>
              <span style={{ width: 28, height: 28, borderRadius: 999, background: T.orange, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{u.icon}</span>
              <div>
                <div className="font-serif" style={{ fontSize: 16, lineHeight: 1.1 }}>{u.name}</div>
                <div style={{ fontSize: 12, lineHeight: 1.3, marginTop: 2, color: T.muted }}>{u.text}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "center", margin: "6px 0" }}>
          <ArrowDown size={20} strokeWidth={2.5} color={T.orange} />
        </div>
        <div className={sans} style={{ borderRadius: 12, background: T.orange, color: T.white, padding: "10px 12px" }}>
          <div className="font-serif" style={{ fontSize: 19, lineHeight: 1.15 }}>Sustainable profitability</div>
          <div style={{ fontSize: 12, lineHeight: 1.3, marginTop: 4, color: "#FFF1E8" }}>Better decisions and customer value; an indicative S$213,000 a year, mainly from cross-selling</div>
        </div>
      </div>
      <span style={{ ...abs(X0 + pw + 2, sy + sh / 2 - 11, 22, 22), display: "flex", alignItems: "center", justifyContent: "center" }}>
        <ArrowRight size={20} strokeWidth={2.5} color={T.orange} />
      </span>

      {/* the qualification and the recommendation, kept to one line */}
      <InsightBar label="Recommendation" style={abs(X0, 576, CW, 44)}>
        Good data is necessary, not sufficient: run a controlled pilot, and scale only when quality, business and AI criteria are met.
      </InsightBar>
    </Frame>
  );
}

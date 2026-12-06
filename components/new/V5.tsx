"use client";

/**
 * Slides 17-20, visual redesign: governance operating model, ownership and three lines of defence, policies and
 * culture, and the conclusion (proposed target-state platform). Content follows report Sections 09 and 10. Historical
 * observations are a team member's prior professional experience, not verified current MariBank operations; owners,
 * committees, policies and the platform are proposals.
 */
import type { CSSProperties, ReactNode } from "react";
import { Activity, ArrowRight, BadgeCheck, CheckCircle2, Database, Flag, GraduationCap, Handshake, Landmark, Layers, Lightbulb, Megaphone, Sparkles, Target, TrendingUp, Trophy, Users, Workflow, X as Cross, type LucideIcon } from "lucide-react";
import { Frame, Label, T, X0, CW, abs, type NewProps } from "./ui";
import { TOP } from "./ReportUI";

const sans = "font-sans";
const serif = "font-serif";
const center: CSSProperties = { display: "flex", alignItems: "center", justifyContent: "center" };

/* One connector style for all four slides: straight 2 px lines on whole pixels, neutral for ordinary flow, orange for
   the one emphasised path, and a crisp triangular arrowhead whose tip sits exactly on the target edge. */
const L0 = Math.round(X0); // 58: content edges snapped to whole pixels
const R0 = Math.round(X0 + CW); // 1222

/* ================================================================== 17 · governance operating model (from → to) */

type Node = { id: string; y: number; h: number; title: string; sub?: string; tone: "plain" | "line" | "dark" | "peach"; w?: number; icon?: LucideIcon };

const NODES: Node[] = [
  { id: "board", y: 232, h: 34, title: "Board", tone: "plain", w: 200, icon: Landmark },
  { id: "dgc", y: 280, h: 56, title: "Data Governance Committee", sub: "Cross-functional · sets priorities, resolves disputes", tone: "line", icon: Users },
  { id: "hod", y: 350, h: 46, title: "Head of Data", tone: "dark" },
  { id: "dmo", y: 410, h: 68, title: "Lean Data Management Office", sub: "Proactive oversight · governance ·\ndata policies and standards design", tone: "line", icon: Activity },
  { id: "own", y: 492, h: 52, title: "Accountable business data owners", sub: "Set requirements and acceptable quality", tone: "peach", icon: BadgeCheck },
  { id: "stw", y: 558, h: 52, title: "Business data stewards in each function", sub: "Business-facing data expertise", tone: "peach", icon: Handshake },
];

/** Slide 17 connectors: a hairline that leaves its source from a small open dot and ends in a rounded chevron. */
function Flow({ x1, x2, y, color = "#C9BBAF" }: { x1: number; x2: number; y: number; color?: string }) {
  const len = x2 - x1;
  return (
    <svg aria-hidden width={len} height={14} viewBox={`0 0 ${len} 14`} style={{ ...abs(x1, y - 7, len, 14), display: "block", overflow: "visible" }}>
      <circle cx={4} cy={7} r={3} fill="#FFFFFF" stroke={color} strokeWidth={1.5} />
      <line x1={7} y1={7} x2={len - 3} y2={7} stroke={color} strokeWidth={1.5} strokeLinecap="round" />
      <path d={`M${len - 8} 2.5 L${len - 2} 7 L${len - 8} 11.5`} fill="none" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

const CARD_SHADOW = "0 1px 2px rgba(60,30,10,0.05), 0 6px 18px rgba(60,30,10,0.07)";

const FROM: { to: string; text: string }[] = [
  { to: "dgc", text: "Competing priorities and backlogs" },
  { to: "dmo", text: "Reactive data support and extraction requests" },
  { to: "own", text: "Data quality seen as the data team’s responsibility" },
  { to: "stw", text: "Limited business-facing analytical resources" },
];

const ALT: [string, string][] = [
  ["CRO", "Risk governance and regulatory compliance"],
  ["CTO", "Technology architecture and data infrastructure"],
  ["CFO", "Financial integrity and performance measurement"],
];

/** A small line sketch of MariBank's CEO, drawn in the deck's colours. */
function CeoSketch() {
  return (
    <svg width={50} height={50} viewBox="0 0 64 64" aria-hidden>
      <circle cx={32} cy={32} r={31} fill="#FFF3EA" />
      <path d="M14 33 C12 16 22 8 32 8 C43 8 52 16 50 33 L50 46 C46 48 44 42 44 36 L20 36 C20 42 18 48 14 46 Z" fill={T.ink} />
      <path d="M13 64 C14 53 22 48 32 48 C42 48 50 53 51 64 Z" fill={T.orange} />
      <path d="M27 48 L32 56 L37 48 Z" fill="#FFFFFF" />
      <rect x={28.5} y={42} width={7} height={7} rx={2} fill="#FFDCC4" />
      <ellipse cx={32} cy={31} rx={12.5} ry={14} fill="#FFE6D3" stroke={T.deep} strokeWidth={1.2} />
      <path d="M19.5 28 C22 18 33 15 44.5 25 C37 23 27 23 19.5 28 Z" fill={T.ink} />
      <path d="M25.5 32 q2 -2.2 4 0" fill="none" stroke={T.ink} strokeWidth={1.6} strokeLinecap="round" />
      <path d="M34.5 32 q2 -2.2 4 0" fill="none" stroke={T.ink} strokeWidth={1.6} strokeLinecap="round" />
      <circle cx={25} cy={36.5} r={2.2} fill="#FFB98F" opacity={0.75} />
      <circle cx={39} cy={36.5} r={2.2} fill="#FFB98F" opacity={0.75} />
      <path d="M28.5 38.5 q3.5 3 7 0" fill="none" stroke={T.deep} strokeWidth={1.6} strokeLinecap="round" />
    </svg>
  );
}

export function S17(p: NewProps) {
  const fw = 282; // historical column (58 to 340)
  const cx = 388; // org chart
  const cw = 428; // fits the longest title, "Business data stewards in each function"
  const rx = cx + cw + 44; // CEO rationale: 860, the same 44-48 px gutter as the left
  const rw = R0 - rx;
  const spine = cx + cw / 2; // the reporting chain
  const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));
  const hod = byId.hod;
  return (
    <Frame p={p}>
      {/* column headers, each centred over its column */}
      {[
        { x: L0, w: fw, tx: L0, tw: fw, t: "Historical observations", c: T.muted, rule: "#DDD2C9" },
        { x: cx, w: cw, tx: cx, tw: cw, t: "Proposed governance operating model", c: T.ink, rule: T.orange },
        { x: rx, w: rw, tx: rx, tw: rw, t: "Why the Head of Data reports to the CEO", c: T.ink, rule: T.orange },
      ].map((h) => (
        <div key={h.t}>
          {/* each header sits on a rule spanning exactly its column, so it reads as that column's title */}
          <div className={serif} style={{ ...abs(h.tx, TOP + 14, h.tw, 26), textAlign: "center", fontSize: 18.5, lineHeight: 1.2, whiteSpace: "nowrap", color: h.c }}>{h.t}</div>
          <div style={{ ...abs(h.x, TOP + 44, h.w, 2), background: h.rule, borderRadius: 1 }} />
        </div>
      ))}
      <div className={sans} style={{ ...abs(L0, TOP + 54, fw), display: "flex", alignItems: "center", justifyContent: "center", gap: 6, fontSize: 13.5, fontWeight: 600, color: T.red.text }}>
        <Cross size={14} strokeWidth={3} /> Legacy pain points
      </div>

      {/* historical observations, each aligned with the part of the model that answers it */}
      {FROM.map((f) => {
        const n = byId[f.to];
        return (
          <div key={f.text}>
            <div className={sans} style={{ ...abs(L0, n.y, fw, n.h), background: "#FAF7F4", border: "1px solid #EEE6DF", borderRadius: 12, boxSizing: "border-box", padding: "0 16px", display: "flex", alignItems: "center", gap: 12, fontSize: 15, fontWeight: 600, lineHeight: 1.25, color: T.muted }}>
              <span style={{ width: 22, height: 22, borderRadius: 999, background: T.red.bg, color: T.red.text, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Cross size={13} strokeWidth={3} />
              </span>
              {f.text}
            </div>
            <Flow x1={L0 + fw + 6} x2={cx - 6} y={n.y + n.h / 2} />
          </div>
        );
      })}

      {/* the operating model: a reporting chain */}
      <div style={{ ...abs(spine - 1, NODES[0].y + NODES[0].h, 2, NODES[NODES.length - 1].y - NODES[0].y - NODES[0].h), background: "#E8DDD3", borderRadius: 1 }} />
      {NODES.map((n) => {
        const w = n.w ?? cw;
        const x = cx + (cw - w) / 2;
        const dark = n.tone === "dark";
        const plain = n.tone === "plain";
        const peach = n.tone === "peach";
        const Icon = n.icon;
        const bg = { plain: T.white, line: T.white, dark: T.ink, peach: "#FFF3EB" }[n.tone];
        const border = dark ? "none" : plain ? `1.5px solid ${T.ink}` : `1px solid ${peach ? "#FFDCC7" : "#EEE3DA"}`;
        return (
          <div key={n.id} className={sans} style={{ ...abs(x, n.y, w, n.h), background: bg, border, borderRadius: plain ? 999 : 12, boxShadow: dark ? "0 6px 18px rgba(30,20,15,0.22)" : plain ? "none" : CARD_SHADOW, boxSizing: "border-box", padding: dark ? "0 16px 0 22px" : "0 16px 0 12px", display: "flex", alignItems: "center", justifyContent: plain ? "center" : "space-between", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: plain ? 8 : 12 }}>
              {Icon ? (
                plain ? (
                  <Icon size={16} strokeWidth={2} color={T.ink} />
                ) : (
                  <span style={{ width: 32, height: 32, borderRadius: 9, background: peach ? T.white : "#FFF0E6", color: T.orange, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon size={17} strokeWidth={2} />
                  </span>
                )
              ) : null}
              <div>
                <div className={serif} style={{ fontSize: plain ? 18 : 19, lineHeight: 1.15, color: dark ? T.white : T.ink }}>{n.title}</div>
                {n.sub ? <div style={{ fontSize: 14, lineHeight: 1.25, color: T.deep, marginTop: 3, whiteSpace: "pre-line" }}>{n.sub}</div> : null}
              </div>
            </div>
            {dark ? <span style={{ fontSize: 14, fontWeight: 700, color: T.white, background: T.orange, borderRadius: 999, padding: "3px 12px", whiteSpace: "nowrap" }}>Reports to the CEO</span> : null}
          </div>
        );
      })}
      {/* the one emphasised path: from the Head of Data to the reporting-line rationale */}
      <Flow x1={cx + cw + 4} x2={rx - 4} y={hod.y + hod.h / 2} color={T.orange} />

      {/* CEO rationale */}
      <div className={sans} style={{ ...abs(rx, 232, rw, 378), background: T.peach, borderRadius: 12, boxSizing: "border-box", padding: "14px 18px", display: "flex", flexDirection: "column" }}>
        <div style={{ background: T.white, border: `1.5px solid ${T.orange}`, borderRadius: 10, padding: "12px 14px", display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
            <CeoSketch />
            <span className={serif} style={{ marginTop: 4, fontSize: 26, color: T.deep, lineHeight: 1 }}>CEO</span>
          </div>
          <span style={{ fontSize: 15, lineHeight: 1.3 }}>
            Drives business innovation, which MariBank’s CEO is actively involved in, and coordinates across functions, with risk oversight
          </span>
        </div>
        <div style={{ marginTop: 18, fontSize: 15, color: T.muted }}>Alternative reporting alignments</div>
        <div style={{ marginTop: 8 }}>
          {ALT.map(([r, t]) => (
            <div key={r} style={{ display: "flex", alignItems: "center", gap: 16, padding: "11px 0", borderBottom: "1px solid rgba(199,68,0,0.18)" }}>
              <span className={serif} style={{ width: 56, flexShrink: 0, fontSize: 22, color: T.muted, lineHeight: 1 }}>{r}</span>
              <span style={{ fontSize: 14.5, lineHeight: 1.3 }}>{t}</span>
            </div>
          ))}
        </div>
      </div>

      {/* conditional federation */}
      <div className={sans} style={{ ...abs(L0, 627, R0 - L0, 36), background: T.cream, border: `1px solid ${T.line}`, borderRadius: 10, boxSizing: "border-box", padding: "0 18px", display: "flex", alignItems: "center", gap: 10, fontSize: 13.5, lineHeight: 1, whiteSpace: "nowrap" }}>
        <Label style={{ whiteSpace: "nowrap", lineHeight: 1, fontSize: 11.5 }}>Recommended approach</Label>
        <span style={{ width: 1, height: 16, background: T.line, flexShrink: 0, margin: "0 4px" }} />
        <span style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
          <span>
            Taking the proposed governance model, we recommend <b>centralised coordination first</b>
          </span>
          <ArrowRight size={16} strokeWidth={2.5} color={T.orange} style={{ flexShrink: 0, display: "block" }} />
          <span>
            <b>federate</b> only when DCAM-assessed readiness is shown
          </span>
        </span>
      </div>
    </Frame>
  );
}

/* ================================================================== 18 · ownership and the three lines of defence */

const LOD: { n: string; name: string; who: string; does: string; app: ReactNode }[] = [
  {
    n: "1st",
    name: "Direct responsibility",
    who: "Business data owners and stewards, NBA product owner, Operations and Technology",
    does: "Own CDEs, operate controls and remediate defects",
    app: (
      <>
        <b>Head of Marketing</b> owns consent data; <b>Operations and Technology</b> operate suppression and send-time checks.
      </>
    ),
  },
  {
    n: "2nd",
    name: "Governance and oversight",
    who: "DMO in its oversight capacity, Risk, Compliance and DPO",
    does: "Monitor adherence to standards and challenge control effectiveness",
    app: (
      <>
        <b>DMO, Risk, Compliance and DPO</b> review and challenge the effectiveness of consent controls.
      </>
    ),
  },
  {
    n: "3rd",
    name: "Independent assurance",
    who: "Internal Audit, reporting to the Audit Committee",
    does: "Independently assess governance, processes and controls",
    app: (
      <>
        <b>Internal Audit</b> independently assesses consent controls and reports findings to the <b>Audit Committee</b>.
      </>
    ),
  },
];

const PRINCIPLES = ["Identify data elements", "Proximity to capture", "Authority to change", "Material transformation", "Resolve ambiguity", "Document and hand over"];

const SUPPORT: { title: string; body: ReactNode }[] = [
  {
    title: "Governance of the NBA engine",
    body: <>NBA product owner accountable for engine performance; human-approved offer catalogue, eligibility rules and decision parameters; exception reviews and FEAT fairness testing</>,
  },
  {
    title: "Financial integrity and value measurement",
    body: <>Owns FX reference data (RD02); reconciliation and financial impact assessment; signs off campaign measurement and ROI</>,
  },
];

export function S18(p: NewProps) {
  const sw = 372; // supporting responsibilities
  const sx = R0 - sw;
  const dx = sx - 18; // divider
  const lw = dx - 18 - L0; // three lines of defence
  const hy = TOP + 4; // section headings
  const y0 = hy + 30; // first row
  const rh = 129;
  const rg = 12;
  const yEnd = y0 + 3 * rh + 2 * rg; // 609
  const soft = "linear-gradient(90deg, #FFF3EA 0%, #FFF9F5 100%)";
  const caps = { fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: T.deep, whiteSpace: "nowrap" as const };
  return (
    <Frame p={p}>
      {/* section headings */}
      <div className={sans} style={{ ...abs(L0, hy, lw, 20), display: "flex", alignItems: "baseline", gap: 14 }}>
        <span style={caps}>Accountability for our proposed data controls</span>
      </div>
      <div className={sans} style={{ ...abs(sx, hy, sw, 20), ...caps }}>Supporting responsibilities</div>
      <div style={{ ...abs(dx, hy, 1.5, yEnd - hy), background: "#FFC7A6" }} />

      {/* the three lines: complementary, so stacked without arrows */}
      {LOD.map((l, i) => {
        const y = y0 + i * (rh + rg);
        return (
          <div key={l.n} className={sans} style={{ ...abs(L0, y, lw, rh), background: soft, borderRadius: 14, boxSizing: "border-box", padding: "12px 12px 12px 22px", display: "flex", alignItems: "center", gap: 18, color: T.ink }}>
            <div style={{ width: 142, flexShrink: 0 }}>
              <div className={serif} style={{ fontSize: 36, lineHeight: 1, color: T.orange }}>{l.n}</div>
              <div className={serif} style={{ marginTop: 6, fontSize: 18, lineHeight: 1.15 }}>{l.name}</div>
            </div>
            <div style={{ width: 1.5, alignSelf: "stretch", margin: "8px 0", background: "#FFC7A6", flexShrink: 0 }} />
            <div style={{ width: 236, flexShrink: 0, display: "flex", flexDirection: "column", gap: 7, fontSize: 13.5, lineHeight: 1.3 }}>
              <div>
                <b>Who:</b> {l.who}
              </div>
              <div>
                <b>Responsibility:</b> {l.does}
              </div>
            </div>
            <div style={{ flex: 1, alignSelf: "stretch", background: T.white, borderRadius: 11, boxShadow: "0 1px 2px rgba(60,30,10,0.05), 0 6px 16px rgba(60,30,10,0.06)", boxSizing: "border-box", padding: "10px 16px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: T.deep, whiteSpace: "nowrap" }}>Application to NBA consent controls</div>
              <div style={{ marginTop: 5, fontSize: 14.5, lineHeight: 1.32 }}>{l.app}</div>
            </div>
          </div>
        );
      })}

      {/* supporting responsibilities */}
      <div className={sans} style={{ ...abs(sx, y0, sw, yEnd - y0), display: "flex", flexDirection: "column", gap: rg, color: T.ink }}>
        <div style={{ background: soft, borderRadius: 14, padding: "14px 18px" }}>
          <div className={serif} style={{ fontSize: 17.5, lineHeight: 1.15, whiteSpace: "nowrap" }}>Assigning ownership of our CDEs</div>
          <div style={{ marginTop: 10, display: "grid", gridTemplateColumns: "auto auto", gridAutoFlow: "column", gridTemplateRows: "repeat(3, auto)", columnGap: 14, rowGap: 7 }}>
            {PRINCIPLES.map((t, i) => (
              <div key={t} style={{ display: "flex", alignItems: "baseline", gap: 7, fontSize: 13.5, lineHeight: 1.25, whiteSpace: "nowrap" }}>
                <span className={serif} style={{ width: 10, fontSize: 16, color: T.orange }}>{i + 1}</span>
                {t}
              </div>
            ))}
          </div>
        </div>
        {SUPPORT.map((s) => (
          <div key={s.title} style={{ flex: 1, background: soft, borderRadius: 14, padding: "14px 18px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div className={serif} style={{ fontSize: 17.5, lineHeight: 1.15, whiteSpace: "nowrap" }}>{s.title}</div>
            <div style={{ marginTop: 6, fontSize: 13.5, lineHeight: 1.35 }}>{s.body}</div>
          </div>
        ))}
      </div>

      {/* takeaway */}
      <div className={sans} style={{ ...abs(L0, yEnd + 14, R0 - L0, 40), background: T.peach, borderRadius: 12, boxSizing: "border-box", padding: "0 20px", display: "flex", alignItems: "center", gap: 14, fontSize: 15, lineHeight: 1.3, color: T.ink }}>
        <CheckCircle2 size={20} strokeWidth={2} color={T.orange} style={{ flexShrink: 0 }} />
        <span>
          <b style={{ color: T.deep }}>MariBank remains accountable for the quality of externally sourced data,</b> including MyInfo, card schemes, Credit Bureau Singapore and permitted Shopee data.
        </span>
      </div>
    </Frame>
  );
}

/* ================================================================== 19 · policies and culture */

/** Report Table 11: the eight policy areas, why each matters for the NBA engine, and the proposed owners. */
const POLICIES: { name: string; why: string; owner: string }[] = [
  { name: "Data Management", why: "CDE ownership, standards and lineage", owner: "Head of Data; DMO" },
  { name: "Data Quality", why: "DQ rules, thresholds and controls", owner: "DMO; data owners" },
  { name: "Data Sharing", why: "Permitted Shopee–MariBank data sharing", owner: "DPO; Legal" },
  { name: "Personal Data Protection", why: "Consent, suppression and send-time checks", owner: "DPO; Head of Marketing" },
  { name: "Marketing Communications", why: "Approved offers and frequency controls", owner: "Head of Marketing" },
  { name: "Credit Eligibility and Underwriting", why: "Marketing eligibility distinct from credit assessment", owner: "Credit Risk authority" },
  { name: "Model Risk and AI Governance", why: "NBA engine validation, fairness and human oversight", owner: "CRO; NBA product owner" },
  { name: "Access and Retention", why: "Authorised access and data retention", owner: "CTO; data owners" },
];

/* The twelve culture building blocks, split into what the initiative already addresses and what we additionally
   recommend. Tone at the top (3) and two long-term blocks are recommendations; better tools, the three embedding
   blocks and the three enabling foundations are addressed by the project. */
const EMBED: { name: string; text: string; icon: LucideIcon }[] = [
  { name: "Decision-making", text: "Data-driven customer targeting", icon: Target },
  { name: "Data-enabled processes", text: "Automated cross-selling and personalised customer insights", icon: Workflow },
  { name: "Capability building", text: "Developing business data stewards", icon: GraduationCap },
];

const FOUNDATIONS: [string, string][] = [
  ["Frameworks", "Our seven-step methodology"],
  ["Policies", "Policy reviews and amendments"],
  ["Procedures", "Quality, control and governance"],
];

const RECS: { name: string; group: string; text: string; icon: LucideIcon }[] = [
  { name: "Tone at the top", group: "KPIs and rewards · corporate values · senior communications", text: "Leadership sponsorship, with data quality in KPIs and rewards", icon: Megaphone },
  { name: "Worker empowerment", group: "Long-term sustainability", text: "Encourage staff to report data defects and own data quality", icon: Flag },
  { name: "Success stories", group: "Long-term sustainability", text: "Share data-driven wins to show the value of trusted data", icon: Trophy },
];

/** The central illustration: the AI-driven hyperpersonalisation capability as a personalised offer on a phone. */
function HubArt({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 120 120" aria-hidden style={{ display: "block" }}>
      <defs>
        <radialGradient id="hub-g" cx="0.35" cy="0.3" r="0.8">
          <stop offset="0" stopColor="#FF9A52" />
          <stop offset="1" stopColor="#F25A00" />
        </radialGradient>
      </defs>
      <circle cx={60} cy={60} r={59} fill="#FFE9DA" />
      <circle cx={60} cy={60} r={47} fill="url(#hub-g)" />
      <circle cx={60} cy={60} r={53} fill="none" stroke="#FFB98F" strokeWidth={1.2} strokeDasharray="2 4" />
      {/* phone with a personalised offer card */}
      <rect x={45} y={30} width={30} height={52} rx={6} fill="#FFFFFF" />
      <rect x={56} y={33} width={8} height={2} rx={1} fill="#F4D5C0" />
      <rect x={49} y={40} width={22} height={14} rx={3} fill="#FFE3CF" />
      <circle cx={54} cy={47} r={3} fill={T.orange} />
      <rect x={59} y={44} width={9} height={2.2} rx={1.1} fill="#F2A877" />
      <rect x={59} y={48.5} width={6} height={2.2} rx={1.1} fill="#F7C7A6" />
      <rect x={49} y={58} width={22} height={3} rx={1.5} fill="#F4E2D6" />
      <rect x={49} y={64} width={16} height={3} rx={1.5} fill="#F4E2D6" />
      <rect x={49} y={71} width={22} height={6} rx={3} fill={T.orange} />
      {/* sparkles: the AI */}
      <path d="M84 30 l2.2 5.8 5.8 2.2 -5.8 2.2 -2.2 5.8 -2.2 -5.8 -5.8 -2.2 5.8 -2.2 Z" fill="#FFFFFF" />
      <path d="M34 66 l1.4 3.6 3.6 1.4 -3.6 1.4 -1.4 3.6 -1.4 -3.6 -3.6 -1.4 3.6 -1.4 Z" fill="#FFFFFF" opacity={0.9} />
      <circle cx={86} cy={74} r={2.2} fill="#FFFFFF" opacity={0.85} />
    </svg>
  );
}

/** A small caps label centred on a hairline, used to name a group of building blocks. */
function RuleLabel({ x, y, w, children }: { x: number; y: number; w: number; children: ReactNode }) {
  return (
    <div className={sans} style={{ ...abs(x, y, w, 14), display: "flex", alignItems: "center", gap: 10, fontSize: 10.5, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.muted, whiteSpace: "nowrap" }}>
      <span style={{ flex: 1, height: 1, background: "#EADDD2" }} />
      {children}
      <span style={{ flex: 1, height: 1, background: "#EADDD2" }} />
    </div>
  );
}

export function S19(p: NewProps) {
  const lw = 520; // policies
  const dx = L0 + lw + 22; // divider
  const rx = dx + 22; // culture (650)
  const hy = TOP + 4; // section headings
  const sy = hy + 21; // left subtitle
  const y0 = sy + 30; // content
  const caps = { fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: T.deep, whiteSpace: "nowrap" as const };
  const sub = { fontSize: 13.5, lineHeight: 1.3, color: T.muted };
  // policy table
  const th = 32;
  const rh = 39;
  const c1 = 178;
  const c2 = 202;
  const tEnd = y0 + th + 8 * rh;
  // culture: part 1 (what the initiative enables) and part 2 (additional recommendations)
  const aw = 362;
  const ax = rx;
  const bx = ax + aw + 26;
  const bw = R0 - bx;
  const shy = sy + 2; // part headings; a tag line sits beneath each
  const hubR = 44;
  const satR = 17;
  const satW = aw / 3;
  const satX = (i: number) => Math.round(ax + satW * i + satW / 2);
  const hcx = satX(2); // hub sits above the third satellite; its label reads from the left
  const hcy = 284;
  const satY = 378; // satellite icon centres
  const busY = hcy + hubR + 20; // the branch line, midway between hub and satellites
  const satTop = satY - satR;
  const fy = 516; // foundations
  const fh = 54;
  const ly = 584; // long-term sustainability
  const lh = 26;
  const recY = shy + 38;
  const recG = 10;
  const recH = (fy + fh - recY - 2 * recG) / 3;
  return (
    <Frame p={p}>
      {/* headings */}
      <div className={sans} style={{ ...abs(L0, hy, lw, 18), ...caps }}>Policy areas to review or amend</div>
      <div className={sans} style={{ ...abs(L0, sy, lw), ...sub }}>Recommended for review, and amendment where necessary</div>
      <div className={sans} style={{ ...abs(rx, hy, R0 - rx, 18), ...caps }}>Shaping a data culture at MariBank</div>
      <div style={{ ...abs(dx, hy, 1.5, 612 - hy), background: "#FFC7A6" }} />

      {/* policy table */}
      <div className={sans} style={{ ...abs(L0, y0, lw, th + 8 * rh), borderRadius: 12, overflow: "hidden", background: "#FFFBF8", border: "1px solid #F3E6DC", boxSizing: "border-box", color: T.ink }}>
        <div style={{ height: th, display: "flex", alignItems: "center", background: "#FFF1E7", fontSize: 11.5, fontWeight: 700, lineHeight: 1.2, color: T.deep }}>
          <span style={{ width: c1, paddingLeft: 16, boxSizing: "border-box" }}>Policy area</span>
          <span style={{ width: c2, paddingLeft: 12, boxSizing: "border-box" }}>Why it matters for hyperpersonalisation</span>
          <span style={{ flex: 1, paddingLeft: 12 }}>Potential owners to engage</span>
        </div>
        {POLICIES.map((pol) => (
          <div key={pol.name} style={{ height: rh, display: "flex", alignItems: "center", borderTop: "1px solid #F3E6DC", boxSizing: "border-box" }}>
            <span style={{ width: c1, paddingLeft: 16, paddingRight: 8, boxSizing: "border-box", fontSize: 13, fontWeight: 700, lineHeight: 1.25, color: T.ink }}>{pol.name}</span>
            <span style={{ width: c2, paddingLeft: 12, paddingRight: 8, boxSizing: "border-box", fontSize: 13, lineHeight: 1.25 }}>{pol.why}</span>
            <span style={{ flex: 1, paddingLeft: 12, paddingRight: 8, fontSize: 13, lineHeight: 1.25, color: T.muted }}>{pol.owner}</span>
          </div>
        ))}
      </div>
      {/* the policy takeaway sits with the table it summarises */}
      <div className={sans} style={{ ...abs(L0, tEnd + 10, lw, 40), borderLeft: `3px solid ${T.orange}`, boxSizing: "border-box", paddingLeft: 12, display: "flex", alignItems: "center", fontSize: 14, lineHeight: 1.3, color: T.ink }}>
        <span>These policy areas are likely to be impacted by hyperpersonalisation, particularly <b style={{ color: T.deep }}>ecosystem data sharing, personal data use and AI governance</b>.</span>
      </div>

      {/* ---------- part 1: what our proposed initiative enables (addressed by the project) ---------- */}
      <div className={sans} style={{ ...abs(ax, shy, aw, 20), display: "flex", alignItems: "baseline", gap: 8 }}>
        <span className={serif} style={{ fontSize: 17, color: T.ink, whiteSpace: "nowrap" }}>What our initiative enables</span>
      </div>
      <div className={sans} style={{ ...abs(ax, shy + 21, aw, 14), display: "flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: T.orange }}>
        <span style={{ width: 8, height: 8, borderRadius: 99, background: T.orange }} /> Addressed by our project
      </div>

      {/* hub: the capability itself, with better tools as its building block */}
      <div style={{ ...abs(hcx - hubR, hcy - hubR, 2 * hubR, 2 * hubR) }}>
        <HubArt size={2 * hubR} />
      </div>
      <div className={sans} style={{ ...abs(ax, hcy - 40, hcx - hubR - 16 - ax, 80), display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "flex-end", textAlign: "right" }}>
        <div className={serif} style={{ fontSize: 19, lineHeight: 1.1, color: T.deep }}>AI-driven hyperpersonalisation</div>
        <div style={{ marginTop: 6, fontSize: 12.5, lineHeight: 1.3 }}>
          <b>Better tools:</b> <span style={{ color: T.muted }}>upgraded data tools and capabilities</span>
        </div>
      </div>
      {/* from the hub to the three ways it embeds data into operations */}
      <svg aria-hidden style={{ ...abs(0, 0, 1280, 720), pointerEvents: "none" }} viewBox="0 0 1280 720">
        <g fill="none" stroke="#FFB98F" strokeWidth={1.5} strokeLinecap="round">
          {/* straight down from the hub to the third satellite, branching left at busY to the other two */}
          <path d={`M ${hcx} ${hcy + hubR} V ${satTop}`} />
          <path d={`M ${hcx} ${busY} H ${satX(0) + 8} Q ${satX(0)} ${busY} ${satX(0)} ${busY + 8} V ${satTop}`} />
          <path d={`M ${satX(1)} ${busY} V ${satTop}`} />
        </g>
      </svg>
      {EMBED.map((e, i) => {
        const x = satX(i);
        const Icon = e.icon;
        return (
          <div key={e.name}>
            <span style={{ ...abs(x - satR, satY - satR, 2 * satR, 2 * satR), ...center, borderRadius: 999, background: T.white, border: "1.5px solid #FFB98F", boxShadow: "0 4px 10px rgba(255,97,0,0.12)", color: T.orange }}>
              <Icon size={18} strokeWidth={2} />
            </span>
            <div className={sans} style={{ ...abs(x - satW / 2 + (i === 1 ? -6 : 3), satY + satR + 6, satW + (i === 1 ? 12 : -6)), textAlign: "center" }}>
              <div style={{ fontSize: 12.5, fontWeight: 700, lineHeight: 1.2, color: T.ink }}>{e.name}</div>
              <div style={{ marginTop: 2, fontSize: 11.5, lineHeight: 1.25, color: T.muted }}>{e.text}</div>
            </div>
          </div>
        );
      })}

      {/* enabling foundations beneath the capabilities */}
      <RuleLabel x={ax} y={fy - 18} w={aw}>Enabling foundations</RuleLabel>
      {FOUNDATIONS.map(([n, t], i) => {
        const w = (aw - 2 * 8) / 3;
        return (
          <div key={n} className={sans} style={{ ...abs(ax + i * (w + 8), fy, w, fh), background: "#F6EFE9", borderTop: `2px solid ${T.orange}`, borderRadius: "3px 3px 9px 9px", boxSizing: "border-box", padding: "6px 9px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: T.ink }}>{n}</div>
            <div style={{ marginTop: 2, fontSize: 11.5, lineHeight: 1.25, color: T.muted }}>{t}</div>
          </div>
        );
      })}

      {/* ---------- part 2: additional recommendations (for management) ---------- */}
      <div style={{ ...abs(bx - 13, shy, 1, fy + fh - shy), borderLeft: "1.5px dashed #F2CDB4" }} />
      <div className={sans} style={{ ...abs(bx, shy, bw, 20), display: "flex", alignItems: "baseline", gap: 8 }}>
        <span className={serif} style={{ fontSize: 17, color: T.ink, whiteSpace: "nowrap" }}>We also recommend</span>
      </div>
      <div className={sans} style={{ ...abs(bx, shy + 21, bw, 14), display: "flex", alignItems: "center", gap: 6, fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: T.muted, whiteSpace: "nowrap" }}>
        <span style={{ width: 8, height: 8, borderRadius: 99, border: `1.5px dashed ${T.orange}`, boxSizing: "border-box" }} /> For management
      </div>
      {RECS.map((r, i) => {
        const Icon = r.icon;
        return (
          <div key={r.name} className={sans} style={{ ...abs(bx, recY + i * (recH + recG), bw, recH), background: T.white, border: "1.5px dashed #FFB98F", borderRadius: 12, boxSizing: "border-box", padding: "8px 12px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 3 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Icon size={16} strokeWidth={2} color={T.orange} style={{ flexShrink: 0 }} />
              <span className={serif} style={{ fontSize: 15.5, lineHeight: 1.1, whiteSpace: "nowrap" }}>{r.name}</span>
            </div>
            <div style={{ fontSize: 12, lineHeight: 1.28, color: T.ink }}>{r.text}</div>
            <div style={{ fontSize: 10.5, lineHeight: 1.25, color: T.muted }}>{r.group}</div>
          </div>
        );
      })}

      {/* both parts converge on the long-term sustainability of the culture */}
      <div className={sans} style={{ ...abs(rx, ly, R0 - rx, lh), borderRadius: 999, background: "linear-gradient(90deg, #FFE3CF 0%, #FFF1E7 100%)", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, fontSize: 13, color: T.ink }}>
        <span>Together, sustaining</span>
        <b style={{ color: T.deep }}>MariBank’s data culture over the long term</b>
      </div>

      {/* overall takeaway, across both sections, leading into the platform on the final slide */}
      <div className={sans} style={{ ...abs(L0, 622, R0 - L0, 40), background: T.peach, borderRadius: 12, boxSizing: "border-box", padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
        <span className={serif} style={{ fontSize: 19, lineHeight: 1.2, color: T.deep, whiteSpace: "nowrap" }}>These data foundations will bring MariBank one step closer towards being a sustainable data-driven organisation</span>
      </div>
    </Frame>
  );
}

/* ================================================================== 20 · conclusion: beyond hyperpersonalisation */

const OPPS: { t: string; s: string; icon: LucideIcon }[] = [
  { t: "Scalable hyperpersonalisation", s: "More products, customers and use cases", icon: Sparkles },
  { t: "Data-driven operations", s: "Better decisions and data-enabled processes", icon: Activity },
  { t: "Future innovation", s: "Responsible use of internal, external and ecosystem data", icon: Target },
];

/** A cute Singapore skyline on the slide's white background; MariBank's orange tower stands out in front. */
function SkylineArtBody() {
  const win = (x: number, y: number, cols: number, rows: number, dx: number, dy: number, c: string) =>
    Array.from({ length: cols * rows }, (_, k) => <rect key={k} x={x + (k % cols) * dx} y={y + Math.floor(k / cols) * dy} width={dx * 0.5} height={dy * 0.45} rx={2} fill={c} />);
  const bld = (x: number, w: number, top: number, fill: string, r = 10) => <rect x={x} y={top} width={w} height={384 - top} rx={r} fill={fill} />;
  const cloud = (x: number, y: number, s: number) => (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="#FFFFFF" stroke="#F3E3D7" strokeWidth={1.5}>
      <path d="M 0 20 Q 0 6 14 6 Q 18 -6 32 -2 Q 44 -10 54 2 Q 68 2 68 16 Q 68 26 56 26 L 10 26 Q 0 26 0 20 Z" />
    </g>
  );
  return (
    <>
      {/* sun and clouds on white */}
      <circle cx={392} cy={70} r={30} fill="#FFE3CF" />
      <circle cx={392} cy={70} r={42} fill="none" stroke="#FFEFE4" strokeWidth={6} />
      {cloud(36, 54, 1)}
      {cloud(262, 30, 0.75)}
      {cloud(330, 120, 0.6)}
      {/* back row */}
      <g>
        {bld(8, 40, 236, "#F7ECE4")}
        {bld(318, 34, 226, "#F7ECE4")}
        {bld(420, 40, 250, "#F7ECE4")}
      </g>
      {/* observation wheel */}
      <g stroke="#EBD2C2" strokeWidth={2.5} fill="none">
        <circle cx={66} cy={276} r={46} />
        {Array.from({ length: 8 }, (_, k) => {
          const a = (k * Math.PI) / 4;
          return <line key={k} x1={66} y1={276} x2={66 + 46 * Math.cos(a)} y2={276 + 46 * Math.sin(a)} />;
        })}
        <path d="M 52 384 L 66 276 L 80 384" />
      </g>
      {Array.from({ length: 10 }, (_, k) => {
        const a = (k * Math.PI) / 5;
        return <circle key={k} cx={66 + 46 * Math.cos(a)} cy={276 + 46 * Math.sin(a)} r={4.5} fill="#FFD7C2" />;
      })}
      {/* friendly towers either side */}
      {bld(118, 46, 196, "#F0DCCF", 14)}
      {win(127, 212, 3, 8, 11, 20, "#FFFFFF")}
      {bld(168, 34, 240, "#EAD2C3", 12)}
      {win(175, 254, 2, 6, 12, 20, "#FFFFFF")}
      {bld(298, 38, 224, "#EAD2C3", 12)}
      {win(305, 238, 2, 7, 13, 20, "#FFFFFF")}
      {/* three-tower hotel with its sky deck */}
      <g fill="#E6CBBA">
        <path d="M 344 384 L 349 262 L 366 262 L 369 384 Z" />
        <path d="M 376 384 L 381 262 L 398 262 L 401 384 Z" />
        <path d="M 408 384 L 413 262 L 430 262 L 433 384 Z" />
        <path d="M 338 256 Q 386 246 440 252 L 440 262 Q 386 256 338 264 Z" fill="#DDBBA6" />
      </g>
      {/* waterfront domes */}
      <g fill="#F2DED1">
        <path d="M 96 384 Q 120 344 144 384 Z" />
        <path d="M 138 384 Q 158 352 178 384 Z" />
      </g>
      {/* MariBank: the orange tower in front, taller than the rest */}
      <ellipse cx={246} cy={240} rx={82} ry={150} fill="#FF6100" opacity={0.07} />
      <rect x={244} y={64} width={5} height={30} rx={2.5} fill="#F25A00" />
      <circle cx={246.5} cy={60} r={7} fill="#FFFFFF" stroke="#FF6100" strokeWidth={3} />
      <path d="M 206 384 L 206 122 Q 206 92 246 82 Q 286 92 286 122 L 286 384 Z" fill="#FF6100" />
      <path d="M 206 384 L 206 122 Q 206 92 246 82 L 246 384 Z" fill="#FF7A26" />
      {/* its sign */}
      <rect x={196} y={124} width={100} height={26} rx={8} fill="#FFFFFF" />
      <text x={246} y={142} textAnchor="middle" fontSize={15} fontWeight={800} fill="#F25A00" fontFamily="var(--font-sans), sans-serif">MariBank</text>
      {/* a friendly face */}
      <circle cx={234} cy={172} r={3.2} fill="#2B2420" />
      <circle cx={258} cy={172} r={3.2} fill="#2B2420" />
      <ellipse cx={226} cy={180} rx={4.5} ry={3} fill="#FFB98F" />
      <ellipse cx={266} cy={180} rx={4.5} ry={3} fill="#FFB98F" />
      <path d="M 239 179 Q 246 186 253 179" fill="none" stroke="#2B2420" strokeWidth={2.4} strokeLinecap="round" />
      {win(220, 204, 3, 8, 18, 20, "rgba(255,255,255,0.8)")}
      <rect x={234} y={360} width={24} height={24} rx={5} fill="#FFFFFF" opacity={0.85} />
      {/* sparkles */}
      <g fill="#FF8A45">
        <path d="M 304 96 l 3 8 8 3 -8 3 -3 8 -3 -8 -8 -3 8 -3 Z" />
        <path d="M 184 132 l 2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" />
        <path d="M 302 168 l 2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2 Z" />
      </g>
      {/* trees and the ground */}
      <g fill="#D8EBD2">
        <circle cx={190} cy={374} r={11} />
        <circle cx={292} cy={374} r={11} />
        <circle cx={106} cy={376} r={9} />
        <circle cx={450} cy={375} r={10} />
      </g>
      <rect x={0} y={383} width={470} height={3} rx={1.5} fill="#FFD7C2" />
      <ellipse cx={246} cy={398} rx={190} ry={9} fill="#FFF1E7" />
    </>
  );
}

export function S20(p: NewProps) {
  // the illustration and the progression share one band, from under the headline to above the closing statement
  const top = 176;
  const artH = 456; // 470 x 430 artwork; its ground line lands level with the last stage
  const artW = Math.round((artH * 470) / 430);
  const rx = 560; // the progression
  const tx = rx + 56; // text column, right of the markers
  const tw = R0 - tx;
  // the four stages: each block starts on its marker; the gaps between blocks are equal
  const S = [
    { y: top + 2, h: 62 },
    { y: top + 90, h: 62 },
    { y: top + 178, h: 132 },
    { y: top + 334, h: 86 },
  ];
  const label = { fontSize: 11.5, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase" as const, color: T.deep, whiteSpace: "nowrap" as const, lineHeight: "16px" };
  const icons: LucideIcon[] = [Database, Layers, Lightbulb, TrendingUp];
  const chip = (t: string, i: number) => (
    <span key={t} style={{ fontSize: 13.5, fontWeight: 600, color: T.ink, background: ["#F6F0EA", "#FFF1E7", "#FFE6D6"][i % 3], borderRadius: 999, padding: "5px 13px", whiteSpace: "nowrap" }}>{t}</span>
  );
  const cardW = (tw - 2 * 12) / 3;
  return (
    <Frame p={p}>
      {/* the skyline, on the slide's own white */}
      <div style={abs(L0 - 14, top + 16, artW, artH)}>
        <svg width={artW} height={artH} viewBox="0 0 470 430" aria-hidden style={{ display: "block", overflow: "visible" }}>
          <SkylineArtBody />
        </svg>
      </div>

      {/* the pathway joining the four markers */}
      <div style={{ ...abs(rx + 19, S[0].y + 40, 2, S[3].y - S[0].y - 40), background: "linear-gradient(180deg, #FFD9C2, #FF6100)", borderRadius: 1 }} />
      {S.map((st, i) => {
        const Icon = icons[i];
        const last = i === 3;
        return (
          <span key={i} style={{ ...abs(rx, st.y, 40, 40), ...center, borderRadius: 999, background: last ? T.orange : T.white, border: `2px solid ${T.orange}`, boxSizing: "border-box", color: last ? T.white : T.orange, boxShadow: last ? "0 0 0 6px rgba(255,97,0,0.12), 0 6px 16px rgba(255,97,0,0.28)" : "none" }}>
            <Icon size={18} strokeWidth={2.1} />
          </span>
        );
      })}

      {/* 1 · proposed data foundations */}
      <div className={sans} style={abs(tx, S[0].y + 2, tw, S[0].h)}>
        <div style={label}>Proposed data foundations</div>
        <div style={{ marginTop: 9, display: "flex", gap: 8 }}>{["Trusted data", "Robust controls", "Strong governance"].map((t) => chip(t, 0))}</div>
      </div>
      {/* 2 · a data-driven platform */}
      <div className={sans} style={abs(tx, S[1].y + 2, tw, S[1].h)}>
        <div style={label}>A data-driven platform</div>
        <div style={{ marginTop: 9, display: "flex", gap: 8 }}>{["Capture", "Curate", "Consume"].map((t, i) => chip(t, i))}</div>
      </div>
      {/* 3 · broader business opportunities: three cards of one size */}
      <div className={sans} style={abs(tx, S[2].y + 2, tw, S[2].h)}>
        <div style={label}>Broader business opportunities</div>
        <div style={{ marginTop: 10, display: "flex", gap: 12 }}>
          {OPPS.map(({ t, s, icon: Icon }) => (
            <div key={t} style={{ width: cardW, height: 104, boxSizing: "border-box", background: T.white, border: "1px solid #FFD2B8", borderRadius: 12, padding: "10px 12px", boxShadow: "0 4px 12px rgba(255,97,0,0.06)" }}>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 7, minHeight: 35 }}>
                <Icon size={16} strokeWidth={2} color={T.orange} style={{ flexShrink: 0, marginTop: 1 }} />
                <span className={serif} style={{ fontSize: 15, lineHeight: 1.15, color: T.ink }}>{t}</span>
              </div>
              <div style={{ marginTop: 6, fontSize: 12, lineHeight: 1.3, color: T.muted }}>{s}</div>
            </div>
          ))}
        </div>
      </div>
      {/* 4 · long-term strategic value: the culmination */}
      <div className={sans} style={abs(tx, S[3].y + 2, tw, S[3].h)}>
        <div style={{ ...label, color: T.orange }}>Long-term strategic value</div>
        <div style={{ marginTop: 4, display: "flex", alignItems: "baseline", gap: 16, flexWrap: "wrap" }}>
          <span className={serif} style={{ fontSize: 36, lineHeight: 1.05, color: T.deep }}>Competitive advantage</span>
        </div>
        <div style={{ marginTop: 9, display: "flex", alignItems: "center", gap: 8, fontSize: 13.5, color: T.ink }}>
          <span>Supporting</span>
          {["Sustainable growth", "Sustainable profitability"].map((t) => (
            <span key={t} style={{ fontSize: 13, fontWeight: 700, color: T.white, background: T.orange, borderRadius: 999, padding: "4px 12px", whiteSpace: "nowrap" }}>{t}</span>
          ))}
        </div>
      </div>

      {/* the closing statement, across the whole slide */}
      <div className={serif} style={{ ...abs(L0, 634, R0 - L0, 28), textAlign: "center", fontSize: 21, fontStyle: "italic", lineHeight: 1.3, color: T.deep, whiteSpace: "nowrap" }}>
        Building the foundations for hyperpersonalisation today creates the data capabilities for tomorrow’s innovations.
      </div>
    </Frame>
  );
}

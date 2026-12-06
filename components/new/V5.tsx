"use client";

/**
 * Slides 17-20, visual redesign: governance operating model, ownership and three lines of defence, policies and
 * culture, and the conclusion (proposed target-state platform). Content follows report Sections 09 and 10. Historical
 * observations are a team member's prior professional experience, not verified current MariBank operations; owners,
 * committees, policies and the platform are proposals.
 */
import type { CSSProperties, ReactNode } from "react";
import { Activity, ArrowRight, BadgeCheck, CheckCircle2, Flag, GraduationCap, Handshake, Landmark, Layers, Megaphone, Sparkles, Target, Trophy, Users, Workflow, X as Cross, type LucideIcon } from "lucide-react";
import { Frame, Label, T, X0, CW, abs, type NewProps } from "./ui";
import { TOP } from "./ReportUI";

const sans = "font-sans";
const serif = "font-serif";
const center: CSSProperties = { display: "flex", alignItems: "center", justifyContent: "center" };
const colCenter: CSSProperties = { display: "flex", flexDirection: "column", justifyContent: "center" };

/* One connector style for all four slides: straight 2 px lines on whole pixels, neutral for ordinary flow, orange for
   the one emphasised path, and a crisp triangular arrowhead whose tip sits exactly on the target edge. */
const LINK = "#B3A69B";
const L0 = Math.round(X0); // 58: content edges snapped to whole pixels
const R0 = Math.round(X0 + CW); // 1222

function HLink({ x1, x2, y, color = LINK, head = true }: { x1: number; x2: number; y: number; color?: string; head?: boolean }) {
  const len = x2 - x1;
  return (
    <svg aria-hidden width={len} height={12} viewBox={`0 0 ${len} 12`} style={{ ...abs(x1, y - 6, len, 12), display: "block", overflow: "visible" }}>
      <line x1={0} y1={6} x2={head ? len - 8 : len} y2={6} stroke={color} strokeWidth={2} />
      {head ? <path d={`M${len - 9} 1 L${len} 6 L${len - 9} 11 Z`} fill={color} /> : null}
    </svg>
  );
}

function VLink({ x, y1, y2, color = LINK, head = true }: { x: number; y1: number; y2: number; color?: string; head?: boolean }) {
  const len = y2 - y1;
  return (
    <svg aria-hidden width={12} height={len} viewBox={`0 0 12 ${len}`} style={{ ...abs(x - 6, y1, 12, len), display: "block", overflow: "visible" }}>
      <line x1={6} y1={0} x2={6} y2={head ? len - 8 : len} stroke={color} strokeWidth={2} />
      {head ? <path d={`M1 ${len - 9} L6 ${len} L11 ${len - 9} Z`} fill={color} /> : null}
    </svg>
  );
}

/* ================================================================== 17 · governance operating model (from → to) */

type Node = { id: string; y: number; h: number; title: string; sub?: string; tone: "plain" | "line" | "dark" | "peach"; w?: number; icon?: LucideIcon };

const NODES: Node[] = [
  { id: "board", y: 232, h: 34, title: "Board", tone: "plain", w: 200, icon: Landmark },
  { id: "dgc", y: 278, h: 54, title: "Data Governance Committee", sub: "Cross-functional · sets priorities, resolves disputes", tone: "line", icon: Users },
  { id: "hod", y: 344, h: 44, title: "Head of Data", tone: "dark" },
  { id: "dmo", y: 400, h: 66, title: "Lean Data Management Office", sub: "Proactive oversight · governance ·\ndata policies and standards design", tone: "line", icon: Activity },
  { id: "own", y: 478, h: 50, title: "Accountable business data owners", sub: "Set requirements and acceptable quality", tone: "peach", icon: BadgeCheck },
  { id: "stw", y: 540, h: 50, title: "Business data stewards in each function", sub: "Business-facing data expertise", tone: "peach", icon: Handshake },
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
  const cw = 462;
  const rx = 884; // CEO rationale
  const rw = R0 - rx;
  const spine = cx + cw / 2; // 619: the reporting chain
  const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));
  const hod = byId.hod;
  return (
    <Frame p={p}>
      {/* column headers, each centred over its column */}
      {[
        { x: L0, w: fw, tx: L0, tw: fw, t: "Historical observations", c: T.muted, rule: "#DDD2C9" },
        { x: cx, w: cw, tx: cx, tw: cw, t: "Proposed governance operating model", c: T.ink, rule: T.orange },
        { x: rx, w: rw, tx: rx - 24, tw: rw + 24, t: "Why the Head of Data reports to the CEO", c: T.ink, rule: T.orange },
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
      <div className={sans} style={{ ...abs(rx, 232, rw, 358), background: T.peach, borderRadius: 12, boxSizing: "border-box", padding: "14px 18px", display: "flex", flexDirection: "column" }}>
        <div style={{ background: T.white, border: `1.5px solid ${T.orange}`, borderRadius: 10, padding: "12px 14px", display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
            <CeoSketch />
            <span className={serif} style={{ marginTop: 4, fontSize: 26, color: T.deep, lineHeight: 1 }}>CEO</span>
          </div>
          <span style={{ fontSize: 15, lineHeight: 1.3 }}>
            Drives business innovation, which MariBank’s CEO is actively involved in, and coordinates across functions, with risk oversight
          </span>
        </div>
        <div style={{ marginTop: 14, fontSize: 15, color: T.muted }}>Alternative reporting alignments</div>
        <div style={{ marginTop: 8 }}>
          {ALT.map(([r, t]) => (
            <div key={r} style={{ display: "flex", alignItems: "center", gap: 16, padding: "9px 0", borderBottom: "1px solid rgba(199,68,0,0.18)" }}>
              <span className={serif} style={{ width: 56, flexShrink: 0, fontSize: 22, color: T.muted, lineHeight: 1 }}>{r}</span>
              <span style={{ fontSize: 14.5, lineHeight: 1.3 }}>{t}</span>
            </div>
          ))}
        </div>
      </div>

      {/* conditional federation */}
      <div className={sans} style={{ ...abs(L0, 604, R0 - L0, 36), background: T.cream, border: `1px solid ${T.line}`, borderRadius: 10, boxSizing: "border-box", padding: "0 16px", display: "flex", alignItems: "center", gap: 10, fontSize: 14, whiteSpace: "nowrap" }}>
        <Label style={{ whiteSpace: "nowrap", marginRight: 4 }}>Recommended approach</Label>
        <span>
          Taking the proposed governance model, we recommend <b>centralised coordination first</b>
        </span>
        <ArrowRight size={18} strokeWidth={2.5} color={T.orange} style={{ flexShrink: 0 }} />
        <span>
          <b>federate</b> only when DCAM-assessed readiness is shown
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
  const rh = 124;
  const rg = 10;
  const yEnd = y0 + 3 * rh + 2 * rg; // 586
  const soft = "linear-gradient(90deg, #FFF3EA 0%, #FFF9F5 100%)";
  const caps = { fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: T.deep, whiteSpace: "nowrap" as const };
  return (
    <Frame p={p}>
      {/* section headings */}
      <div className={sans} style={{ ...abs(L0, hy, lw, 20), display: "flex", alignItems: "baseline", gap: 14 }}>
        <span style={caps}>Accountability for our proposed data controls</span>
        <span style={{ marginLeft: "auto", fontSize: 12, color: T.muted, whiteSpace: "nowrap" }}>Proposed arrangements</span>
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
  const th = 30;
  const rh = 37;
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
  const hcy = 278;
  const satY = 366; // satellite icon centres
  const busY = hcy + hubR + 20; // the branch line, midway between hub and satellites
  const satTop = satY - satR;
  const fy = 498; // foundations
  const fh = 54;
  const ly = 562; // long-term sustainability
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
      <div style={{ ...abs(dx, hy, 1.5, 590 - hy), background: "#FFC7A6" }} />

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
      <div className={sans} style={{ ...abs(L0, 600, R0 - L0, 40), background: T.peach, borderRadius: 12, boxSizing: "border-box", padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "center", gap: 12 }}>
        <span className={serif} style={{ fontSize: 19, lineHeight: 1, color: T.deep }}>From a single data-driven innovation</span>
        <ArrowRight size={18} strokeWidth={2.2} color={T.orange} />
        <span className={serif} style={{ fontSize: 19, lineHeight: 1, color: T.deep }}>towards a sustainable data-driven organisation</span>
      </div>
    </Frame>
  );
}

/* ================================================================== 20 · conclusion: proposed target-state platform */

/** Adapted and simplified from the ACCT673 "A data driven platform" diagram. on = strengthened or introduced by our seven steps. */
type Cap = { t: ReactNode; on?: boolean };

const STAGES: { name: string; caps: Cap[] }[] = [
  { name: "Capture", caps: [{ t: "Data sources" }, { t: "Governed acquisition", on: true }, { t: <>Gate 1: incoming quality validation</>, on: true }] },
  { name: "Curate", caps: [{ t: "Cleanse, match, standardise" }, { t: "Customer 360", on: true }, { t: "Versioned business rules", on: true }, { t: "Reference mappings", on: true }, { t: "Feature generation", on: true }] },
  { name: "Consume", caps: [{ t: "AI Next Best Action" }, { t: "Gate 2 before dispatch", on: true }, { t: "Consumer segment analytics" }, { t: "Personalised customer insights" }] },
];

/** Metadata carries Lecture 8's metadata management framework: understand, trust and use the data. */
const FOUNDATION: { name: string; w: number; items: ReactNode }[] = [
  { name: "Data management", w: 0.3, items: "CDEs · data quality · lineage · master and reference data" },
  { name: "Metadata", w: 0.36, items: <>Understand, trust and use the data<span style={{ display: "block", fontWeight: 500, color: T.ink }}>Catalogue · glossary · dictionary</span></> },
  { name: "Governance", w: 0.34, items: "Ownership · stewardship · policies · data culture · three lines of defence" },
];

const SERVICES: Cap[] = [{ t: "Consent", on: true }, { t: "Privacy" }, { t: "Authorised access" }, { t: "Lifecycle management", on: true }, { t: "Audit and monitoring", on: true }];

const USES: { icon: ReactNode; name: string; text: string }[] = [
  { icon: <Sparkles size={17} color={T.white} />, name: "Cross-selling", text: "e.g. Daniel’s card invitation" },
  { icon: <Target size={17} color={T.white} />, name: "Consumer targeting", text: "Right customers, less wastage" },
  { icon: <Layers size={17} color={T.white} />, name: "Customer experience", text: "Spending insights, timely treats" },
];

function Dot({ on }: { on?: boolean }) {
  return <span style={{ width: 9, height: 9, borderRadius: 2, flexShrink: 0, marginTop: 6, background: on ? T.orange : "transparent", border: on ? "none" : `1.5px solid #B9AEA6` }} />;
}

function CapLine({ c }: { c: Cap }) {
  return (
    <div className={sans} style={{ display: "flex", gap: 9, fontSize: 15, lineHeight: 1.3, fontWeight: c.on ? 700 : 500, color: c.on ? T.ink : T.muted }}>
      <Dot on={c.on} />
      <span>{c.t}</span>
    </div>
  );
}

export function S20(p: NewProps) {
  const pw = 770; // the platform, 58 to 828
  const sw = 250; // stage width: three identical stages, even 10 px gaps
  const sg = 10;
  const d = 14; // chevron point depth, identical for all three
  const y0 = 162; // below a two-line headline
  const cy = 188; // stage chevrons
  const chH = 32;
  const sy = cy + chH + 10; // stage bodies
  const sh = 140;
  const fy = sy + sh + 12; // governance and management
  const fh = 132;
  const vy = fy + fh + 10; // security and platform services
  const vh = 56;
  const ox = L0 + pw + 44; // outcomes, 872
  const ow = R0 - ox;
  let fxx = L0 + 16;
  const fInner = pw - 32 - 2 * 20;
  const foundX = FOUNDATION.map((f) => {
    const w = Math.round(f.w * fInner);
    const x = fxx;
    fxx += w + 20;
    return { x, w };
  });
  const uh = 68; // use cases: the middle card is centred on the stage bodies, so the arrow runs straight
  const ug = 14;
  const linkY = sy + sh / 2;
  const uy = linkY - uh / 2 - ug - uh;
  const ub = uy + 3 * uh + 2 * ug; // bottom of the use cases
  const py = ub + 30; // profitability
  return (
    <Frame p={p}>
      {/* status and legend */}
      <div className={sans} style={{ ...abs(L0, y0, pw, 22), display: "flex", alignItems: "center", gap: 10, fontSize: 13, whiteSpace: "nowrap" }}>
        <span style={{ fontWeight: 700, color: T.white, background: T.ink, borderRadius: 999, padding: "1px 10px" }}>Proposed target state</span>
        <span style={{ color: T.muted }}>not implemented or validated</span>
        <span style={{ marginLeft: "auto", display: "inline-flex", alignItems: "center", gap: 6, fontWeight: 700 }}>
          <span style={{ width: 11, height: 11, borderRadius: 2, background: T.orange }} />
          Strengthened or introduced by our seven steps
        </span>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6, color: T.muted, marginLeft: 8 }}>
          <span style={{ width: 11, height: 11, borderRadius: 2, border: "1.5px solid #B9AEA6", boxSizing: "border-box" }} />
          Underlying
        </span>
      </div>

      {/* Capture, Curate, Consume: identical chevrons; each flat top edge matches the body below; parallel 10 px gaps */}
      {STAGES.map((s, i) => {
        const x = L0 + i * (sw + sg);
        return (
          <div key={s.name}>
            <div className={sans} style={{ ...abs(x, cy, sw + d, chH), ...center, background: T.ink, color: T.white, fontSize: 14, fontWeight: 800, letterSpacing: "0.14em", textTransform: "uppercase", clipPath: `polygon(0 0, ${sw}px 0, ${sw + d}px 50%, ${sw}px 100%, 0 100%, ${d}px 50%)` }}>
              {s.name}
            </div>
            <div style={{ ...abs(x, sy, sw, sh), background: T.white, border: `1px solid ${T.line}`, borderRadius: 10, boxSizing: "border-box", padding: "12px 14px", display: "flex", flexDirection: "column", gap: 6 }}>
              {s.caps.map((c, j) => (
                <CapLine key={j} c={c} />
              ))}
            </div>
          </div>
        );
      })}

      {/* governance and management: the layer our seven steps build */}
      <div className={sans} style={{ ...abs(L0, fy, pw, fh), background: T.peach, borderRadius: 12, border: `1.5px solid ${T.orange}`, boxSizing: "border-box" }}>
        <Label style={{ position: "absolute", left: 16, top: 12 }}>Data governance and management</Label>
      </div>
      {FOUNDATION.map((f, i) => {
        const { x, w } = foundX[i];
        return (
          <div key={f.name} className={sans} style={{ ...abs(x, fy + 38, w, fh - 50), borderLeft: i > 0 ? "1px solid rgba(199,68,0,0.25)" : undefined, paddingLeft: i > 0 ? 14 : 0, boxSizing: "border-box" }}>
            <div className={serif} style={{ fontSize: 17, lineHeight: 1.15 }}>{f.name}</div>
            <div style={{ marginTop: 4, fontSize: 14.5, fontWeight: 600, lineHeight: 1.3, color: T.deep }}>{f.items}</div>
          </div>
        );
      })}

      {/* security and platform services */}
      <div className={sans} style={{ ...abs(L0, vy, pw, vh), background: T.cream, border: `1px solid ${T.line}`, borderRadius: 12, boxSizing: "border-box", padding: "10px 16px" }}>
        <Label color={T.muted}>Security and platform services</Label>
        <div style={{ marginTop: 6, display: "flex", gap: 22 }}>
          {SERVICES.map((c, j) => (
            <CapLine key={j} c={c} />
          ))}
        </div>
      </div>
      <div className={sans} style={{ ...abs(L0, vy + vh + 6, pw), fontSize: 13, fontStyle: "italic", color: T.muted }}>
        Adapted and simplified from the ACCT673 course diagram “A data driven platform”.
      </div>

      {/* what the platform enables: the one emphasised path, platform to use cases to profitability */}
      <HLink x1={L0 + pw} x2={ox} y={linkY} color={T.orange} />
      {USES.map((u, i) => (
        <div key={u.name} className={sans} style={{ ...abs(ox, uy + i * (uh + ug), ow, uh), background: T.white, border: `1px solid ${T.line}`, borderRadius: 10, boxSizing: "border-box", padding: "0 14px", display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ width: 34, height: 34, borderRadius: 999, background: T.orange, ...center, flexShrink: 0 }}>{u.icon}</span>
          <div>
            <div className={serif} style={{ fontSize: 19, lineHeight: 1.1 }}>{u.name}</div>
            <div style={{ fontSize: 14, lineHeight: 1.3, marginTop: 2, color: T.muted }}>{u.text}</div>
          </div>
        </div>
      ))}
      <VLink x={ox + ow / 2} y1={ub} y2={py} color={T.orange} />
      <div className={sans} style={{ ...abs(ox, py, ow, vy + vh - py), background: T.orange, color: T.white, borderRadius: 12, boxSizing: "border-box", padding: "0 20px", ...colCenter }}>
        <div className={serif} style={{ fontSize: 27, lineHeight: 1.1 }}>Sustainable profitability</div>
        <div style={{ fontSize: 14, lineHeight: 1.35, marginTop: 8, color: "#FFF1E8" }}>Indicative S$213,000 a year,<br />mainly from cross-selling</div>
      </div>

      {/* one-line recommendation */}
      <div className={sans} style={{ ...abs(L0, 608, R0 - L0, 32), background: T.white, border: `1px solid ${T.line}`, borderLeft: `5px solid ${T.orange}`, borderRadius: 10, boxSizing: "border-box", padding: "0 20px", display: "flex", alignItems: "center", gap: 16, fontSize: 15 }}>
        <Label>Recommendation</Label>
        <span>Start with a controlled pilot; scale only when data quality, business and responsible-AI criteria are met.</span>
      </div>
    </Frame>
  );
}

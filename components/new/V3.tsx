"use client";

/**
 * Slides 12-13, visual redesign.
 * 12: one Capture–Curate–Consume architecture diagram (five layers, two gates, feedback loop, governance underneath) with the
 *     field-level lineage of Daniel's card recommendation drawn into it as an orange thread.
 * 13: the course's five-phase, 15-step DQ lifecycle as the dominant framework, one consent requirement worked from business
 *     rule to measurement, and preventive controls set against DQ thresholds. Sources: report Sections 06-07, Lecture 9.
 */
import type { ReactNode } from "react";
import { BookOpen, BrainCircuit, Database, Gauge, Landmark, Layers, Lock, RotateCcw, Search, Send, Settings, ShieldCheck, UserCheck, type LucideIcon } from "lucide-react";
import { Frame, Label, T, abs, type NewProps } from "./ui";
import { DanielFace } from "./V2";
import { TOP } from "./ReportUI";

const sans = "font-sans";
const serif = "font-serif";

/* ------------------------------------------------------------------ slide 12: architecture, flow and lineage */

const LAYERS: { n: number; name: string; icon: LucideIcon; items: ReactNode[] }[] = [
  { n: 1, name: "Data sources", icon: Database, items: ["Core banking, cards", "CIF with MyInfo", "Consent records", "App events", "Reference data"] },
  { n: 2, name: "Data acquisition", icon: Layers, items: ["Batch and APIs", "Streaming and CDC", "NRIC/FIN tokenised"] },
  { n: 3, name: "Integration and preparation", icon: Settings, items: ["Cleanse and standardise", "One Customer ID: Customer 360", "Mappings and features"] },
  { n: 4, name: "Decide", icon: BrainCircuit, items: [<b key="nba" style={{ color: T.deep }}>NBA engine</b>, "Eligibility screen", "Approved rules", "Propensity scoring", "Arbitration"] },
  { n: 5, name: "Deliver", icon: Send, items: ["Personalised offer", "Decision logged", "Response captured", "Exception review"] },
];

/** Daniel's illustrative customer journey, drawn into the architecture: each step sits in the layer where it happens. */
const NODES: { layer: number; h: string; sub: string; out?: boolean }[] = [
  { layer: 0, h: "Amount, currency, MCC", sub: "JPY airline, MCC 4511" },
  { layer: 1, h: "Acquisition", sub: "then Gate 1 validation" },
  { layer: 2, h: "FX conversion, MCC mapping", sub: "via RD01" },
  { layer: 2, h: "90-day travel spending", sub: "Feature store" },
  { layer: 3, h: "Eligibility, scoring and arbitration", sub: "Propensity: card vs Mari Invest" },
  { layer: 4, h: "Personalised Mari Credit Card offer", sub: "for Daniel", out: true },
];

const FOUNDATION: { t: string; icon: LucideIcon }[] = [
  { t: "Data governance", icon: Landmark },
  { t: "Metadata management", icon: BookOpen },
  { t: "Data quality controls", icon: Gauge },
  { t: "Security and access", icon: Lock },
  { t: "Auditability and monitoring", icon: Search },
];

const NEUTRAL = "#B3A69B";
const L = 58; // content left, snapped to a whole pixel
const R = 1222; // content right, snapped
const HEAD = 8; // arrowhead length

export function S12(p: NewProps) {
  // columns: normal gap between layers, a wider gap where a gate pillar sits (after layers 2 and 4)
  const g = 18;
  const G = 104;
  const units = [1, 1.05, 1.8, 1, 1];
  const u = (R - L - 2 * g - 2 * G) / units.reduce((a, b) => a + b, 0);
  const cx: number[] = [];
  const cw: number[] = [];
  let x = L;
  units.forEach((k, i) => {
    cx.push(x);
    const w = i === units.length - 1 ? R - x : Math.round(k * u);
    cw.push(w);
    x += w + (i === 1 || i === 3 ? G : g);
  });
  const pw = 78; // gate pillar width
  const gateX = [cx[1] + cw[1] + G / 2, cx[3] + cw[3] + G / 2];

  const yIntro = TOP + 12; // Daniel introduces the journey
  const yBand = yIntro + 46;
  const yCol = yBand + 32;
  const yColB = yCol + 292;
  const yFlow = yCol + 27; // flow arrows, level with the layer names
  const nh = 70;
  const yNode = yColB - 14 - nh;
  const yThread = yNode + nh / 2;
  const yFb = yColB + 18;
  const yGov = yFb + 22;

  const nodes = NODES.map((nd, i) => {
    const pad = 14;
    const ng = 18;
    const inLayer = NODES.filter((o) => o.layer === nd.layer);
    const k = inLayer.indexOf(nd);
    const slotW = Math.floor((cw[nd.layer] - 2 * pad - (inLayer.length - 1) * ng) / inLayer.length);
    return { ...nd, i, x: cx[nd.layer] + pad + k * (slotW + ng), w: slotW };
  });

  const bands: [string, number, number][] = [
    ["Capture", cx[0], cx[1] + cw[1]],
    ["Curate", cx[2], cx[2] + cw[2]],
    ["Consume", cx[3], cx[4] + cw[4]],
  ];

  const fr = 10;
  const xR = Math.round(cx[4] + cw[4] / 2);
  const xL = Math.round(cx[0] + cw[0] / 2);
  const shadow = "0 1px 2px rgba(60,30,10,0.04), 0 6px 16px rgba(60,30,10,0.05)";

  return (
    <Frame p={p}>
      {/* the illustrative customer journey, introduced once; its orange path runs along the foot of the architecture */}
      <div className={sans} style={{ ...abs(L, yIntro, 640, 36), display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ borderRadius: 999, boxShadow: "0 0 0 2px #FFFFFF, 0 0 0 3.5px #FFB98F", flexShrink: 0 }}>
          <DanielFace size={34} />
        </span>
        <div style={{ lineHeight: 1.25 }}>
          <div style={{ fontSize: 13.5, fontWeight: 700, color: T.deep }}>Illustrative customer journey</div>
          <div style={{ fontSize: 12.5, color: T.muted }}>From Daniel’s transaction to his personalised recommendation</div>
        </div>
        <span style={{ marginLeft: 14, display: "inline-flex", alignItems: "center", gap: 7, fontSize: 12, color: T.muted, whiteSpace: "nowrap", borderLeft: "1px solid #EADDD2", paddingLeft: 14 }}>
          <svg width="34" height="12" aria-hidden style={{ flexShrink: 0 }}>
            <line x1="0" y1="6" x2="25" y2="6" stroke={T.orange} strokeWidth="2.5" />
            <path d="M25 1.5 L34 6 L25 10.5 Z" fill={T.orange} />
          </svg>
          follow the orange path below
        </span>
      </div>
      <div className={sans} style={{ ...abs(R - 360, yIntro + 10, 360, 16), textAlign: "right", fontSize: 12.5, color: T.muted }}>Conceptual architecture, illustrative application</div>

      {/* Capture · Curate · Consume */}
      {bands.map(([name, a, b]) => (
        <div key={name} style={{ ...abs(a, yBand, b - a, 24), background: "#FFEFE4", borderRadius: 7, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Label>{name}</Label>
        </div>
      ))}

      {/* layer columns: icon, numbered name, concise contents */}
      {LAYERS.map((l, i) => {
        const Icon = l.icon;
        return (
          <div key={l.n} className={sans} style={{ ...abs(cx[i], yCol, cw[i], yColB - yCol), background: "#FBF7F3", borderRadius: 14, border: "1px solid #F1E7DE" }}>
            <div style={{ ...abs(14, 14, cw[i] - 28), display: "flex", alignItems: "center", gap: 9 }}>
              <span style={{ width: 30, height: 30, borderRadius: 9, background: "#FFE9DA", color: T.orange, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon size={17} strokeWidth={1.9} />
              </span>
              <span className={serif} style={{ fontSize: 17, lineHeight: 1.12, color: T.ink }}>
                <span style={{ color: T.orange }}>{l.n}</span> {l.name}
              </span>
            </div>
            <div style={{ ...abs(14, 64, cw[i] - 28), fontSize: 13.5, lineHeight: "20px", color: T.ink }}>
              {l.items.map((it, j) => (
                <div key={j}>{it}</div>
              ))}
            </div>
          </div>
        );
      })}

      {/* the two control gates: tall orange pillars between the layers they guard */}
      {[
        { n: 1, icon: ShieldCheck, t: "Incoming data quality validation" },
        { n: 2, icon: UserCheck, t: "Final eligibility and current consent, before dispatch" },
      ].map((gt, k) => {
        const Icon = gt.icon;
        return (
          <div key={gt.n} className={sans} style={{ ...abs(gateX[k] - pw / 2, yCol, pw, yColB - yCol), borderRadius: 16, background: `linear-gradient(180deg, #FF8233 0%, ${T.orange} 55%, #F25A00 100%)`, boxShadow: "0 10px 24px rgba(255,97,0,0.28)", color: T.white, display: "flex", flexDirection: "column", alignItems: "center", padding: "16px 7px 0", boxSizing: "border-box", textAlign: "center" }}>
            <span style={{ width: 36, height: 36, borderRadius: 999, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Icon size={19} strokeWidth={2.1} />
            </span>
            <div style={{ marginTop: 10, fontSize: 14.5, fontWeight: 800, letterSpacing: "0.06em" }}>GATE {gt.n}</div>
            <div style={{ width: 22, height: 2, borderRadius: 1, background: "rgba(255,255,255,0.7)", margin: "8px 0" }} />
            <div style={{ fontSize: 11.5, lineHeight: 1.3, fontWeight: 600 }}>{gt.t}</div>
          </div>
        );
      })}

      {/* connectors: flow arrows, the lineage thread, the feedback return */}
      <svg width="1280" height="720" style={{ ...abs(0, 0, 1280, 720), pointerEvents: "none" }} aria-hidden>
        <g fill="none" stroke={NEUTRAL} strokeWidth={2} strokeLinecap="round">
          {[0, 2].map((i) => (
            <line key={i} x1={cx[i] + cw[i] + 2} y1={yFlow} x2={cx[i + 1] - HEAD - 2} y2={yFlow} />
          ))}
          {[1, 3].map((i, k) => (
            <g key={i}>
              <line x1={cx[i] + cw[i] + 2} y1={yFlow} x2={gateX[k] - pw / 2 - HEAD - 2} y2={yFlow} />
              <line x1={gateX[k] + pw / 2 + 2} y1={yFlow} x2={cx[i + 1] - HEAD - 2} y2={yFlow} />
            </g>
          ))}
          <path d={`M ${xR} ${yColB + 2} V ${yFb - fr} Q ${xR} ${yFb} ${xR - fr} ${yFb} H ${xL + fr} Q ${xL} ${yFb} ${xL} ${yFb - fr} V ${yColB + HEAD + 2}`} />
        </g>
        {/* flow arrowheads */}
        {[cx[1], gateX[0] - pw / 2, cx[2], cx[3], gateX[1] - pw / 2, cx[4]].map((tx, k) => (
          <path key={k} d={`M ${tx - HEAD - 2} ${yFlow - 4} L ${tx - 2} ${yFlow} L ${tx - HEAD - 2} ${yFlow + 4} Z`} fill={NEUTRAL} />
        ))}
        <path d={`M ${xL - 4} ${yColB + HEAD + 2} L ${xL} ${yColB + 2} L ${xL + 4} ${yColB + HEAD + 2} Z`} fill={NEUTRAL} />
        {/* the customer journey: one continuous orange path behind the steps, through both gates */}
        <line x1={nodes[0].x + nodes[0].w / 2} y1={yThread} x2={nodes[5].x + nodes[5].w / 2} y2={yThread} stroke={T.orange} strokeWidth={2.5} />
        {nodes.slice(1).map((n) => (
          <path key={n.i} d={`M ${n.x - HEAD - 1} ${yThread - 4.5} L ${n.x - 1} ${yThread} L ${n.x - HEAD - 1} ${yThread + 4.5} Z`} fill={T.orange} />
        ))}
        {/* the journey passes each gate's check */}
        {gateX.map((gx) => (
          <g key={gx}>
            <circle cx={gx} cy={yThread} r={11} fill={T.white} />
            <path d={`M ${gx - 5} ${yThread} l 3.5 3.5 l 6.5 -7`} fill="none" stroke={T.orange} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
          </g>
        ))}
      </svg>

      {/* customer journey steps */}
      {nodes.map((n) => (
        <div key={n.i} className={sans} style={{ ...abs(n.x, yNode, n.w, nh), background: n.out ? `linear-gradient(180deg, #FF7A26 0%, ${T.orange} 100%)` : T.white, border: n.out ? "none" : "1.5px solid #FFB98F", borderRadius: 10, boxSizing: "border-box", padding: "7px 10px", display: "flex", flexDirection: "column", justifyContent: "center", boxShadow: n.out ? "0 6px 16px rgba(255,97,0,0.28)" : shadow }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, lineHeight: 1.2, color: n.out ? T.white : T.ink }}>{n.h}</div>
          <div style={{ fontSize: 11.5, lineHeight: 1.2, marginTop: 2, color: n.out ? "#FFE9DA" : T.muted }}>{n.sub}</div>
        </div>
      ))}

      {/* feedback label */}
      <div className={sans} style={{ ...abs(L, yFb - 10, R - L, 20), display: "flex", justifyContent: "center", pointerEvents: "none" }}>
        <span style={{ background: T.white, padding: "0 12px", fontSize: 13, color: T.ink, display: "flex", alignItems: "center", gap: 7 }}>
          <RotateCcw size={13} color={T.deep} />
          <b style={{ color: T.deep }}>Feedback</b> responses captured and validated before any controlled model retraining
        </span>
      </div>

      {/* governed throughout: a light foundation beneath the whole architecture */}
      <div className={sans} style={{ ...abs(L, yGov, R - L, 42), background: "#FBF4EE", borderRadius: 12, border: "1px solid #F3E3D6", display: "flex", alignItems: "center", padding: "0 18px", boxSizing: "border-box" }}>
        <Label style={{ whiteSpace: "nowrap", marginRight: 22 }}>Governed throughout</Label>
        <div style={{ flex: 1, display: "flex", justifyContent: "space-between" }}>
          {FOUNDATION.map(({ t, icon: Icon }) => (
            <span key={t} style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 13.5, color: T.ink, whiteSpace: "nowrap" }}>
              <Icon size={15} strokeWidth={1.9} color={T.orange} />
              {t}
            </span>
          ))}
        </div>
      </div>
    </Frame>
  );
}

/** One arrowhead style for every connector: the line stops HEAD px short of its target and the tip lands on the edge. */
function Heads({ ns }: { ns: string }) {
  return (
    <defs>
      {[
        [`${ns}n`, NEUTRAL],
        [`${ns}o`, T.orange],
      ].map(([id, c]) => (
        <marker key={id} id={id} viewBox="0 0 9 8" refX="0" refY="4" markerWidth="9" markerHeight="8" markerUnits="userSpaceOnUse" orient="auto">
          <path d="M0 0 L9 4 L0 8 Z" fill={c} />
        </marker>
      ))}
    </defs>
  );
}

/* ------------------------------------------------------------------ slide 13: the DQ lifecycle */

const PH: { n: number; name: string; steps: [number, string][]; w: number }[] = [
  { n: 1, name: "Define & Govern", w: 240, steps: [[1, "Identify CDEs"], [2, "Assign data ownership"], [3, "Determine business rules"], [4, "Determine thresholds"]] },
  { n: 2, name: "Discover & Design", w: 262, steps: [[5, "Perform profiling"], [6, "Classify data"], [7, "Determine patterns and outliers"], [8, "Design technical rules"]] },
  { n: 3, name: "Controls", w: 168, steps: [[9, "Implement preventive and detective controls"]] },
  { n: 4, name: "Assess & Report", w: 250, steps: [[10, "Measure"], [11, "Perform root cause analysis"], [12, "Perform impact assessment"], [13, "Report"]] },
  { n: 5, name: "Remediate & Sustain", w: 0, steps: [[14, "Remediate"], [15, "Continuous monitoring"]] },
];

/** Steps the lower half demonstrates: implementing a preventive control (9) and measuring against a threshold (10). */
const LIT = new Set([9, 10]);

/** R8, income completeness for the credit-offer population: the proposed green and red thresholds (report Table 7). */
const INCOME = { green: 99.5, red: 98 };
const pos = (v: number) => ((v - 96) / 4) * 100; // the threshold scale runs from 96% to 100%

const DIMS: [string, number][] = [
  ["Accuracy", 11],
  ["Completeness", 5],
  ["Consistency", 5],
  ["Conformity", 4],
  ["Timeliness", 4],
  ["Uniqueness", 3],
  ["Coverage", 1],
];

function Num({ n, lit, size = 24 }: { n: number; lit: boolean; size?: number }) {
  return (
    <span
      className={sans}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: size,
        height: size,
        borderRadius: "50%",
        flexShrink: 0,
        fontSize: 12.5,
        fontWeight: 700,
        border: `1.5px solid ${T.orange}`,
        background: lit ? T.orange : T.white,
        color: lit ? T.white : T.deep,
        boxSizing: "border-box",
      }}
    >
      {n}
    </span>
  );
}

export function S13(p: NewProps) {
  // five identical chevrons: same width, height and point depth; each nests into the next with an even 6 px gap
  const notch = 14;
  const gap = 6;
  const W = Math.floor((R - L + 4 * notch - 4 * gap) / 5); // 239
  const pitch = W - notch + gap;
  const px = PH.map((_, i) => L + i * pitch);
  const colW = pitch - 6; // step column under each chevron

  const yPh = 172; // below a two-line headline
  const hPh = 42;
  const ySt = yPh + hPh + 10;
  const rh = 27;
  const stepsH = 4 * rh + 10; // one step wraps to two lines in phase 2
  const yLoop = ySt + stepsH + 10;
  const yLow = yLoop + 24; // lower half headings
  const yCard = yLow + 24;
  const hCard = 640 - yCard;
  const bw = 400; // rules chart
  const rx = L + bw + 22;
  const hw = (R - rx - 16) / 2;
  const shadow = "0 1px 2px rgba(60,30,10,0.04), 0 8px 20px rgba(60,30,10,0.06)";

  const chev = (a: number) => {
    const b = a + W;
    const t = yPh;
    const btm = yPh + hPh;
    const m = yPh + hPh / 2;
    return `${a},${t} ${b - notch},${t} ${b},${m} ${b - notch},${btm} ${a},${btm} ${a + notch},${m}`;
  };

  // continuous lifecycle: from step 15 back round to step 4 (end of phase 1), one path with equal 8 px corners
  const numC = (i: number) => px[i] + 4 + 11; // centre of the step-number circles in phase i
  const xR = numC(4);
  const xL = numC(0);
  const yFrom = ySt + rh + 22; // bottom of step 15's circle
  const yTo = ySt + 3 * rh + 22; // bottom of step 4's circle
  const r = 8;

  return (
    <Frame p={p}>
      <svg width="1280" height="720" style={{ ...abs(0, 0, 1280, 720), pointerEvents: "none" }} aria-hidden>
        <Heads ns="v3b" />
        {/* phase chevrons */}
        {PH.map((ph, i) => (
          <polygon key={ph.n} points={chev(px[i])} fill={T.peach} />
        ))}
        {/* continuous lifecycle return */}
        <path
          d={`M ${xR} ${yFrom} V ${yLoop - r} Q ${xR} ${yLoop} ${xR - r} ${yLoop} H ${xL + r} Q ${xL} ${yLoop} ${xL} ${yLoop - r} V ${yTo + HEAD}`}
          fill="none"
          stroke={T.orange}
          strokeWidth="2"
          markerEnd="url(#v3bo)"
        />
      </svg>
      {PH.map((ph, i) => (
        <div
          key={ph.n}
          className={serif}
          style={{ ...abs(px[i] + notch, yPh, W - 2 * notch, hPh), display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, color: T.ink, whiteSpace: "nowrap" }}
        >
          <span style={{ color: T.deep, marginRight: 7 }}>{ph.n}</span>
          {ph.name}
        </div>
      ))}

      {/* the 15 steps */}
      {PH.map((ph, i) => (
        <div key={ph.n} className={sans} style={{ ...abs(px[i] + 4, ySt, colW) }}>
          {ph.steps.map(([n, name]) => {
            const lit = LIT.has(n);
            return (
              <div key={n} style={{ display: "flex", alignItems: "flex-start", gap: 9, minHeight: rh, fontSize: 15, lineHeight: "20px", color: T.ink, fontWeight: lit ? 700 : 400 }}>
                <Num n={n} lit={lit} size={22} />
                <span style={{ paddingTop: 1 }}>{name}</span>
              </div>
            );
          })}
        </div>
      ))}

      {/* loop label */}
      <div className={sans} style={{ ...abs(L, yLoop - 11, R - L, 22), display: "flex", justifyContent: "center" }}>
        <span style={{ background: T.white, padding: "0 12px", fontSize: 14, fontWeight: 700, color: T.deep, display: "flex", alignItems: "center", gap: 7 }}>
          <RotateCcw size={14} /> A continuous data quality lifecycle
        </span>
      </div>

      {/* ---------- lower half: the lifecycle applied ---------- */}
      <Label style={{ position: "absolute", left: L, top: yLow }}>Application across our CDEs</Label>
      <Label style={{ position: "absolute", left: rx, top: yLow }}>Data control vs DQ threshold · the income example</Label>

      {/* 33 proposed rules across seven dimensions */}
      <div className={sans} style={{ ...abs(L, yCard, bw, hCard), background: T.white, border: "1px solid #EFE6DE", borderRadius: 14, boxShadow: shadow, boxSizing: "border-box", padding: "14px 18px", display: "flex", flexDirection: "column" }}>
        <div className={serif} style={{ fontSize: 17, lineHeight: 1.15 }}>
          <span style={{ color: T.deep }}>33 proposed rules</span> across seven dimensions
        </div>
        <div style={{ marginTop: 8, display: "flex", flexDirection: "column", gap: 2 }}>
          {DIMS.map(([d, n], i) => (
            <div key={d} style={{ display: "flex", alignItems: "center", gap: 10, height: 18 }}>
              <span style={{ width: 92, fontSize: 12.5, fontWeight: 600 }}>{d}</span>
              <span style={{ height: 13, width: `${(n / DIMS[0][1]) * (bw - 170)}px`, background: i === 0 ? T.orange : "#FFB98F", borderRadius: "0 5px 5px 0" }} />
              <span className={serif} style={{ fontSize: 15, lineHeight: 1, color: T.deep }}>{n}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: "auto", paddingTop: 7, borderTop: "1px solid #F1E7DE", fontSize: 12, lineHeight: 1.3 }}>
          <b>Covering all 24 CDEs.</b> Accuracy has the most rules because many Tier 1 decisions rest on checking a value against its evidence.
        </div>
      </div>

      {/* record level: one record withheld at Gate 2 (the pillar from the architecture slide) */}
      <div className={sans} style={{ ...abs(rx, yCard, hw, hCard), background: T.white, border: "1px solid #EFE6DE", borderTop: `3px solid ${T.ink}`, borderRadius: 14, boxShadow: shadow, boxSizing: "border-box", padding: "12px 16px", display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.deep }}>Record level · preventive control</div>
        <div className={serif} style={{ marginTop: 3, fontSize: 17, lineHeight: 1.15 }}>Withhold the offer</div>
        <div style={{ position: "relative", flex: 1, marginTop: 6 }}>
          <div style={{ position: "absolute", left: 0, right: 0, top: 50, height: 2, background: "#E7DCD2" }} />
          <div style={{ position: "absolute", left: 0, top: 28, width: 118, height: 46, boxSizing: "border-box", borderRadius: 8, padding: "5px 8px", fontSize: 11.5, lineHeight: 1.3, border: `1.5px solid ${T.red.edge}`, background: T.red.bg, whiteSpace: "nowrap" }}>
            <b>Customer record</b>
            <br />
            Income: not on file
          </div>
          <div style={{ position: "absolute", left: (hw - 32) / 2 - 20, top: 0, width: 46, height: 102, borderRadius: 12, background: `linear-gradient(180deg, #FF8233 0%, ${T.orange} 55%, #F25A00 100%)`, boxShadow: "0 8px 18px rgba(255,97,0,0.28)", color: T.white, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 12, boxSizing: "border-box" }}>
            <span style={{ width: 26, height: 26, borderRadius: 999, background: "rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <UserCheck size={14} strokeWidth={2.2} />
            </span>
            <span style={{ marginTop: 7, fontSize: 10.5, fontWeight: 800, letterSpacing: "0.06em" }}>GATE 2</span>
          </div>
          <div style={{ position: "absolute", right: 0, top: 28, width: 82, height: 46, boxSizing: "border-box", border: `1.5px dashed ${T.muted}`, borderRadius: 8, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 600, lineHeight: 1.25, color: T.muted, background: T.white }}>
            <span>Credit offer</span>
            <span style={{ fontWeight: 700, color: T.red.text }}>not sent</span>
          </div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 112, fontSize: 12.5, lineHeight: 1.35, color: T.ink }}>Held back for this customer only, where required income data is unavailable</div>
        </div>
        <div style={{ fontSize: 12.5, fontWeight: 700, color: T.deep }}>Answers: is this record safe to use?</div>
      </div>

      {/* population level: income completeness against the proposed thresholds */}
      <div className={sans} style={{ ...abs(rx + hw + 16, yCard, hw, hCard), background: "#FFF6F0", border: "1px solid #FBE2D2", borderTop: `3px solid ${T.orange}`, borderRadius: 14, boxSizing: "border-box", padding: "12px 16px", display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.deep }}>Population level · DQ threshold</div>
        <div className={serif} style={{ marginTop: 3, fontSize: 17, lineHeight: 1.15 }}>Assess income completeness</div>
        <div style={{ position: "relative", flex: 1, marginTop: 6 }}>
          <div style={{ position: "absolute", left: 0, top: 4, fontSize: 12, color: T.muted }}>Share of the credit-offer population with income on file</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 30, height: 22, borderRadius: 11, overflow: "hidden", display: "flex", border: "1px solid #EADDD2", boxSizing: "border-box" }}>
            {(
              [
                ["Red", pos(INCOME.red), T.red],
                ["Amber", pos(INCOME.green) - pos(INCOME.red), T.amber],
                ["Green", 100 - pos(INCOME.green), T.green],
              ] as [string, number, { text: string; bg: string; edge: string }][]
            ).map(([name, w, c]) => (
              <div key={name} style={{ width: `${w}%`, background: c.bg, color: c.text, fontSize: 11.5, fontWeight: 700, lineHeight: "20px", textAlign: "center" }}>{name}</div>
            ))}
          </div>
          {[INCOME.red, INCOME.green].map((v) => (
            <div key={v} style={{ position: "absolute", left: `${pos(v)}%`, top: 56, transform: "translateX(-50%)", fontSize: 11.5, fontWeight: 700, color: T.ink, whiteSpace: "nowrap" }}>{v}%</div>
          ))}
          <div style={{ position: "absolute", left: 0, right: 0, top: 112, fontSize: 12.5, lineHeight: 1.35, color: T.ink }}>Below the red line, the data owner is alerted and remediation is triggered</div>
        </div>
        <div style={{ fontSize: 12.5, fontWeight: 700, color: T.deep }}>Answers: is the data good enough?</div>
      </div>
    </Frame>
  );
}

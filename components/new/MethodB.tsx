"use client";

/**
 * Slides 12-13 (Steps 5-6). 12: the proposed Capture–Curate–Consume architecture as a data flow, with one field-level
 * lineage example (Daniel's card recommendation) drawn separately. 13: the course's five-phase, 15-step DQ lifecycle at a
 * glance, with one consent requirement worked from business rule to measurement. Sources: report Sections 06 and 07
 * (Figure 2, the illustrative end-to-end flow, Figure 4, Figure 6) and Lecture 9's DQ lifecycle recap. No results here.
 */
import type { ReactNode } from "react";
import {
  ArrowRight,
  BarChart3,
  ClipboardList,
  Code,
  Crosshair,
  Database,
  FileCheck,
  Filter,
  Gauge,
  Layers,
  Cpu,
  Presentation,
  RotateCcw,
  ScatterChart,
  Search,
  Send,
  Shuffle,
  ShieldCheck,
  SlidersHorizontal,
  TrendingUp,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { useDeckNav } from "@/components/deck/Journey";
import { Card, Frame, Gate, InsightBar, Label, T, X0, CW, abs, type NewProps } from "./ui";
import { TOP } from "./ReportUI";

const sans = "font-sans";
const serif = "font-serif";

/** Small clickable "Slide N →" link. */
function GoChip({ id, children }: { id: string; children?: ReactNode }) {
  const { goId, numOf } = useDeckNav();
  const n = numOf(id);
  return (
    <button
      type="button"
      onClick={() => goId(id)}
      className={sans}
      style={{
        all: "unset",
        cursor: "pointer",
        fontSize: 12.5,
        fontWeight: 700,
        color: T.deep,
        whiteSpace: "nowrap",
      }}
    >
      {children ?? (n ? `Slide ${n}` : "")} →
    </button>
  );
}

/* ------------------------------------------------------------------ slide 12: architecture, flow and lineage */

const LAYERS: { icon: ReactNode; name: string; verb: string; text: string }[] = [
  {
    icon: <Database size={17} color={T.deep} />,
    name: "Data sources",
    verb: "Collect",
    text: "Core banking, card platform, CIF with MyInfo, consent, app events, reference data",
  },
  {
    icon: <Filter size={17} color={T.deep} />,
    name: "Data acquisition",
    verb: "Acquire",
    text: "Batch, APIs, streaming and CDC; format and valid-value checks; NRIC/FIN tokenised",
  },
  {
    icon: <Shuffle size={17} color={T.deep} />,
    name: "Integration and preparation",
    verb: "Integrate · transform",
    text: "Cleanse, match to one Customer ID (Customer 360); SGD, mappings, features",
  },
  {
    icon: <Cpu size={17} color={T.deep} />,
    name: "Decide",
    verb: "Consume",
    text: "NBA engine: eligibility screen, approved rules, propensity scoring, arbitration",
  },
  {
    icon: <Send size={17} color={T.deep} />,
    name: "Deliver",
    verb: "Consume",
    text: "Personalised offers; decision, rule version and response logged; exceptions reviewed",
  },
];

const LINEAGE: {
  tag: string;
  layer: string;
  h: string;
  sub: string;
  dan: string;
  out?: boolean;
}[] = [
  {
    tag: "Origin",
    layer: "1",
    h: "Amount, currency and MCC",
    sub: "Card platform, golden source (C16–C18)",
    dan: "JPY airline payment, MCC 4511",
  },
  {
    tag: "Transformation",
    layer: "3",
    h: "FX conversion and MCC mapping",
    sub: "Approved FX rates; MCC-to-category map (RD01)",
    dan: "SGD amount; MCC 4511 → travel",
  },
  {
    tag: "Derived feature",
    layer: "3",
    h: "90-day travel spending share",
    sub: "Held in the NBA feature store",
    dan: "His travel share is updated",
  },
  {
    tag: "Model output",
    layer: "4",
    h: "Propensity score",
    sub: "Ranks the card against other offers",
    dan: "Card weighed against Mari Invest",
  },
  {
    tag: "Decision",
    layer: "4–5",
    h: "Eligible Mari Credit Card recommendation",
    sub: "Gate 2 rechecks at dispatch",
    dan: "Invited to the no-FX-fee card",
    out: true,
  },
];

export function ArchLineage(p: NewProps) {
  // five layer cards; a wider gap after card 2 (Gate 1) and after card 4 (Gate 2)
  const gN = 24;
  const gG = 50;
  const lw = (CW - 2 * gN - 2 * gG) / 5;
  const xs: number[] = [];
  let x = X0;
  for (let i = 0; i < 5; i++) {
    xs.push(x);
    x += lw + (i === 1 || i === 3 ? gG : gN);
  }
  const yL = TOP; // flow label
  const yS = yL + 20; // stage bands
  const yC = yS + 30; // layer cards
  const ch = 108;
  const yF = yC + ch + 4; // feedback loop
  const yG = yF + 32; // governance band
  const yN = yG + 42; // lineage label
  const ny = yN + 22; // lineage nodes
  const nh = 162;
  const pw = 262; // Step 6 panel
  const nw = CW - pw - 18;
  const ag = 22;
  const bw = (nw - 4 * ag) / 5;
  const cx = (i: number) => xs[i] + lw / 2;
  return (
    <Frame p={p}>
      {/* 1 · data flow */}
      <div
        style={{
          ...abs(X0, yL, CW, 16),
          display: "flex",
          alignItems: "baseline",
          gap: 10,
        }}
      >
        <Label style={{ whiteSpace: "nowrap" }}>Data flow</Label>
        <span className={sans} style={{ fontSize: 13, color: T.muted }}>
          How data moves between the five layers, from collection to the customer
        </span>
        <span className={sans} style={{ marginLeft: "auto", fontSize: 12.5, color: T.ink }}>
          <b style={{ color: T.deep }}>Gate 1</b> incoming DQ validation · <b style={{ color: T.deep }}>Gate 2</b> eligibility and current consent, just before dispatch
        </span>
      </div>
      {(
        [
          ["Capture", 0, 1],
          ["Curate", 2, 2],
          ["Consume", 3, 4],
        ] as [string, number, number][]
      ).map(([t, a, b]) => (
        <div
          key={t}
          className={sans}
          style={{
            ...abs(xs[a], yS, xs[b] + lw - xs[a], 24),
            background: T.peach,
            borderRadius: 7,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: T.deep,
          }}
        >
          {t}
        </div>
      ))}
      {LAYERS.map((l, i) => (
        <Card
          key={l.name}
          tone="cream"
          style={{
            ...abs(xs[i], yC, lw, ch),
            padding: "9px 12px",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <span
              style={{
                width: 30,
                height: 30,
                borderRadius: "50%",
                background: T.white,
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {l.icon}
            </span>
            <div className={serif} style={{ fontSize: 15.5, lineHeight: 1.08 }}>
              <span style={{ color: T.orange }}>{i + 1}</span> {l.name}
            </div>
          </div>
          <div className={sans} style={{ fontSize: 12.5, lineHeight: 1.3, marginTop: 7 }}>
            {l.text}
          </div>
        </Card>
      ))}
      {/* arrows and the two gates between layers */}
      {[0, 1, 2, 3].map((i) => {
        const gx = xs[i] + lw;
        const gw = xs[i + 1] - gx;
        const gate = i === 1 ? 1 : i === 3 ? 2 : 0;
        return (
          <div
            key={i}
            style={{
              ...abs(gx, yC, gw, ch),
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 3,
            }}
          >
            {gate ? (
              <>
                <Gate n={gate as 1 | 2} size={24} />
                <span
                  className={sans}
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: T.deep,
                    lineHeight: 1,
                  }}
                >
                  Gate {gate}
                </span>
              </>
            ) : (
              <ArrowRight size={16} color={T.orange} strokeWidth={2.5} />
            )}
          </div>
        );
      })}
      {/* feedback loop: Deliver back to sources */}
      <div
        style={{
          ...abs(cx(0), yF, cx(4) - cx(0), 14),
          borderLeft: `1.5px solid ${T.orange}`,
          borderRight: `1.5px solid ${T.orange}`,
          borderBottom: `1.5px solid ${T.orange}`,
          borderRadius: "0 0 10px 10px",
          boxSizing: "border-box",
        }}
      />
      <div
        style={{
          ...abs(cx(0) - 5, yF - 6, 0, 0),
          borderLeft: "5px solid transparent",
          borderRight: "5px solid transparent",
          borderBottom: `7px solid ${T.orange}`,
        }}
      />
      <div
        className={sans}
        style={{
          ...abs(cx(0) + 40, yF + 4, cx(4) - cx(0) - 80, 20),
          display: "flex",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            background: T.white,
            padding: "0 10px",
            fontSize: 12.5,
            lineHeight: "20px",
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <RotateCcw size={13} color={T.deep} strokeWidth={2.4} />
          <b style={{ color: T.deep }}>Feedback:</b> responses return to Capture and are validated before any controlled model retraining
        </span>
      </div>
      {/* governed throughout, thin */}
      <div
        className={sans}
        style={{
          ...abs(X0, yG, CW, 28),
          border: `1.5px dashed ${T.muted}`,
          borderRadius: 8,
          boxSizing: "border-box",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 16px",
          fontSize: 12.5,
        }}
      >
        <span
          style={{
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: T.deep,
            whiteSpace: "nowrap",
          }}
        >
          Governed throughout
        </span>
        {["Data governance", "Metadata management", "Data quality controls", "Security and authorised access", "Auditability and monitoring"].map((g) => (
          <span key={g} style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
            <ShieldCheck size={13} color={T.orange} /> {g}
          </span>
        ))}
      </div>

      {/* 2 · data lineage of one output */}
      <div
        style={{
          ...abs(X0, yN, nw, 16),
          display: "flex",
          alignItems: "baseline",
          gap: 10,
        }}
      >
        <Label style={{ whiteSpace: "nowrap" }}>Data lineage · one output</Label>
        <span className={sans} style={{ fontSize: 13, color: T.muted }}>
          Origin, transformations and derived features behind Daniel’s card recommendation (simplified)
        </span>
      </div>
      {LINEAGE.map((n, i) => {
        const bx = X0 + i * (bw + ag);
        return (
          <div key={n.h}>
            <div
              className={sans}
              style={{
                ...abs(bx, ny, bw, nh),
                borderRadius: 10,
                boxSizing: "border-box",
                background: n.out ? T.peach : T.white,
                border: n.tag === "Transformation" || n.tag === "Derived feature" ? `1.5px dashed ${T.orange}` : `1.5px solid ${n.out ? T.orange : T.line}`,
                padding: "8px 10px",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                    color: T.deep,
                  }}
                >
                  {n.tag}
                </span>
                <span
                  title="Architecture layer"
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: T.white,
                    background: T.orange,
                    borderRadius: 999,
                    padding: "0 6px",
                    lineHeight: "17px",
                    whiteSpace: "nowrap",
                  }}
                >
                  L{n.layer}
                </span>
              </div>
              <div
                style={{
                  fontSize: 13.5,
                  fontWeight: 700,
                  lineHeight: 1.18,
                  marginTop: 5,
                }}
              >
                {n.h}
              </div>
              <div
                style={{
                  fontSize: 12,
                  lineHeight: 1.25,
                  color: T.muted,
                  marginTop: 3,
                }}
              >
                {n.sub}
              </div>
              <div
                style={{
                  marginTop: "auto",
                  fontSize: 12,
                  lineHeight: 1.25,
                  fontWeight: 600,
                  borderTop: `1px solid ${n.out ? "#FFD2B8" : T.line}`,
                  paddingTop: 4,
                }}
              >
                <span style={{ color: T.deep }}>Daniel:</span> {n.dan}
              </div>
            </div>
            {i < 4 && (
              <div
                style={{
                  ...abs(bx + bw, ny, ag, nh),
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ArrowRight size={16} color={T.orange} strokeWidth={2.5} />
              </div>
            )}
          </div>
        );
      })}

      {/* feeds Step 6 */}
      <Card
        tone="white"
        style={{
          ...abs(X0 + nw + 18, yN, pw, nh + 22),
          padding: "10px 14px",
          borderTop: `4px solid ${T.orange}`,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
          }}
        >
          <Label>Feeds Step 6</Label>
          <GoChip id="new-test" />
        </div>
        <div
          className={sans}
          style={{
            fontSize: 13,
            lineHeight: 1.32,
            marginTop: 7,
            display: "flex",
            flexDirection: "column",
            gap: 7,
          }}
        >
          <div>
            <b>Flow</b> shows where DQ rules and controls sit: Gate 1, checks within Curate, Gate 2.
          </div>
          <div>
            <b>Lineage</b> lets data stewards trace a failing rule back to its origin, for root-cause and impact analysis.
          </div>
        </div>
        <div className={sans} style={{ marginTop: "auto", fontSize: 12, lineHeight: 1.25, color: T.muted, fontStyle: "italic" }}>
          Dashed = computed · L = layer
        </div>
      </Card>

      <InsightBar label="For management" style={{ ...abs(X0, ny + nh + 10, CW, 40) }}>
        One governed path from source to offer: every recommendation can be traced back to golden-source data.
      </InsightBar>
    </Frame>
  );
}

/* ------------------------------------------------------------------ slide 13: the DQ lifecycle, methodology only */

const PH: {
  n: number;
  name: string;
  steps: { n: number; name: string; icon: LucideIcon }[];
}[] = [
  {
    n: 1,
    name: "Define & Govern",
    steps: [
      { n: 1, name: "Identify CDEs", icon: Crosshair },
      { n: 2, name: "Assign data ownership", icon: Users },
      { n: 3, name: "Determine business rules", icon: FileCheck },
      { n: 4, name: "Determine thresholds", icon: SlidersHorizontal },
    ],
  },
  {
    n: 2,
    name: "Discover & Design",
    steps: [
      { n: 5, name: "Perform profiling", icon: BarChart3 },
      { n: 6, name: "Classify data", icon: Layers },
      { n: 7, name: "Determine patterns and outliers", icon: ScatterChart },
      { n: 8, name: "Design technical rules", icon: Code },
    ],
  },
  {
    n: 3,
    name: "Controls",
    steps: [
      {
        n: 9,
        name: "Implement preventive and detective controls",
        icon: ShieldCheck,
      },
    ],
  },
  {
    n: 4,
    name: "Assess & Report",
    steps: [
      { n: 10, name: "Measure", icon: Gauge },
      { n: 11, name: "Perform root cause analysis", icon: Search },
      { n: 12, name: "Perform impact assessment", icon: ClipboardList },
      { n: 13, name: "Report", icon: Presentation },
    ],
  },
  {
    n: 5,
    name: "Remediate & Sustain",
    steps: [
      { n: 14, name: "Remediate", icon: Wrench },
      { n: 15, name: "Continuous monitoring", icon: TrendingUp },
    ],
  },
];

/** The consent requirement, worked through the lifecycle (the steps it lights up). */
const CONSENT: { step: number; h: string; t: string }[] = [
  {
    step: 3,
    h: "Business rule",
    t: "No marketing outreach after the effective withdrawal of applicable consent",
  },
  { step: 4, h: "Threshold", t: "100% compliance: any failure is red" },
  {
    step: 8,
    h: "Technical rule",
    t: "Validate dispatch timestamps against the authoritative consent history",
  },
  {
    step: 9,
    h: "Preventive control",
    t: "Block dispatch when valid consent cannot be established",
  },
  {
    step: 10,
    h: "Measurement",
    t: "Compliant prompts ÷ total assessed prompts",
  },
];
const LIT = new Set(CONSENT.map((c) => c.step));

const DIMS: [string, number][] = [
  ["Accuracy", 11],
  ["Completeness", 5],
  ["Consistency", 5],
  ["Conformity", 4],
  ["Timeliness", 4],
  ["Uniqueness", 3],
  ["Coverage", 1],
];

export function DqLifecycle2(p: NewProps) {
  const { goId, numOf } = useDeckNav();
  // the strip: 15 step tiles, the Controls tile wider
  const gi = 5; // gap inside a phase
  const gp = 12; // gap between phases
  const cw9 = 96;
  const tw5 = 80; // phase 5 tiles, so its header fits
  const tw = (CW - cw9 - 2 * tw5 - 10 * gi - 4 * gp) / 12;
  const hy = TOP + 2;
  const hh = 30;
  const ty = hy + hh + 6;
  const th = 110;
  const phX: number[] = [];
  const phW: number[] = [];
  const tiles: {
    x: number;
    w: number;
    s: (typeof PH)[number]["steps"][number];
    ctrl: boolean;
  }[] = [];
  let x = X0;
  PH.forEach((ph) => {
    phX.push(x);
    ph.steps.forEach((s, j) => {
      const w = ph.n === 3 ? cw9 : ph.n === 5 ? tw5 : tw;
      tiles.push({ x, w, s, ctrl: ph.n === 3 });
      x += w + (j < ph.steps.length - 1 ? gi : 0);
    });
    phW.push(x - phX[phX.length - 1]);
    x += gp;
  });
  const ly = ty + th + 4; // continuous loop
  const ey = ly + 40; // consent example
  const eh = 150;
  const eg = 26;
  const ew = (CW - 4 * eg) / 5;
  const by = ey + eh + 22; // bottom row
  const bh = 640 - by;
  const c1 = 520;
  const c2 = 380;
  const c3 = CW - c1 - c2 - 28;
  const n14 = numOf("new-results");
  const n16 = numOf("new-fix");
  return (
    <Frame p={p}>
      {/* the five phases */}
      {PH.map((ph, i) => (
        <div
          key={ph.n}
          className={sans}
          style={{
            ...abs(phX[i], hy, phW[i], hh),
            borderRadius: 8,
            background: ph.n === 3 ? T.orange : T.ink,
            color: T.white,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 13.5,
            fontWeight: 700,
            whiteSpace: "nowrap",
          }}
        >
          {ph.n} · {ph.name}
        </div>
      ))}
      {/* the 15 steps: names only */}
      {tiles.map(({ x: tx, w, s, ctrl }) => {
        const lit = LIT.has(s.n);
        return (
          <div
            key={s.n}
            className={sans}
            style={{
              ...abs(tx, ty, w, th),
              borderRadius: 9,
              boxSizing: "border-box",
              background: lit ? T.peach : ctrl ? "#FFF5EE" : T.white,
              border: `1.5px solid ${lit ? T.orange : T.line}`,
              padding: "7px 4px 5px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              textAlign: "center",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <span
                style={{
                  width: 19,
                  height: 19,
                  borderRadius: 999,
                  background: lit ? T.orange : T.white,
                  border: `1.5px solid ${T.orange}`,
                  color: lit ? T.white : T.deep,
                  fontSize: 12,
                  fontWeight: 800,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxSizing: "border-box",
                }}
              >
                {s.n}
              </span>
              <s.icon size={17} color={T.deep} strokeWidth={2} />
            </div>
            <div
              style={{
                fontSize: 12.5,
                fontWeight: 700,
                lineHeight: 1.18,
                marginTop: 7,
              }}
            >
              {s.name}
            </div>
          </div>
        );
      })}
      {/* continuous lifecycle */}
      <div
        style={{
          ...abs(X0 + 36, ly, CW - 72, 16),
          borderLeft: `1.5px solid ${T.orange}`,
          borderRight: `1.5px solid ${T.orange}`,
          borderBottom: `1.5px solid ${T.orange}`,
          borderRadius: "0 0 12px 12px",
          boxSizing: "border-box",
        }}
      />
      <div
        className={sans}
        style={{
          ...abs(X0 + CW / 2 - 150, ly + 6, 300, 22),
          borderRadius: 999,
          background: T.orange,
          color: T.white,
          fontSize: 12.5,
          fontWeight: 700,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: 7,
        }}
      >
        <RotateCcw size={13} strokeWidth={2.5} /> A continuous data quality lifecycle
      </div>

      {/* one requirement, five steps */}
      <div
        style={{
          ...abs(X0, ey - 4, CW, 16),
          display: "flex",
          alignItems: "baseline",
          gap: 10,
        }}
      >
        <Label>Example · marketing consent</Label>
        <span className={sans} style={{ fontSize: 13, color: T.muted }}>
          The business sets the requirement; the lifecycle turns it into a rule, a control and a measure (highlighted steps above)
        </span>
      </div>
      {CONSENT.map((c, i) => {
        const cx = X0 + i * (ew + eg);
        const ctrl = c.step === 9;
        return (
          <div key={c.h}>
            <div
              className={sans}
              style={{
                ...abs(cx, ey + 18, ew, eh - 18),
                borderRadius: 10,
                boxSizing: "border-box",
                background: ctrl ? T.peach : T.white,
                border: `1px solid ${ctrl ? T.orange : T.line}`,
                borderTop: `4px solid ${T.orange}`,
                padding: "9px 12px",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
                <span
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 999,
                    background: T.orange,
                    color: T.white,
                    fontSize: 12,
                    fontWeight: 800,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  {c.step}
                </span>
                <span className={serif} style={{ fontSize: 18, lineHeight: 1.1 }}>
                  {c.h}
                </span>
              </div>
              <div style={{ fontSize: 14.5, lineHeight: 1.35, marginTop: 9 }}>{c.t}</div>
            </div>
            {i < 4 && (
              <div
                style={{
                  ...abs(cx + ew, ey + 18, eg, eh - 18),
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <ArrowRight size={16} color={T.orange} strokeWidth={2.5} />
              </div>
            )}
          </div>
        );
      })}

      {/* bottom row: how failures are handled · rules · feeds the case study */}
      <Card
        tone="cream"
        style={{
          ...abs(X0, by, c1, bh),
          padding: "10px 14px",
          display: "flex",
          flexDirection: "column",
          gap: 6,
        }}
      >
        <Label>How failures are handled</Label>
        <div style={{ display: "flex", gap: 14 }}>
          {[
            ["Critical decision controls", "Operate fail-closed: if a required condition cannot be established, the record does not reach the decision."],
            ["Other failures", "Trigger process-level controls, escalation or remediation, judged against each rule’s threshold."],
          ].map(([h, t]) => (
            <div key={h} style={{ flex: 1 }}>
              <div className={sans} style={{ fontSize: 13, fontWeight: 700, color: T.deep }}>
                {h}
              </div>
              <div className={sans} style={{ fontSize: 12.5, lineHeight: 1.3, marginTop: 3 }}>
                {t}
              </div>
            </div>
          ))}
        </div>
      </Card>
      <Card
        tone="white"
        style={{
          ...abs(X0 + c1 + 14, by, c2, bh),
          padding: "0 12px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <div className={sans} style={{ fontSize: 12.5, fontWeight: 700 }}>
          <span style={{ color: T.deep }}>33 proposed rules</span> across seven DQ dimensions
        </div>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "4px 5px",
            marginTop: 6,
          }}
        >
          {DIMS.map(([d, n]) => (
            <span
              key={d}
              className={sans}
              style={{
                fontSize: 12,
                lineHeight: "18px",
                padding: "0 7px",
                borderRadius: 999,
                background: T.cream,
                border: `1px solid ${T.line}`,
                whiteSpace: "nowrap",
              }}
            >
              {d} <b style={{ color: T.deep }}>{n}</b>
            </span>
          ))}
        </div>
      </Card>
      <button
        type="button"
        onClick={() => goId("new-results")}
        className={sans}
        style={{
          all: "unset",
          cursor: "pointer",
          ...abs(X0 + c1 + c2 + 28, by, c3, bh),
          boxSizing: "border-box",
          borderRadius: 10,
          background: T.ink,
          color: T.white,
          padding: "9px 14px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
        }}
      >
        <span
          style={{
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: T.orange,
          }}
        >
          Applied next
        </span>
        <span style={{ fontSize: 13, lineHeight: 1.3, marginTop: 4 }}>
          Measure, analyse, report and remediate: the case study
          {n14 && n16 ? `, slides ${n14}–${n16}` : ""} →
        </span>
      </button>
    </Frame>
  );
}

/**
 * Slides 6 and 7, "03 Data strategy and financial value", rebuilt from the group report (page 02, Appendices C
 * and D). Each keeps its .pptx header, title slot and footer (drawn by PptxSlide, so they match every other slide)
 * with a new title, and draws its own body. All figures are the report's hypothetical figures.
 */
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, Ban, Check, TrendingUp, X as Cross } from "lucide-react";
import { PptxSlide } from "@/components/deck/PptxSlide";
import type { DeckElement, DeckSlide } from "@/components/deck/types";

const ORANGE = "#FF6100";
const DEEP = "#C74400";
const INK = "#2B2420";
const MUTED = "#6F665F";
const PEACH = "#FFE9DD";
const SOFT = "#FFF6F0";
const LINE = "#EADFD6";
const X = 57.6; // the deck's left margin, px
const W = 1164.8; // 0.6" to 12.733"

/** The slide's header, title (with new text) and footer from the .pptx; everything else is drawn here. */
function chrome(slide: DeckSlide, title: string): DeckSlide {
  const keep = (e: DeckElement) => e.y >= 6.95 || (e.t === "shape" && !!e.text && e.y < 0.75);
  return {
    ...slide,
    elements: slide.elements.filter(keep).map((e) => {
      if (e.t !== "shape" || !e.text || Math.abs(e.y - 0.72) > 0.02) return e;
      const [p0] = e.text.paras;
      const r0 = p0.runs[0];
      return { ...e, text: { ...e.text, paras: [{ ...p0, runs: [{ ...r0, text: title }] }] } };
    }),
  };
}

const abs = (left: number, top: number, s?: CSSProperties): CSSProperties => ({ position: "absolute", left, top, ...s });
const caps: CSSProperties = { fontSize: 12, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: DEEP };

// ---------- slide 6: the data strategy, and how the data is monetised ----------------
export const STRATEGY = {
  title: "A trusted, integrated data foundation turns MariBank and Shopee data into profitable hyperpersonalisation",
  flowLabel: "Our data strategy",
  sources: [
    { logo: "/slides/maribank-logo.png", alt: "MariBank", note: "Own customer data" },
    { logo: "/slides/shopee-logo.png", alt: "Shopee", note: "Aggregated insights" },
  ],
  steps: [
    { title: "Strong data foundation and culture", sub: "Embedded across the firm" },
    { title: "AI-driven hyperpersonalisation", sub: "The tool that puts the data to work" },
    { title: "Increased profitability", sub: "Revenue up, cost down" },
  ],
  monetisation: "Data monetisation (MIT IWS framework)",
  improve: {
    name: "Improve",
    idea: "Better business processes and decisions with data",
    items: [
      { name: "Cross-selling", text: "Higher conversion and contribution per customer; less manual campaign execution" },
      {
        name: "Segment targeting",
        text: "Better-informed decisions, less marketing wastage and greater workforce productivity: more time spent running the business",
      },
    ],
    value: "Revenue and cost reduction",
  },
  wrap: {
    name: "Wrap",
    idea: "Bundling products with analytics to enhance value proposition",
    items: [
      { name: "Spending insights and greetings", text: "e.g. monthly spending insights, birthday greetings" },
      { name: "Personalised rewards", text: "Rewards and loyalty benefits that fit each customer" },
    ],
    value: "Social capital and indirect revenue",
  },
};

function Step({ x, w, h, title, sub, tone, icon }: { x: number; w: number; h: number; title: string; sub: string; tone: "ink" | "orange" | "peach"; icon?: ReactNode }) {
  const bg = tone === "ink" ? INK : tone === "orange" ? ORANGE : PEACH;
  const fg = tone === "peach" ? INK : "#FFFFFF";
  return (
    <div
      style={abs(x, 0, {
        width: w,
        height: h,
        borderRadius: 16,
        background: bg,
        color: fg,
        boxSizing: "border-box",
        padding: "0 20px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 6,
        boxShadow: tone === "orange" ? "0 8px 18px rgba(255,97,0,0.28)" : "0 6px 14px rgba(42,33,28,0.10)",
      })}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {icon}
        <span className="font-serif" style={{ fontSize: 20, lineHeight: 1.15 }}>
          {title}
        </span>
      </div>
      <span style={{ fontSize: 13.5, opacity: tone === "peach" ? 0.75 : 0.85 }}>{sub}</span>
    </div>
  );
}

/**
 * The flow: two streams of data leave MariBank and Shopee, merge, and run as one pipe through the three stages.
 * Dashes move along the streams and the pipe (left to right) so the data visibly flows; still when printed or
 * when the viewer prefers reduced motion.
 */
function Flow({ w, h, srcW, stepX }: { w: number; h: number; srcW: number; stepX: (i: number) => number }) {
  const mid = h / 2;
  const merge = srcW + 34;
  const ys = [h * 0.25, h * 0.75];
  const streams = ys.map((y) => `M ${srcW} ${y} C ${srcW + 22} ${y}, ${merge - 16} ${mid}, ${merge} ${mid}`);
  const pipe = `M ${merge} ${mid} H ${w - 2}`;
  return (
    <svg style={abs(0, 0)} width={w} height={h} aria-hidden>
      <style>{`
        @keyframes s6-flow { to { stroke-dashoffset: -28; } }
        .s6-flow { animation: s6-flow 0.9s linear infinite; }
        @media (prefers-reduced-motion: reduce) { .s6-flow { animation: none; } }
        @media print { .s6-flow { animation: none; } }
      `}</style>
      {/* the track */}
      {streams.map((d) => (
        <path key={d} d={d} fill="none" stroke="#FFE0CF" strokeWidth={12} strokeLinecap="round" />
      ))}
      <path d={pipe} fill="none" stroke="#FFE0CF" strokeWidth={18} strokeLinecap="round" />
      {/* the data, moving */}
      {streams.map((d) => (
        <path key={`f${d}`} className="s6-flow" d={d} fill="none" stroke={ORANGE} strokeWidth={5} strokeLinecap="round" strokeDasharray="5 9" />
      ))}
      <path className="s6-flow" d={pipe} fill="none" stroke={ORANGE} strokeWidth={6} strokeLinecap="round" strokeDasharray="5 9" />
      {/* arrowheads in the gaps between the stages */}
      {[0, 1, 2].map((i) => {
        const x = stepX(i) - 12;
        return <path key={i} d={`M ${x - 8} ${mid - 8} L ${x} ${mid} L ${x - 8} ${mid + 8}`} fill="none" stroke={ORANGE} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />;
      })}
    </svg>
  );
}

function Lever({ x, y, w, h, lever, tone }: { x: number; y: number; w: number; h: number; lever: typeof STRATEGY.improve; tone: "orange" | "ink" }) {
  const head = tone === "orange" ? ORANGE : INK;
  return (
    <div style={abs(x, y, { width: w, height: h, borderRadius: 16, overflow: "hidden", background: SOFT, border: `1px solid ${tone === "orange" ? "#FFD2B8" : LINE}`, boxSizing: "border-box" })}>
      {/* the lever and what it means */}
      <div style={{ background: head, color: "#FFFFFF", height: 78, boxSizing: "border-box", padding: "0 22px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 4 }}>
        <span className="font-serif" style={{ fontSize: 30, lineHeight: 1 }}>
          {lever.name}
        </span>
        <span style={{ fontSize: 15.5, lineHeight: 1.3, opacity: 0.92 }}>{lever.idea}</span>
      </div>
      {/* where we apply it */}
      <div style={{ padding: "14px 24px 0", display: "flex", flexDirection: "column", gap: 12 }}>
        {lever.items.map((it) => (
          <div key={it.name} style={{ display: "flex", gap: 12 }}>
            <span style={{ flexShrink: 0, width: 10, height: 10, borderRadius: 999, background: head, marginTop: 9 }} />
            <div>
              <div style={{ fontSize: 19, fontWeight: 700, color: INK, lineHeight: 1.25 }}>{it.name}</div>
              <div style={{ fontSize: 16, color: INK, lineHeight: 1.35, marginTop: 2 }}>{it.text}</div>
            </div>
          </div>
        ))}
      </div>
      {/* what it is worth */}
      <div style={{ position: "absolute", left: 22, right: 22, bottom: 14, display: "flex", alignItems: "center", gap: 10, paddingTop: 11, borderTop: `1px solid ${tone === "orange" ? "#FFD9C4" : LINE}` }}>
        <span style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: MUTED }}>Financial value</span>
        <ArrowRight size={16} strokeWidth={2.25} color={tone === "orange" ? ORANGE : INK} />
        <span style={{ fontSize: 16.5, fontWeight: 700, color: tone === "orange" ? DEEP : INK }}>{lever.value}</span>
      </div>
    </div>
  );
}

export function StrategySlide({ slide }: { slide: DeckSlide }) {
  const S = STRATEGY;
  const flowTop = 194;
  const flowH = 104;
  const srcW = 170;
  const lead = 80; // the merged pipe before the first stage
  const gap = 52; // pipe showing between stages
  const stepW = (W - srcW - lead - 2 * gap) / 3;
  const stepX = (i: number) => srcW + lead + i * (stepW + gap);
  const levTop = 352;
  const levH = 306;
  const improveW = 660;
  return (
    <PptxSlide slide={chrome(slide, S.title)}>
      <div className="font-sans" style={{ position: "absolute", inset: 0, color: INK }}>
        {/* --- our data strategy: data flows in from MariBank and Shopee, through the foundation and AI, into profit --- */}
        <div style={abs(X, flowTop - 24, caps)}>{S.flowLabel}</div>
        <div style={abs(X, flowTop, { width: W, height: flowH })}>
          <Flow w={W} h={flowH} srcW={srcW} stepX={stepX} />
          {S.sources.map((s, i) => (
            <div
              key={s.alt}
              style={abs(0, i ? flowH / 2 + 4 : 0, {
                width: srcW,
                height: flowH / 2 - 4,
                borderRadius: 12,
                background: "#FFFFFF",
                border: `1px solid ${LINE}`,
                boxSizing: "border-box",
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                gap: 3,
                padding: "0 14px",
              })}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={s.logo} alt={s.alt} draggable={false} style={{ height: 20, width: "auto", alignSelf: "flex-start" }} />
              <span style={{ fontSize: 11, color: MUTED }}>{s.note}</span>
            </div>
          ))}
          <Step x={stepX(0)} w={stepW} h={flowH} tone="ink" title={S.steps[0].title} sub={S.steps[0].sub} />
          <Step x={stepX(1)} w={stepW} h={flowH} tone="orange" title={S.steps[1].title} sub={S.steps[1].sub} />
          <Step x={stepX(2)} w={stepW} h={flowH} tone="peach" title={S.steps[2].title} sub={S.steps[2].sub} icon={<TrendingUp size={22} strokeWidth={2.25} color={ORANGE} />} />
        </div>

        {/* --- data monetisation: the two levers we use --- */}
        <div style={abs(X, levTop - 26, caps)}>{S.monetisation}</div>
        <div style={abs(X + W - 200, levTop - 30, { width: 200, display: "flex", justifyContent: "flex-end" })}>
          <span style={{ display: "flex", alignItems: "center", gap: 6, borderRadius: 999, border: `1px solid ${LINE}`, padding: "3px 11px", fontSize: 12, color: MUTED }}>
            <Ban size={12} strokeWidth={2.25} />
            <b style={{ color: INK }}>Sell</b> not pursued
          </span>
        </div>
        <Lever x={X} y={levTop} w={improveW} h={levH} lever={S.improve} tone="orange" />
        <Lever x={X + improveW + 16} y={levTop} w={W - improveW - 16} h={levH} lever={S.wrap} tone="ink" />
      </div>
    </PptxSlide>
  );
}

// ---------- slide 7: valuing the data with the Income Approach ------------------------
export const VALUE = {
  title: "Valued by the Income Approach, the data adds about S$213,000 a year in net benefit",
  steps: ["Choose the approach", "Apply its two methods", "Prefer Incremental Revenue"],
  approaches: [
    { name: "Market Approach", fit: false, text: "Few comparable transactions in proprietary banking and ecosystem data" },
    { name: "Cost Approach", fit: false, text: "Replacement cost misses the data’s commercial potential" },
    { name: "Income Approach", fit: true, text: "Captures the economic benefit of using data to Improve and Wrap" },
  ],
  methods: [
    { name: "Incremental Revenue", tag: "Preferred", benefits: "S$288,000", costs: "(S$75,000)", net: "S$213,000" },
    { name: "Reduced Cost", tag: "Complementary", benefits: "S$145,800", costs: "(S$75,000)", net: "S$70,800" },
  ],
  why: "It covers the main way hyperpersonalisation supports MariBank’s profitability: revenue growth.",
  /** What each method counts, shown in its card. */
  counted: [
    { label: "Revenue counted from", items: ["Mari Credit Card", "Mari Instant Loan", "Mari Invest"] },
    { label: "Cost areas counted", items: ["Deposit funding", "Marketing", "Data preparation", "Cross-sell automation"] },
  ],
  scale: {
    label: "Room to scale",
    text: "These benefits cover only this project’s use cases. They grow as MariBank takes hyperpersonalisation to more products and journeys.",
  },
  takeaway: "Income Approach - Incremental Revenue was used to estimate the data’s value, with high room to scale across the bank when applied to more use cases.",
};

function StepHead({ x, w, n, text }: { x: number; w: number; n: number; text: string }) {
  return (
    <div style={abs(x, 0, { width: w, display: "flex", alignItems: "center", gap: 9 })}>
      <span style={{ width: 24, height: 24, borderRadius: 999, background: ORANGE, color: "#FFFFFF", fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center" }}>{n}</span>
      <span style={{ ...caps, fontSize: 12.5, color: DEEP }}>{text}</span>
    </div>
  );
}

function Method({
  m,
  preferred,
  counted,
  x,
  y,
  w,
  h,
}: {
  m: (typeof VALUE.methods)[number];
  preferred: boolean;
  counted: { label: string; items: string[] };
  x: number;
  y: number;
  w: number;
  h: number;
}) {
  const row = (label: string, value: string): ReactNode => (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 10, fontSize: 13, color: MUTED, padding: "6px 0", borderTop: `1px solid ${preferred ? "#FFD9C4" : LINE}` }}>
      <span>{label}</span>
      <span style={{ fontWeight: 600, color: INK, fontVariantNumeric: "tabular-nums" }}>{value}</span>
    </div>
  );
  return (
    <div
      style={abs(x, y, {
        width: w,
        height: h,
        borderRadius: 14,
        background: preferred ? SOFT : "#FFFFFF",
        border: preferred ? `2px solid ${ORANGE}` : `1px solid ${LINE}`,
        boxShadow: preferred ? "0 10px 22px rgba(255,97,0,0.14)" : undefined,
        boxSizing: "border-box",
        padding: "14px 18px",
        display: "flex",
        flexDirection: "column",
        opacity: preferred ? 1 : 0.9,
      })}
    >
      <span
        style={{
          alignSelf: "flex-start",
          borderRadius: 999,
          padding: "2px 10px",
          fontSize: 10.5,
          fontWeight: 700,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: preferred ? "#FFFFFF" : MUTED,
          background: preferred ? ORANGE : "#F3ECE6",
        }}
      >
        {m.tag}
      </span>
      <div className="font-serif" style={{ fontSize: 21, lineHeight: 1.15, margin: "8px 0 8px" }}>
        {m.name}
      </div>
      {row("Annual benefits", m.benefits)}
      {row("Operating costs", m.costs)}
      <div style={{ marginTop: 9, fontSize: 10.5, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: preferred ? DEEP : MUTED }}>{counted.label}</div>
      <div style={{ marginTop: 5, display: "flex", flexWrap: "wrap", gap: 5 }}>
        {counted.items.map((c) => (
          <span key={c} style={{ borderRadius: 999, background: preferred ? "#FFFFFF" : "#F7F4F1", border: `1px solid ${preferred ? "#FFD9C4" : LINE}`, padding: "2px 8px", fontSize: 11.5, color: INK, whiteSpace: "nowrap" }}>
            {c}
          </span>
        ))}
      </div>
      <div style={{ flex: 1 }} />
      <div style={{ fontSize: 11, fontWeight: 700, color: preferred ? DEEP : MUTED, textTransform: "uppercase", letterSpacing: "0.1em" }}>Net annual benefit</div>
      <div className="font-serif" style={{ fontSize: preferred ? 34 : 28, lineHeight: 1.1, color: preferred ? ORANGE : INK, marginTop: 2 }}>
        {m.net}
      </div>
    </div>
  );
}

/** `workings`: the appendix slide with the full workings, and how to go there. */
export function ValueSlide({ slide, workings, go }: { slide: DeckSlide; workings?: { n: number; letter: string }; go?: (n: number) => void }) {
  const V = VALUE;
  const top = 186; // step headings
  const body = top + 36; // cards
  const bodyH = 340;
  const c1 = { x: X, w: 300 };
  const gap = 40; // room for the arrow between steps
  const c3w = 306;
  const c2 = { x: c1.x + c1.w + gap, w: W - c1.w - c3w - 2 * gap };
  const c3 = { x: c2.x + c2.w + gap, w: c3w };
  const mW = (c2.w - 14) / 2;
  const apH = (bodyH - 2 * 10) / 3;
  const arrow = (x: number, y: number) => (
    <span style={abs(x, y - 15, { width: gap, height: 30, display: "flex", alignItems: "center", justifyContent: "center" })}>
      <ArrowRight size={24} strokeWidth={2.5} color={ORANGE} />
    </span>
  );
  return (
    <PptxSlide slide={chrome(slide, V.title)}>
      <div className="font-sans" style={{ position: "absolute", inset: 0, color: INK }}>
        <div style={abs(0, top, { width: 1280, height: 26 })}>
          <StepHead x={c1.x} w={c1.w} n={1} text={V.steps[0]} />
          <StepHead x={c2.x} w={c2.w} n={2} text={V.steps[1]} />
          <StepHead x={c3.x} w={c3.w} n={3} text={V.steps[2]} />
        </div>

        {/* 1: three approaches, one fits */}
        {V.approaches.map((a, i) => (
          <div
            key={a.name}
            style={abs(c1.x, body + i * (apH + 10), {
              width: c1.w,
              height: apH,
              borderRadius: 12,
              background: a.fit ? SOFT : "#FFFFFF",
              border: a.fit ? `2px solid ${ORANGE}` : `1px solid ${LINE}`,
              boxSizing: "border-box",
              padding: "0 16px",
              display: "flex",
              alignItems: "center",
              gap: 12,
            })}
          >
            <span style={{ flexShrink: 0, width: 28, height: 28, borderRadius: 999, background: a.fit ? ORANGE : "#F3ECE6", display: "flex", alignItems: "center", justifyContent: "center" }}>
              {a.fit ? <Check size={16} strokeWidth={3} color="#FFFFFF" /> : <Cross size={15} strokeWidth={2.75} color={MUTED} />}
            </span>
            <div>
              <div className="font-serif" style={{ fontSize: 18, whiteSpace: "nowrap", color: a.fit ? INK : MUTED, textDecoration: a.fit ? undefined : "line-through", textDecorationColor: "#C9BCB2" }}>
                {a.name}
              </div>
              <div style={{ fontSize: 12.5, lineHeight: 1.35, color: a.fit ? INK : MUTED, marginTop: 3 }}>
                <b style={{ fontWeight: 700, color: a.fit ? ORANGE : INK }}>{a.fit ? "Suitable:" : "Not suitable:"}</b> {a.text.charAt(0).toLowerCase() + a.text.slice(1)}
              </div>
            </div>
          </div>
        ))}
        {arrow(c1.x + c1.w, body + 2 * (apH + 10) + apH / 2)}

        {/* 2: the Income Approach's two methods */}
        {V.methods.map((m, i) => (
          <Method key={m.name} m={m} preferred={i === 0} counted={V.counted[i]} x={c2.x + i * (mW + 14)} y={body} w={mW} h={bodyH} />
        ))}
        {arrow(c2.x + c2.w, body + bodyH / 2)}

        {/* 3: why Incremental Revenue, the room to scale it, and the full workings */}
        <div style={abs(c3.x, body, { width: c3.w, height: bodyH, borderRadius: 14, background: PEACH, boxSizing: "border-box", padding: "16px 18px", display: "flex", flexDirection: "column" })}>
          <div className="font-serif" style={{ fontSize: 17.5, lineHeight: 1.3, color: INK }}>
            {V.why}
          </div>
          <div style={{ marginTop: 16, borderRadius: 12, background: "#FFFFFF", padding: "12px 14px", display: "flex", gap: 10, boxShadow: "0 4px 12px rgba(255,97,0,0.10)" }}>
            <span style={{ flexShrink: 0, width: 30, height: 30, borderRadius: 999, background: ORANGE, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <TrendingUp size={16} strokeWidth={2.5} color="#FFFFFF" />
            </span>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: DEEP }}>{V.scale.label}</div>
              <div style={{ marginTop: 3, fontSize: 13, lineHeight: 1.4, color: INK }}>{V.scale.text}</div>
            </div>
          </div>
          <div style={{ flex: 1 }} />
          {workings && (
            <button
              type="button"
              onClick={() => go?.(workings.n)}
              title={`Go to appendix ${workings.letter} (slide ${workings.n})`}
              style={{
                all: "unset",
                alignSelf: "stretch",
                boxSizing: "border-box",
                borderRadius: 999,
                background: ORANGE,
                color: "#FFFFFF",
                padding: "9px 16px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                fontSize: 13.5,
                fontWeight: 700,
                cursor: go ? "pointer" : "default",
                boxShadow: "0 6px 14px rgba(255,97,0,0.28)",
              }}
            >
              <span>Full workings · Appendix {workings.letter}</span>
              <ArrowRight size={17} strokeWidth={2.5} />
            </button>
          )}
        </div>

        {/* the takeaway */}
        <div style={abs(X, body + bodyH + 22, { width: W, height: 44, borderRadius: 10, background: "#FFF6F0", border: "1px solid #FFE0CF", boxSizing: "border-box", display: "flex", alignItems: "center", padding: "0 18px" })}>
          <span className="font-serif" style={{ fontSize: 16, fontStyle: "italic", color: INK }}>
            {V.takeaway}
          </span>
        </div>
      </div>
    </PptxSlide>
  );
}

// ---------- appendix: the valuation workings (report, Appendix D) ----------------------
export const WORKINGS = {
  revenue: {
    title: "Incremental Revenue method: net contribution by product",
    cols: ["Mari Credit Card", "Mari Instant Loan", "Mari Invest"],
    rows: [
      ["Addressable customers", "100,000", "100,000", "100,000"],
      ["Conversion rate: existing → proposed", "3% → 4%", "1% → 1.5%", "3% → 4%"],
      ["Conversions: existing → proposed", "3,000 → 4,000", "1,000 → 1,500", "3,000 → 4,000"],
      ["Net contribution per customer", "S$96 → S$120", "S$90 → S$110", "S$9 → S$12"],
      ["Annual net contribution", "S$288k → S$480k", "S$90k → S$165k", "S$27k → S$48k"],
      ["Incremental gross revenue", "S$432,000", "S$160,000", "S$21,000*"],
      ["Less additional product-level costs", "(S$240,000)", "(S$85,000)", "n/a*"],
    ],
    total: ["Incremental net contribution", "S$192,000", "S$75,000", "S$21,000"],
    sum: "Total S$288,000",
  },
  cost: {
    title: "Reduced Cost method: annual benefits",
    rows: [
      ["Deposit funding avoided", "Cross-sell, targeting", "S$85,000"],
      ["Marketing expenditure", "Targeting", "S$20,000"],
      ["Data preparation", "720 hrs × S$50", "S$36,000"],
      ["Cross-sell automation", "2 × 2 hrs × 48 wks × 50% × S$50", "S$4,800"],
    ],
    total: ["Total", "", "S$145,800"],
  },
  opex: {
    title: "Operating costs: S$75,000 a year, shared by both methods",
    items: ["AI model inference and token usage", "Data storage and processing", "Quality monitoring and remediation", "System and model maintenance", "Governance, security and oversight"],
    note: "Recurring cost areas (report, Appendix C2); the report gives the total, not a split by area.",
  },
  compare: [
    ["", "Incremental Revenue", "Reduced Cost"],
    ["Annual benefits", "S$288,000", "S$145,800"],
    ["Less additional operating costs", "(S$75,000)", "(S$75,000)"],
    ["Net annual benefit", "S$213,000", "S$70,800"],
  ],
  notes: [
    "Hypothetical figures, not MariBank’s performance: 100,000 addressable customers per product, an illustrative subset of 200,000 active customers.",
    "*Mari Invest: a hypothetical 0.3% net fee margin on average balances of S$3,000 rising to S$4,000, so costs are already netted off.",
    "The shared S$75,000 is applied to each method for comparison only, so the results are not additive. The one-off S$220,000 investment is shown separately; data quality losses are not added.",
  ],
};

function Table({ head, rows, total, widths, x, y, w }: { head?: string[]; rows: string[][]; total?: string[]; widths: number[]; x: number; y: number; w: number }) {
  const cell = (t: string, j: number, bold = false, color = INK): ReactNode => (
    <span key={j} style={{ width: `${widths[j] * 100}%`, textAlign: j ? "right" : "left", fontWeight: bold ? 700 : 400, color, fontVariantNumeric: "tabular-nums", paddingRight: j ? 0 : 8, boxSizing: "border-box" }}>
      {t}
    </span>
  );
  return (
    <div style={abs(x, y, { width: w, fontSize: 12.5 })}>
      {head && <div style={{ display: "flex", padding: "0 0 6px", borderBottom: `1.5px solid ${INK}` }}>{head.map((t, j) => cell(t, j, true, j ? DEEP : MUTED))}</div>}
      {rows.map((r, i) => (
        <div key={i} style={{ display: "flex", padding: "5px 0", borderBottom: `1px solid ${LINE}` }}>
          {r.map((t, j) => cell(t, j))}
        </div>
      ))}
      {total && <div style={{ display: "flex", padding: "6px 0", background: PEACH }}>{total.map((t, j) => cell(t, j, true))}</div>}
    </div>
  );
}

/** The valuation workings, as an appendix scene (SceneSlide draws the header, title and footer). */
export function WorkingsBody() {
  const K = WORKINGS;
  const left = X;
  const lw = 640;
  const rx = left + lw + 32;
  const rw = X + W - rx;
  const sub = (x: number, y: number, t: string) => <div style={abs(x, y, { ...caps, fontSize: 11.5 })}>{t}</div>;
  return (
    <div className="font-sans" style={{ position: "absolute", inset: 0, color: INK }}>
      {sub(left, 176, K.revenue.title)}
      <Table head={["", ...K.revenue.cols]} rows={K.revenue.rows} total={K.revenue.total} widths={[0.37, 0.21, 0.21, 0.21]} x={left} y={200} w={lw} />
      <div style={abs(left, 438, { width: lw, textAlign: "right", fontSize: 13, fontWeight: 700, color: DEEP })}>{K.revenue.sum}</div>

      {sub(rx, 176, K.cost.title)}
      <Table rows={K.cost.rows} total={K.cost.total} widths={[0.4, 0.4, 0.2]} x={rx} y={200} w={rw} />

      {sub(rx, 362, "Comparison of the two methods")}
      <Table head={K.compare[0]} rows={K.compare.slice(1, -1)} total={K.compare[K.compare.length - 1]} widths={[0.4, 0.3, 0.3]} x={rx} y={386} w={rw} />

      <div style={abs(left, 470, { width: lw, height: 104, borderRadius: 12, background: SOFT, border: "1px solid #FFE0CF", boxSizing: "border-box", padding: "10px 14px" })}>
        <div style={{ ...caps, fontSize: 11.5 }}>{K.opex.title}</div>
        <div style={{ marginTop: 7, display: "flex", flexWrap: "wrap", gap: 6 }}>
          {K.opex.items.map((t) => (
            <span key={t} style={{ borderRadius: 999, background: "#FFFFFF", border: "1px solid #FFD9C4", padding: "2px 9px", fontSize: 12, color: INK, whiteSpace: "nowrap" }}>
              {t}
            </span>
          ))}
        </div>
        <div style={{ marginTop: 6, fontSize: 11, color: MUTED }}>{K.opex.note}</div>
      </div>

      <div style={abs(left, 588, { width: W, display: "flex", flexDirection: "column", gap: 2, fontSize: 11.5, lineHeight: 1.4, color: MUTED })}>
        {K.notes.map((n) => (
          <div key={n}>{n}</div>
        ))}
        <div>Source: group report, Appendix D (Income Approach: illustrative financial workings).</div>
      </div>
    </div>
  );
}

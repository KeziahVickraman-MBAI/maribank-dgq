/**
 * Slides 6 and 7, "03 Data strategy and financial value", rebuilt from the group report (page 02, Appendices C
 * and D). Each keeps its .pptx header, title slot and footer (drawn by PptxSlide, so they match every other slide)
 * with a new title, and draws its own body. All figures are the report's hypothetical figures.
 */
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, Ban, TrendingUp } from "lucide-react";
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
  approaches: [
    { name: "Income Approach", verdict: "Chosen", text: "Directly captures the economic benefit of using data to Improve processes and Wrap products." },
    { name: "Market Approach", verdict: "Less suitable", text: "Few comparable transactions in proprietary banking and ecosystem data." },
    { name: "Cost Approach", verdict: "Less suitable", text: "Reproduction or replacement cost misses the data’s commercial potential." },
  ],
  methods: [
    { name: "Incremental Revenue", tag: "Preferred", benefits: "S$288,000", costs: "(S$75,000)", net: "S$213,000" },
    { name: "Reduced Cost", tag: "Complementary", benefits: "S$145,800", costs: "(S$75,000)", net: "S$70,800" },
  ],
  revenue: [
    { label: "Mari Credit Card", k: 192 },
    { label: "Mari Instant Loan", k: 75 },
    { label: "Mari Invest", k: 21 },
  ],
  cost: [
    { label: "Deposit funding avoided", k: 85 },
    { label: "Data preparation", k: 36 },
    { label: "Marketing expenditure", k: 20 },
    { label: "Cross-sell automation", k: 4.8 },
  ],
  breakdownNote: "Revenue is counted once, at product level, and driven mainly by cross-selling. Productivity is released capacity, not cash.",
  why: "Incremental Revenue is preferred: revenue growth, not cost reduction, is the main way hyperpersonalisation supports MariBank’s profitability.",
  note:
    "Hypothetical figures, not MariBank’s performance: 100,000 addressable customers per product, an illustrative subset of 200,000 active customers. The shared S$75,000 is applied to each method for comparison only, so the results are not additive; the one-off S$220,000 investment is shown separately; data quality losses are not added. Full workings: report, Appendix D.",
};

const money = (k: number) => `S$${k % 1 ? k.toFixed(1) : k}k`;

function Bars({ title, rows, max, color }: { title: string; rows: { label: string; k: number }[]; max: number; color: string }) {
  return (
    <div>
      <div style={{ fontSize: 12.5, fontWeight: 700, color: INK, marginBottom: 6 }}>{title}</div>
      {rows.map((r) => (
        <div key={r.label} style={{ display: "flex", alignItems: "center", gap: 8, height: 23 }}>
          <span style={{ width: 168, fontSize: 12, color: INK, whiteSpace: "nowrap" }}>{r.label}</span>
          <span style={{ flex: 1, height: 10, borderRadius: 999, background: "#F3ECE6", position: "relative" }}>
            <span style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: `${Math.max(2, (r.k / max) * 100)}%`, borderRadius: 999, background: color }} />
          </span>
          <span style={{ width: 54, textAlign: "right", fontSize: 12, fontWeight: 700, color: INK, fontVariantNumeric: "tabular-nums" }}>{money(r.k)}</span>
        </div>
      ))}
    </div>
  );
}

function Method({ m, preferred, x, y, w, h }: { m: (typeof VALUE.methods)[number]; preferred: boolean; x: number; y: number; w: number; h: number }) {
  const row = (label: string, value: string, strong = false): ReactNode => (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", fontSize: 13, color: strong ? INK : MUTED, padding: "6px 0", borderTop: strong ? `1.5px solid ${preferred ? ORANGE : INK}` : `1px solid ${LINE}` }}>
      <span style={{ fontWeight: strong ? 700 : 400 }}>{label}</span>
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
        boxShadow: preferred ? "0 10px 22px rgba(255,97,0,0.12)" : undefined,
        boxSizing: "border-box",
        padding: "16px 18px",
        display: "flex",
        flexDirection: "column",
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
      <div className="font-serif" style={{ fontSize: 21, lineHeight: 1.15, margin: "8px 0 10px" }}>
        {m.name}
      </div>
      {row("Annual benefits", m.benefits)}
      {row("Less additional operating costs", m.costs)}
      <div style={{ flex: 1 }} />
      <div style={{ fontSize: 12, fontWeight: 700, color: preferred ? DEEP : MUTED, textTransform: "uppercase", letterSpacing: "0.1em" }}>Indicative net annual benefit</div>
      <div className="font-serif" style={{ fontSize: preferred ? 40 : 32, lineHeight: 1.1, color: preferred ? ORANGE : INK, marginTop: 2 }}>
        {m.net}
      </div>
    </div>
  );
}

export function ValueSlide({ slide }: { slide: DeckSlide }) {
  const V = VALUE;
  const top = 182;
  const leftW = 300;
  const midX = X + leftW + 24;
  const mW = 236;
  const rightX = midX + 2 * mW + 16 + 26;
  const rightW = X + W - rightX;
  const bodyH = 360;
  return (
    <PptxSlide slide={chrome(slide, V.title)}>
      <div className="font-sans" style={{ position: "absolute", inset: 0, color: INK }}>
        {/* --- why the Income Approach --- */}
        <div style={abs(X, top - 4, caps)}>Choice of approach</div>
        {V.approaches.map((a, i) => {
          const chosen = i === 0;
          return (
            <div
              key={a.name}
              style={abs(X, top + 20 + i * 114, {
                width: leftW,
                height: 104,
                borderRadius: 12,
                background: chosen ? SOFT : "#FFFFFF",
                border: chosen ? `2px solid ${ORANGE}` : `1px solid ${LINE}`,
                boxSizing: "border-box",
                padding: "12px 16px",
                opacity: chosen ? 1 : 0.85,
              })}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="font-serif" style={{ fontSize: 18 }}>
                  {a.name}
                </span>
                <span style={{ fontSize: 10.5, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: chosen ? ORANGE : MUTED }}>{a.verdict}</span>
              </div>
              <div style={{ fontSize: 12.5, lineHeight: 1.4, marginTop: 6, color: chosen ? INK : MUTED }}>{a.text}</div>
            </div>
          );
        })}

        {/* --- the two methods --- */}
        <div style={abs(midX, top - 4, caps)}>Income Approach: two methods</div>
        {V.methods.map((m, i) => (
          <Method key={m.name} m={m} preferred={i === 0} x={midX + i * (mW + 16)} y={top + 20} w={mW} h={bodyH - 32} />
        ))}

        {/* --- where the benefits come from --- */}
        <div style={abs(rightX, top - 4, caps)}>Where the benefits come from</div>
        <div style={abs(rightX, top + 20, { width: rightW, height: bodyH - 32, borderRadius: 12, border: `1px solid ${LINE}`, boxSizing: "border-box", padding: "14px 16px", display: "flex", flexDirection: "column", gap: 14 })}>
          <Bars title="Incremental revenue, by product" rows={V.revenue} max={192} color={ORANGE} />
          <Bars title="Reduced cost and productivity" rows={V.cost} max={192} color="#B9ADA4" />
          <div style={{ marginTop: "auto", paddingTop: 10, borderTop: `1px solid ${LINE}`, fontSize: 11.5, lineHeight: 1.4, color: MUTED }}>{V.breakdownNote}</div>
        </div>

        {/* --- why preferred, and the basis --- */}
        <div style={abs(X, top + bodyH, { width: W, height: 40, borderRadius: 10, background: PEACH, display: "flex", alignItems: "center", padding: "0 18px", boxSizing: "border-box", fontSize: 13.5 })}>
          <span className="font-serif" style={{ fontSize: 16, fontStyle: "italic", color: INK }}>
            {V.why}
          </span>
        </div>
        <div style={abs(X, top + bodyH + 50, { width: W, fontSize: 10.5, lineHeight: 1.4, color: MUTED })}>{V.note}</div>
      </div>
    </PptxSlide>
  );
}

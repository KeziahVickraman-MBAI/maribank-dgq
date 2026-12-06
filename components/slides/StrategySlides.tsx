/**
 * Slides 6 and 7, "03 Data strategy and financial value", rebuilt from the group report (page 02, Appendices C
 * and D). Each keeps its .pptx header, title slot and footer (drawn by PptxSlide, so they match every other slide)
 * with a new title, and draws its own body. All figures are the report's hypothetical figures.
 */
import type { CSSProperties, ReactNode } from "react";
import { ArrowRight, Ban, TrendingUp } from "lucide-react";
import { PptxSlide, FONT_SCALE } from "@/components/deck/PptxSlide";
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
function chrome(slide: DeckSlide, title: string, standardSize = true): DeckSlide {
  const keep = (e: DeckElement) => e.y >= 6.95 || (e.t === "shape" && !!e.text && e.y < 0.75);
  return {
    ...slide,
    elements: slide.elements.filter(keep).map((e) => {
      if (e.t !== "shape" || !e.text || Math.abs(e.y - 0.72) > 0.02) return e;
      const [p0] = e.text.paras;
      const r0 = p0.runs[0];
      // PptxSlide draws serif text at FONT_SCALE.serif of its size; this lands the title at 37.3 px, the headline size on every other content slide
      return { ...e, text: { ...e.text, paras: [{ ...p0, runs: [{ ...r0, sz: standardSize ? 28 / FONT_SCALE.serif : r0.sz, text: title }] }] } };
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
    value: "Cost reduction and increased revenue",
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
      <div style={{ position: "absolute", left: 22, right: 22, bottom: 14, display: "flex", alignItems: "baseline", gap: 10, paddingTop: 11, borderTop: `1px solid ${tone === "orange" ? "#FFD9C4" : LINE}` }}>
        <span style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: MUTED, lineHeight: 1 }}>Financial value</span>
        <ArrowRight size={16} strokeWidth={2.25} color={tone === "orange" ? ORANGE : INK} style={{ flexShrink: 0, position: "relative", top: 3 }} />
        <span style={{ fontSize: 16.5, fontWeight: 700, lineHeight: 1, color: tone === "orange" ? DEEP : INK }}>{lever.value}</span>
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
        <div style={abs(X + W - 300, levTop - 30, { width: 300, display: "flex", justifyContent: "flex-end" })}>
          <span style={{ display: "flex", alignItems: "center", gap: 6, borderRadius: 999, border: `1px solid ${LINE}`, padding: "3px 11px", fontSize: 12, color: MUTED }}>
            <Ban size={12} strokeWidth={2.25} />
            <b style={{ color: INK }}>Sell</b> not pursued at this moment
          </span>
        </div>
        <Lever x={X} y={levTop} w={improveW} h={levH} lever={S.improve} tone="orange" />
        <Lever x={X + improveW + 16} y={levTop} w={W - improveW - 16} h={levH} lever={S.wrap} tone="ink" />
      </div>
    </PptxSlide>
  );
}

// ---------- slide 7: the financial value the data enables (for senior management) -----------
/**
 * Leads with the two commercial outcomes and the S$213,000 net benefit; the valuation method sits underneath as
 * support. Every figure is from Appendix D (WORKINGS below): no new assumptions.
 */
export const VALUE = {
  title: "Using the Income Approach, we estimate that data-enabled hyperpersonalisation could generate S$213,000 in annual net benefits",
  scale: "Covers this project’s use cases only, with room to scale as hyperpersonalisation reaches more products and journeys.",
  note: "Calculations are estimates, refer to appendix for full assumptions and calculations.",
};

/** The bridge layout's own words. Figures are Appendix D's. */
const BRIDGE = {
  headline: "The data opportunity is sized at S$213k a year, net of additional operating costs",
  subhead: "Income Approach · Incremental Revenue Method · S$, per year",
  steps: [
    { label: "Mari Credit Card", v: 192, kind: "up" as const },
    { label: "Mari Instant Loan", v: 75, kind: "up" as const },
    { label: "Mari Invest", v: 21, kind: "up" as const },
    { label: "Annual benefits", v: 288, kind: "total" as const },
    { label: "Additional operating costs", v: -75, kind: "down" as const },
    { label: "Net annual benefit", v: 213, kind: "net" as const },
  ],
  whyLabel: "Key methodology",
  why: [
    {
      lead: "Income Approach adopted",
      text: ", as the value of data in hyperpersonalisation lies in the economic benefits it enables, not its replacement cost or market price, neither of which is visible for this project",
    },
    {
      lead: "Incremental Revenue Method favoured",
      text: " over Reduced Cost, as revenue growth is the key outcome of hyperpersonalisation and directly supports MariBank’s objective of sustainable profitability",
    },
    {
      lead: "Cross-checked against the Reduced Cost Method",
      text: ", which gives S$70,800 in annual net benefit, giving management a comparison of the operational savings we can expect from this initiative",
    },
  ],
};

const fmtK = (v: number) => `S$${Math.abs(v)}k`;

function ValueBridge({ slide, workings, go }: { slide: DeckSlide; workings?: { n: number; letter: string }; go?: (n: number) => void }) {
  const V = VALUE;
  const B = BRIDGE;
  const top = 182;
  const h = 438;
  const gap = 20;
  const rightW = 420;
  const leftW = W - rightW - gap;
  const rx = X + leftW + gap;

  // the chart, inside the left card
  const padX = 22;
  const plotTop = 104; // room for the chart title, its subtitle and the value over the tallest bar
  const plotH = 208;
  const base = plotTop + plotH; // y of zero, inside the card
  const colW = (leftW - 2 * padX) / B.steps.length;
  const barW = 64;
  const k = plotH / 288;
  let run = 0;
  const bars = B.steps.map((s) => {
    let from: number;
    let to: number;
    if (s.kind === "up") {
      from = run;
      to = run + s.v;
      run = to;
    } else if (s.kind === "down") {
      from = run + s.v;
      to = run;
      run = from;
    } else {
      from = 0;
      to = s.v;
      run = s.v;
    }
    return { ...s, from, to };
  });
  const fill = (kind: string) => (kind === "net" ? ORANGE : kind === "total" ? INK : kind === "down" ? "#D9CFC7" : "#FFB98F");

  return (
    <PptxSlide slide={chrome(slide, V.title, false)}>
      <div className="font-sans" style={{ position: "absolute", inset: 0, color: INK }}>
        {/* one picture: products → annual benefits → less costs → net */}
        <div style={abs(X, top, { width: leftW, height: h, borderRadius: 16, background: "#FFFFFF", border: `1px solid ${LINE}`, boxSizing: "border-box" })}>
          <div style={abs(padX, 18, { width: leftW - 2 * padX })}>
            <div style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.3, color: INK }}>{B.headline}</div>
            <div style={{ marginTop: 3, fontSize: 12, color: MUTED }}>{B.subhead}</div>
          </div>
          {/* baseline */}
          <div style={abs(padX, base, { width: leftW - 2 * padX, height: 1.5, background: INK })} />
          {bars.map((b, i) => {
            const cx = padX + i * colW + colW / 2;
            const y1 = base - b.to * k;
            const y0 = base - b.from * k;
            const net = b.kind === "net";
            const next = bars[i + 1];
            return (
              <div key={b.label}>
                {/* value */}
                <div
                  className={net ? "font-serif" : undefined}
                  style={abs(cx - colW / 2 - 12, y1 - (net ? 32 : 22), {
                    width: colW + 24,
                    textAlign: "center",
                    fontSize: net ? 24 : 14,
                    fontWeight: net ? 400 : 700,
                    color: net ? ORANGE : b.kind === "down" ? MUTED : INK,
                    fontVariantNumeric: "tabular-nums",
                  })}
                >
                  {net ? "S$213,000" : b.kind === "down" ? `(${fmtK(b.v)})` : fmtK(b.v)}
                </div>
                {/* bar */}
                <div style={abs(cx - barW / 2, y1, { width: barW, height: Math.max(2, y0 - y1), borderRadius: 4, background: fill(b.kind), boxShadow: net ? "0 8px 18px rgba(255,97,0,0.28)" : undefined })} />
                {/* connector to the next bar */}
                {next && (
                  <div
                    style={abs(cx + barW / 2, base - (b.kind === "down" ? b.from : b.to) * k, {
                      width: colW - barW,
                      borderTop: `1px dashed #BFB3A9`,
                    })}
                  />
                )}
                {/* label */}
                <div style={abs(cx - colW / 2, base + 10, { width: colW, textAlign: "center" })}>
                  <div style={{ fontSize: 12.5, fontWeight: net || b.kind === "total" ? 700 : 600, color: net ? DEEP : INK, lineHeight: 1.25 }}>{b.label}</div>
                </div>
              </div>
            );
          })}
          {/* room to scale, along the bottom of the chart card */}
          <div
            style={abs(padX - 8, h - 70, {
              width: leftW - 2 * padX + 16,
              height: 56,
              borderRadius: 12,
              background: "linear-gradient(90deg, #FFE3D2 0%, #FFF1E8 100%)",
              borderLeft: `4px solid ${ORANGE}`,
              boxSizing: "border-box",
              padding: "0 16px 0 12px",
              display: "flex",
              alignItems: "center",
              gap: 12,
            })}
          >
            <span style={{ flexShrink: 0, width: 32, height: 32, borderRadius: 999, background: ORANGE, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 10px rgba(255,97,0,0.3)" }}>
              <TrendingUp size={17} strokeWidth={2.5} color="#FFFFFF" />
            </span>
            <span style={{ fontSize: 13.5, lineHeight: 1.35, color: INK }}>
              <b style={{ fontWeight: 700, color: DEEP }}>Room to scale:</b> {V.scale.replace("Covers", "covers")}
            </span>
          </div>
        </div>

        {/* why the number holds up */}
        <div style={abs(rx, top, { width: rightW, height: h, borderRadius: 16, background: SOFT, border: "1px solid #FFE0CF", boxSizing: "border-box", padding: "18px 22px", display: "flex", flexDirection: "column" })}>
          <div style={{ ...caps, fontSize: 11.5 }}>{B.whyLabel}</div>
          <ul style={{ margin: "12px 0 0", padding: 0, listStyle: "none", display: "flex", flexDirection: "column", gap: 12, fontSize: 13.5, lineHeight: 1.42 }}>
            {B.why.map((b) => (
              <li key={b.lead} style={{ display: "flex", gap: 10 }}>
                <span style={{ flexShrink: 0, width: 6, height: 6, marginTop: 7, borderRadius: 1, background: ORANGE }} />
                <span>
                  <b style={{ fontWeight: 700 }}>{b.lead}</b>{b.text}
                </span>
              </li>
            ))}
          </ul>
          <div style={{ flex: 1 }} />
          {workings && (
            <button
              type="button"
              onClick={() => go?.(workings.n)}
              title={`Go to appendix ${workings.letter} (slide ${workings.n})`}
              style={{
                all: "unset",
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

        <div style={abs(X + 4, top + h + 8, { width: leftW, fontSize: 11, color: MUTED })}>{V.note}</div>
      </div>
    </PptxSlide>
  );
}

/** `workings`: the appendix slide with the full workings, and how to go there. */
export function ValueSlide(props: { slide: DeckSlide; workings?: { n: number; letter: string }; go?: (n: number) => void }) {
  return <ValueBridge {...props} />;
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
  },
  compare: [
    ["", "Incremental Revenue", "Reduced Cost"],
    ["Annual benefits", "S$288,000", "S$145,800"],
    ["Less additional operating costs", "(S$75,000)", "(S$75,000)"],
    ["Net annual benefit", "S$213,000", "S$70,800"],
  ],
  notes: [
    "Estimated figures to serve as a proxy to demonstrate income-approach financial valuation. Not based on MariBank’s real data.",
    "*Mari Invest: costs are netted off in a 0.3% net fee margin.",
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

      <div style={abs(left, 470, { width: lw, height: 86, borderRadius: 12, background: SOFT, border: "1px solid #FFE0CF", boxSizing: "border-box", padding: "10px 14px" })}>
        <div style={{ ...caps, fontSize: 11.5 }}>{K.opex.title}</div>
        <div style={{ marginTop: 7, display: "flex", flexWrap: "wrap", gap: 6 }}>
          {K.opex.items.map((t) => (
            <span key={t} style={{ borderRadius: 999, background: "#FFFFFF", border: "1px solid #FFD9C4", padding: "2px 9px", fontSize: 12, color: INK, whiteSpace: "nowrap" }}>
              {t}
            </span>
          ))}
        </div>
      </div>

      <div style={abs(left, 576, { width: W, display: "flex", flexDirection: "column", gap: 2, fontSize: 11.5, lineHeight: 1.4, color: MUTED })}>
        {K.notes.map((n) => (
          <div key={n}>{n}</div>
        ))}
      </div>
    </div>
  );
}

/**
 * Slide 4, "01 Introduction to MariBank", in the layout of the group's PDF deck (page 3).
 * Left: the app, then where MariBank sits in Sea Group and why a digital bank holds so much data.
 * Right: what MariBank is, its objectives (read from data/deck.json) and our scope.
 */
import type { CSSProperties } from "react";
import { ArrowRight, CreditCard, Database, Gamepad2, Link2, ShoppingBag, Smartphone, Smile } from "lucide-react";
import type { DeckShape, DeckSlide } from "@/components/deck/types";
import { C, Footer, Frame, abs, bySize, run0, shapes, textOf } from "./Covers";

/** Wording that is on this slide only (not in the .pptx). */
const INTRO = {
  title: "MariBank’s business model and objectives are a natural fit for data-driven personalisation",
  facts: [
    { icon: "link", text: "Digital bank under Sea Group, with ecosystem ties to Shopee, Garena and Monee." },
    { icon: "smile", text: "Focused on simple, accessible and rewarding financial services." },
  ],
  group: "Sea Group",
  companies: ["Shopee", "Garena", "Monee"],
  ties: "Customers already shop, play and pay in Sea’s apps.",
  digital: "No branches, all digital",
  touchpoints: [
    { icon: Smartphone, label: "App" },
    { icon: CreditCard, label: "Card" },
    { icon: ShoppingBag, label: "Shopee", eco: true },
    { icon: Gamepad2, label: "Garena", eco: true },
  ],
  digitalNote: "Every account, card and payment runs through the app, so each touchpoint is data. The ecosystem adds even more.",
  /** Sub-objectives reworded on this slide (by number); the rest come from the .pptx. */
  subs: { 2: "Product uptake (e.g. deposits, cards, instant loans)" } as Record<number, string>,
  scope: "Singapore consumer banking",
  proposed: { label: "Proposed innovation", text: "Hyperpersonalisation to help the bank improve on some of its key objectives." },
};

// ---------- reading the objectives and products from the deck -------------------
const within = (box: DeckShape, e: DeckShape) =>
  e !== box && e.x >= box.x - 0.02 && e.y >= box.y - 0.02 && e.x + e.w <= box.x + box.w + 0.02 && e.y + e.h <= box.y + box.h + 0.02;
const textsIn = (s: DeckSlide, box: DeckShape) => shapes(s).filter((e) => e.text && textOf(e) && within(box, e));
const boxes = (s: DeckSlide, fill: string) => shapes(s).filter((e) => e.geom === "roundRect" && e.fill?.color?.toUpperCase() === fill);
/** Labels of the pills (small rounded boxes with a label on top) inside a box, left to right. */
const pillsIn = (s: DeckSlide, box: DeckShape | undefined) =>
  box
    ? shapes(s)
        .filter((e) => e.geom === "roundRect" && e.h < 0.6 && within(box, e))
        .sort((a, b) => a.x - b.x)
        .map((pill) => textOf(textsIn(s, pill)[0]))
        .filter(Boolean)
    : [];

function introContent(slide: DeckSlide) {
  const header = textOf(bySize(slide, 18)).match(/^(\S+)\s+([\s\S]*)$/);
  const primary = boxes(slide, "#FF6100").sort((a, b) => b.w * b.h - a.w * a.h)[0];
  const scope = boxes(slide, "#2B2420")[0];
  const levers = pillsIn(slide, primary);
  const primaryTexts = primary ? textsIn(slide, primary).filter((e) => !levers.includes(textOf(e))) : [];
  return {
    num: header?.[1] ?? "01",
    label: header?.[2] ?? "Introduction to MariBank",
    primaryLabel: textOf(primaryTexts.find((e) => run0(e)?.font !== "serif")) || "Primary objective",
    primaryName: textOf(primaryTexts.find((e) => run0(e)?.font === "serif")) || "Bank profitability",
    levers,
    subs: boxes(slide, "#FFFFFF")
      .filter((b) => b.h > 1)
      .sort((a, b) => a.x - b.x)
      .map((b, i) => INTRO.subs[i + 1] ?? textsIn(slide, b).map(textOf).sort((x, y) => y.length - x.length)[0] ?? ""),
    products: pillsIn(slide, scope),
  };
}

// ---------- the slide -----------------------------------------------------------
const L = { x: 64, w: 336 };
const R = { x: 424, w: 792 };
const CHIP = 70;
const caps: CSSProperties = { fontSize: 11.5, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase" };
const center: CSSProperties = { display: "flex", alignItems: "center", justifyContent: "center" };

/**
 * The mark for hyperpersonalisation, "a segment of one": a crowd of customers as a ring of dots, with one of
 * them singled out in the middle. Every customer gets their own offer, not a segment's.
 */
function HyperMark() {
  const step = 11;
  const start = 10;
  const mid = 2;
  return (
    <svg width={64} height={64} viewBox="0 0 64 64" aria-label="Hyperpersonalisation: a segment of one" role="img">
      <rect x={0.5} y={0.5} width={63} height={63} rx={16} fill="#FFFFFF" stroke="#FFD2B8" />
      {Array.from({ length: 25 }, (_, k) => {
        const r = Math.floor(k / 5);
        const col = k % 5;
        if (Math.max(Math.abs(r - mid), Math.abs(col - mid)) < 2) return null; // the space around the one
        return <circle key={k} cx={start + col * step} cy={start + r * step} r={2.3} fill="#E2D5CB" />;
      })}
      <circle cx={32} cy={32} r={16} fill="none" stroke={C.orange} strokeWidth={1.2} strokeDasharray="2.5 2.5" opacity={0.6} />
      <circle cx={32} cy={32} r={12.5} fill={C.orange} />
      <circle cx={32} cy={28.4} r={3.4} fill="#FFFFFF" />
      <path d="M 25.8 38.6 a 6.2 5.6 0 0 1 12.4 0 Z" fill="#FFFFFF" />
    </svg>
  );
}

const Label = ({ text, top }: { text: string; top: number }) => (
  <div className="font-sans" style={abs(R.x, top, { fontSize: 14, fontWeight: 600, color: C.deep })}>
    {text}
  </div>
);

/** The slide after this one, for the button under the concluding sentence. */
export interface NextSlide {
  n: number;
  label: string;
}

export function IntroSlide({ slide, next, go }: { slide: DeckSlide; next?: NextSlide; go?: (n: number) => void }) {
  const c = introContent(slide);
  const footer = textOf(shapes(slide).find((e) => e.y > 6.95 && textOf(e).length > 3));
  const subW = (R.w - 3 * 12) / 4;
  const factW = (R.w - 16) / 2;
  return (
    <Frame bg={C.cream}>
      {/* header */}
      <div style={abs(64, 30, { display: "flex", alignItems: "baseline", gap: 12 })}>
        <span className="font-serif" style={{ fontSize: 28, fontWeight: 300, color: C.orange, lineHeight: 1 }}>
          {c.num}
        </span>
        <span className="font-sans" style={{ fontSize: 14, fontWeight: 600, color: C.deep }}>
          {c.label}
        </span>
      </div>
      <div className="font-serif" style={abs(62, 70, { width: 1100, fontSize: 38, lineHeight: 1.15, color: C.ink })}>
        {INTRO.title}
      </div>

      {/* left: the app */}
      <div style={abs(L.x, 186, { width: L.w, height: 150, borderRadius: 16, overflow: "hidden" })}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/slides/intro-phone.jpg" alt="The MariBank app on a phone" draggable={false} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 38%" }} />
        <div style={abs(12, 106, { background: "#FFFFFF", borderRadius: 10, padding: "5px 10px", boxShadow: "0 2px 8px rgba(42,33,28,0.15)" })}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/deck-media/image-3-2.png" alt="MariBank" draggable={false} style={{ display: "block", height: 20 }} />
        </div>
      </div>

      {/* left: Sea Group, and a bank with no branches */}
      <div className="font-sans" style={abs(L.x, 348, { width: L.w, height: 280, background: "#FFFFFF", border: `1px solid ${C.rule}`, borderRadius: 16, boxSizing: "border-box" })}>
        <div style={abs(16, 14, { ...caps, color: C.deep })}>Part of {INTRO.group}</div>
        <svg style={abs(16, 36)} width={304} height={78} aria-hidden>
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M 152 24 V 35 H ${i * (CHIP + 8) + CHIP / 2} V 46`} fill="none" stroke="#C9BCB2" strokeWidth={1.2} />
          ))}
        </svg>
        <div style={abs(16 + 152 - 60, 36, { ...center, width: 120, height: 24, borderRadius: 999, background: C.ink, color: "#FFFFFF", fontSize: 12, fontWeight: 700 })}>
          {INTRO.group}
        </div>
        {[...INTRO.companies, "MariBank"].map((name, i) => {
          const bank = name === "MariBank";
          return (
            <div
              key={name}
              style={abs(16 + i * (CHIP + 8), 82, {
                ...center,
                width: CHIP,
                height: 30,
                borderRadius: 8,
                background: bank ? C.orange : C.peach,
                color: bank ? "#FFFFFF" : C.ink,
                fontSize: 12,
                fontWeight: 700,
                boxShadow: bank ? "0 4px 10px rgba(255,97,0,0.25)" : undefined,
              })}
            >
              {name}
            </div>
          );
        })}
        <div style={abs(16, 124, { width: 304, fontSize: 12.5, lineHeight: 1.4, color: C.ink })}>{INTRO.ties}</div>
        <div style={abs(16, 150, { width: 304, height: 1, background: C.rule })} />
        <div style={abs(16, 162, { ...caps, color: C.deep })}>{INTRO.digital}</div>
        <div style={abs(16, 184, { width: 304, display: "flex", alignItems: "flex-start", justifyContent: "space-between" })}>
          {INTRO.touchpoints.map(({ icon: Icon, label, eco }) => (
            <div key={label} style={{ width: 48, display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
              <span
                style={{
                  ...center,
                  width: 30,
                  height: 30,
                  borderRadius: 999,
                  background: eco ? "#FFFFFF" : C.peach,
                  border: eco ? `1.5px dashed ${C.orange}` : undefined,
                  boxSizing: "border-box",
                }}
              >
                <Icon size={15} strokeWidth={2} color={C.orange} />
              </span>
              <span style={{ fontSize: 10.5, color: C.muted }}>{label}</span>
            </div>
          ))}
          <ArrowRight size={16} strokeWidth={2} color={C.muted} style={{ marginTop: 7 }} />
          <div style={{ width: 48, display: "flex", flexDirection: "column", alignItems: "center", gap: 3 }}>
            <span style={{ ...center, width: 30, height: 30, borderRadius: 999, background: C.orange }}>
              <Database size={15} strokeWidth={2} color="#FFFFFF" />
            </span>
            <span style={{ fontSize: 10.5, fontWeight: 700, color: C.ink }}>Data</span>
          </div>
        </div>
        <div style={abs(16, 238, { width: 304, fontSize: 11.5, lineHeight: 1.35, color: C.muted })}>{INTRO.digitalNote}</div>
      </div>

      {/* right: what MariBank is */}
      {INTRO.facts.map((f, i) => (
        <div
          key={f.text}
          className="font-sans"
          style={abs(R.x + i * (factW + 16), 186, {
            width: factW,
            height: 56,
            borderRadius: 14,
            background: C.peach,
            boxSizing: "border-box",
            padding: "0 18px",
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontSize: 14,
            lineHeight: 1.4,
            color: C.ink,
          })}
        >
          <span style={{ ...center, flexShrink: 0, width: 34, height: 34, borderRadius: 999, background: f.icon === "link" ? C.orange : "#FFC53A" }}>
            {f.icon === "link" ? <Link2 size={17} strokeWidth={2.25} color="#FFFFFF" /> : <Smile size={19} strokeWidth={2.25} color={C.ink} />}
          </span>
          {f.text}
        </div>
      ))}

      {/* right: scope on its own bar; the four products look the same */}
      <div
        className="font-sans"
        style={abs(R.x, 254, {
          width: R.w,
          height: 46,
          borderRadius: 12,
          background: "#FFFFFF",
          border: `1px solid ${C.taupe}`,
          color: C.ink,
          boxSizing: "border-box",
          padding: "0 12px 0 20px",
          display: "flex",
          alignItems: "center",
          gap: 8,
        })}
      >
        <span style={{ ...caps, fontSize: 12.5, color: C.deep, marginRight: 4 }}>Scope</span>
        <span style={{ fontSize: 13.5, whiteSpace: "nowrap" }}>{INTRO.scope}</span>
        <span style={{ flex: 1 }} />
        {c.products.map((p) => (
          <span key={p} style={{ background: C.peach, borderRadius: 999, padding: "5px 12px", fontSize: 13, fontWeight: 600, whiteSpace: "nowrap" }}>
            {p}
          </span>
        ))}
      </div>

      {/* right: objectives */}
      <Label text="Business objectives" top={314} />
      <div style={abs(R.x, 337, { width: R.w, height: 1, background: C.ink })} />
      <div
        style={abs(R.x, 346, {
          width: R.w,
          height: 64,
          borderRadius: 12,
          background: C.orange,
          boxSizing: "border-box",
          padding: "0 20px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        })}
      >
        <div>
          <div className="font-sans" style={{ ...caps, fontSize: 12, color: C.ink }}>
            {c.primaryLabel}
          </div>
          <div className="font-serif" style={{ fontSize: 24, lineHeight: 1.1, color: C.ink }}>
            {c.primaryName}
          </div>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          {c.levers.map((l) => (
            <span key={l} className="font-sans" style={{ background: "#FFFFFF", color: C.ink, borderRadius: 999, padding: "7px 16px", fontSize: 14, fontWeight: 600 }}>
              {l}
            </span>
          ))}
        </div>
      </div>

      <Label text={`Supported by ${c.subs.length === 4 ? "four" : c.subs.length} sub-objectives`} top={420} />
      {c.subs.map((t, i) => (
        <div
          key={t}
          style={abs(R.x + i * (subW + 12), 442, {
            width: subW,
            height: 78,
            borderRadius: 12,
            background: "#FFFFFF",
            border: `1px solid ${C.taupe}`,
            boxSizing: "border-box",
            padding: "10px 14px",
            display: "flex",
            gap: 12,
          })}
        >
          <span className="font-serif" style={{ fontSize: 26, fontWeight: 300, lineHeight: 1, color: C.orange }}>
            {i + 1}
          </span>
          <span className="font-sans" style={{ fontSize: 13.5, lineHeight: 1.4, color: C.ink }}>
            {t}
          </span>
        </div>
      ))}

      {/* the concluding sentence: what we propose, and a button on to the next slide */}
      <div
        style={abs(R.x, 534, {
          width: R.w,
          height: 94,
          borderRadius: 16,
          overflow: "hidden",
          background: `linear-gradient(100deg, ${C.peach} 0%, #FFF4EC 55%, #FFFFFF 100%)`,
          border: `1px solid #FFDCC8`,
          boxSizing: "border-box",
        })}
      >
        <div style={abs(22, 15)}>
          <HyperMark />
        </div>
        <div className="font-sans" style={abs(110, 16, { ...caps, color: C.deep })}>
          {INTRO.proposed.label}
        </div>
        <div className="font-serif" style={abs(110, 34, { width: 560, fontSize: 20, lineHeight: 1.25, color: C.ink })}>
          {INTRO.proposed.text}
        </div>
        {next && (
          <button
            type="button"
            onClick={() => go?.(next.n)}
            title={`Next: ${next.label} (slide ${next.n})`}
            aria-label={`Next slide: ${next.label}`}
            style={{
              all: "unset",
              position: "absolute",
              right: 22,
              top: 23,
              width: 46,
              height: 46,
              borderRadius: 999,
              background: C.orange,
              color: "#FFFFFF",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: go ? "pointer" : "default",
              boxShadow: "0 6px 14px rgba(255,97,0,0.3)",
            }}
          >
            <ArrowRight size={20} strokeWidth={2.5} />
          </button>
        )}
      </div>

      <Footer text={footer} n={slide.n} />
    </Frame>
  );
}

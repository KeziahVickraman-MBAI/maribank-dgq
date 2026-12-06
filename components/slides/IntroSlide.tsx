/**
 * Slide 4, "01 Introduction to MariBank", in the layout of the group's PDF deck (page 3).
 * Left: the app, then where MariBank sits in Sea Group and why a digital bank holds so much data.
 * Right: what MariBank is, its objectives (read from data/deck.json) and our scope.
 */
import type { CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, ChevronsDown, CreditCard, Database, Gamepad2, Link2, ShoppingBag, Smartphone, Smile } from "lucide-react";
import type { DeckShape, DeckSlide } from "@/components/deck/types";
import { SectionHeader } from "@/components/deck/SectionHeader";
import { C, Footer, Frame, abs, bySize, run0, shapes, textOf } from "./Covers";

/** Wording that is on this slide only (not in the .pptx). */
const INTRO = {
  title: "MariBank’s business model and objectives are a natural fit for data-driven hyperpersonalisation",
  facts: [
    { icon: "link", text: "Digital bank under Sea Group, with ecosystem ties to Shopee, Garena and Monee." },
    { icon: "smile", text: "Focused on simple, accessible and rewarding financial services products." },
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
  subs: {
    2: "Product uptake (e.g. deposits, cards, instant loans)",
    3: "Engagement, loyalty and retention of existing-to-bank customers",
  } as Record<number, string>,
  /** Phrases set in bold in the sub-objectives. */
  subBold: ["customer acquisition", "Product uptake", "Engagement, loyalty and retention", "Cross-selling"],
  scope: "Singapore, Consumer Banking",
  proposed: {
    label: "Proposed innovation",
    text: "Hyperpersonalisation to help the bank improve on some of its key objectives.",
    focusLead: "Key focus for today",
    focus: "How can we prepare and manage data in MariBank to achieve this hyperpersonalisation?",
  },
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

/** The text with each of the phrases (matched ignoring case) in bold. */
function emphasise(text: string, phrases: string[]) {
  const esc = phrases.map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const re = new RegExp(`(${esc.join("|")})`, "gi");
  return text.split(re).map((part, i) =>
    phrases.some((p) => p.toLowerCase() === part.toLowerCase()) ? (
      <b key={i} style={{ fontWeight: 700 }}>
        {part}
      </b>
    ) : (
      part
    ),
  );
}

// ---------- the slide -----------------------------------------------------------
const L = { x: 64, w: 336 };
const R = { x: 424, w: 792 };
const CHIP = 70;
/** The objectives block: the label's top, the block's height, its orange top (the primary objective) and the strip
 * under it; the sub-objectives fill the rest. */
const OBJ = { y: 324, h: 196, top: 68, band: 26 };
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

/** The slide after this one, for the button under the concluding sentence. */
export interface NextSlide {
  n: number;
  label: string;
}

export function IntroSlide({
  slide,
  next,
  go,
  factLinks,
}: {
  slide: DeckSlide;
  next?: NextSlide;
  go?: (n: number) => void;
  /** Where each fact icon leads: the appendix slides on the ecosystem bank and the business model. */
  factLinks?: (NextSlide | undefined)[];
}) {
  const c = introContent(slide);
  const footer = textOf(shapes(slide).find((e) => e.y > 6.95 && textOf(e).length > 3));
  const factW = (R.w - 16) / 2;
  return (
    <Frame bg={C.cream}>
      <SectionHeader num={c.num} label={c.label} />
      <div className="font-serif" style={abs(58, 69, { width: 1100, fontSize: 37.333, lineHeight: 1.17, color: C.ink })}>
        {INTRO.title}
      </div>

      {/* left: the app */}
      <div style={abs(L.x, 184, { width: L.w, height: 158, borderRadius: 16, overflow: "hidden" })}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/slides/intro-phone.jpg" alt="The MariBank app on a phone" draggable={false} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 38%" }} />
        <div style={abs(12, 106, { background: "#FFFFFF", borderRadius: 10, padding: "5px 10px", boxShadow: "0 2px 8px rgba(42,33,28,0.15)" })}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/deck-media/image-3-2.png" alt="MariBank" draggable={false} style={{ display: "block", height: 20 }} />
        </div>
      </div>

      {/* left: Sea Group, and a bank with no branches */}
      <div className="font-sans" style={abs(L.x, 356, { width: L.w, height: 312, background: "#FFFFFF", border: `1px solid ${C.rule}`, borderRadius: 16, boxSizing: "border-box" })}>
        <div style={abs(16, 16, { ...caps, color: C.deep })}>Part of {INTRO.group}</div>
        <svg style={abs(16, 40)} width={304} height={78} aria-hidden>
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M 152 24 V 35 H ${i * (CHIP + 8) + CHIP / 2} V 46`} fill="none" stroke="#C9BCB2" strokeWidth={1.2} />
          ))}
        </svg>
        <div style={abs(16 + 152 - 60, 40, { ...center, width: 120, height: 24, borderRadius: 999, background: C.ink, color: "#FFFFFF", fontSize: 12, fontWeight: 700 })}>
          {INTRO.group}
        </div>
        {[...INTRO.companies, "MariBank"].map((name, i) => {
          const bank = name === "MariBank";
          return (
            <div
              key={name}
              style={abs(16 + i * (CHIP + 8), 86, {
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
        <div style={abs(16, 132, { width: 304, fontSize: 12.5, lineHeight: 1.4, color: C.ink })}>{INTRO.ties}</div>
        <div style={abs(16, 162, { width: 304, height: 1, background: C.rule })} />
        <div style={abs(16, 178, { ...caps, color: C.deep })}>{INTRO.digital}</div>
        <div style={abs(16, 198, { width: 304, display: "flex", alignItems: "flex-start", justifyContent: "space-between" })}>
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
        <div style={abs(16, 256, { width: 304, fontSize: 11.5, lineHeight: 1.35, color: C.muted })}>{INTRO.digitalNote}</div>
      </div>

      {/* right: what MariBank is */}
      {INTRO.facts.map((f, i) => (
        <div
          key={f.text}
          className="font-sans"
          style={abs(R.x + i * (factW + 16), 184, {
            width: factW,
            height: 60,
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
          {/* each icon opens its appendix slide (the ecosystem bank, the business model) */}
          <button
            type="button"
            onClick={() => factLinks?.[i] && go?.(factLinks[i]!.n)}
            title={factLinks?.[i] ? `See appendix ${factLinks[i]!.label} (slide ${factLinks[i]!.n})` : undefined}
            aria-label={factLinks?.[i] ? `Open appendix ${factLinks[i]!.label}` : undefined}
            style={{
              all: "unset",
              position: "relative",
              ...center,
              flexShrink: 0,
              width: 34,
              height: 34,
              borderRadius: 999,
              background: f.icon === "link" ? C.orange : "#FFC53A",
              cursor: factLinks?.[i] && go ? "pointer" : "default",
              boxShadow: "0 3px 8px rgba(42,33,28,0.15)",
            }}
          >
            {f.icon === "link" ? <Link2 size={17} strokeWidth={2.25} color="#FFFFFF" /> : <Smile size={19} strokeWidth={2.25} color={C.ink} />}
            {factLinks?.[i] && (
              <span style={{ ...center, position: "absolute", right: -4, bottom: -4, width: 15, height: 15, borderRadius: 999, background: "#FFFFFF", boxShadow: "0 1px 3px rgba(42,33,28,0.25)" }}>
                <ArrowUpRight size={10} strokeWidth={2.75} color={C.ink} />
              </span>
            )}
          </button>
          {f.text}
        </div>
      ))}

      {/* right: scope on its own bar; the four products look the same */}
      <div
        className="font-sans"
        style={abs(R.x, 260, {
          width: R.w,
          height: 48,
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
        <span style={{ ...caps, fontSize: 12, letterSpacing: "0.1em", color: C.deep, marginRight: 2, whiteSpace: "nowrap" }}>Project scope</span>
        <span style={{ fontSize: 13, whiteSpace: "nowrap" }}>{INTRO.scope}</span>
        <span style={{ flex: 1 }} />
        {c.products.map((p) => (
          <span key={p} style={{ background: C.peach, borderRadius: 999, padding: "5px 10px", fontSize: 12.5, fontWeight: 600, whiteSpace: "nowrap" }}>
            {p}
          </span>
        ))}
      </div>

      {/* right: objectives as one block: the primary objective on top, its four sub-objectives as the columns beneath */}
      <div className="font-sans" style={abs(R.x, OBJ.y, { fontSize: 14, fontWeight: 600, color: C.deep })}>
        Business objectives
      </div>
      <div
        className="font-sans"
        style={abs(R.x, OBJ.y + 22, {
          width: R.w,
          height: OBJ.h,
          borderRadius: 14,
          overflow: "hidden",
          border: "1px solid #FFD2B8",
          boxSizing: "border-box",
          background: "#FFF8F3",
          boxShadow: "0 8px 20px rgba(255,97,0,0.08)",
        })}
      >
        {/* the primary objective and its three levers */}
        <div style={abs(0, 0, { width: "100%", height: OBJ.top, background: C.orange, boxSizing: "border-box", padding: "0 20px", display: "flex", alignItems: "center", justifyContent: "space-between" })}>
          <div>
            <div className="font-serif" style={{ fontSize: 25, lineHeight: 1.1, color: C.ink }}>
              {c.primaryName}
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            {c.levers.map((l) => (
              <span key={l} style={{ background: "#FFFFFF", color: C.ink, borderRadius: 999, padding: "6px 14px", fontSize: 13.5, fontWeight: 600 }}>
                {l}
              </span>
            ))}
          </div>
        </div>
        {/* the hinge between the two */}
        <div style={abs(0, OBJ.top, { ...center, width: "100%", height: OBJ.band, background: C.peach, gap: 8, color: C.deep })}>
          <ChevronsDown size={13} strokeWidth={2.5} />
          <span style={{ ...caps, fontSize: 10.5 }}>Supported by {c.subs.length === 4 ? "four" : c.subs.length} sub-objectives</span>
          <ChevronsDown size={13} strokeWidth={2.5} />
        </div>
        {/* the four sub-objectives */}
        <div style={abs(0, OBJ.top + OBJ.band, { width: "100%", height: OBJ.h - OBJ.top - OBJ.band - 2, display: "flex" })}>
          {c.subs.map((t, i) => (
            <div
              key={t}
              style={{
                flex: 1,
                display: "flex",
                alignItems: "flex-start", // top-aligned: numbers and first lines sit on one line across the row
                gap: 10,
                padding: "12px 16px 0",
                borderLeft: i ? "1px solid #FFD9C4" : undefined,
              }}
            >
              <span className="font-serif" style={{ fontSize: 26, fontWeight: 300, lineHeight: 1, color: C.orange }}>
                {i + 1}
              </span>
              <span style={{ fontSize: 13.5, lineHeight: 1.38, color: C.ink }}>{emphasise(t, INTRO.subBold)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* the concluding sentence: what we propose, and a button on to the next slide */}
      <div
        style={abs(R.x, 550, {
          width: R.w,
          height: 118,
          borderRadius: 16,
          overflow: "hidden",
          background: `linear-gradient(100deg, ${C.peach} 0%, #FFF4EC 55%, #FFFFFF 100%)`,
          border: `1px solid #FFDCC8`,
          boxSizing: "border-box",
        })}
      >
        <div style={abs(22, 9)}>
          <HyperMark />
        </div>
        <div className="font-sans" style={abs(110, 12, { ...caps, color: C.deep })}>
          {INTRO.proposed.label}
        </div>
        <div className="font-serif" style={abs(110, 29, { width: 470, fontSize: 18.5, lineHeight: 1.2, color: C.ink })}>
          {INTRO.proposed.text}
        </div>
        {/* what today's talk is about: the data that makes it possible */}
        <div
          className="font-sans"
          style={abs(0, 82, {
            width: R.w,
            height: 36,
            background: "rgba(255,255,255,0.78)",
            borderTop: "1px solid #FFDCC8",
            boxSizing: "border-box",
            padding: "0 22px",
            display: "flex",
            alignItems: "center",
            gap: 12,
          })}
        >
          <span style={{ flexShrink: 0, borderRadius: 999, background: C.orange, color: "#FFFFFF", padding: "3px 10px", fontSize: 10.5, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" }}>
            {INTRO.proposed.focusLead}
          </span>
          <span style={{ fontSize: 13.5, fontWeight: 600, color: C.ink, whiteSpace: "nowrap" }}>{INTRO.proposed.focus}</span>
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
              top: 18,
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

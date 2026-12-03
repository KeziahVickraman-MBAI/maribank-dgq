"use client";

/**
 * "Meet Daniel": the subheader slide that introduces the running example, drawn like the thank-you slide (orange,
 * big serif title, swoosh, the phone photo on the right). Daniel and his payment come from the data flow walkthrough
 * (data/foundation.ts, WALKTHROUGH); the offer is the 0% FX fee Mari Credit Card prompt in its last beats.
 * The three tiles say what the next slides show; their slide numbers are looked up from the deck order.
 */
import { useDeckNav } from "@/components/deck/Journey";
import type { NewProps } from "@/components/new/ui";
import { C, Frame, Swoosh, abs } from "./Covers";

/** His payment and offer, from the data flow walkthrough (data/foundation.ts, WALKTHROUGH). */
const FLOW = [
  { label: "His payment", title: "A flight, paid in yen", text: "Mari Debit Card, merchant code 4511 (airlines)" },
  { label: "His data", title: "Checked at two gates", text: "Format first, then consent and eligibility" },
  { label: "His offer", title: "0% FX fee Mari Credit Card", text: "Sent only if the checks pass" },
];
const TILES = [
  { from: "new-have-gap", to: "new-09", text: "The data behind his offer: what we hold, which fields matter, how his record flows" },
  { from: "new-policies", to: "new-stakeholders", text: "What keeps it binding: policies, culture and named owners" },
  { from: "new-classify", to: "new-remediate", text: "Where it breaks in our test, and how each failure is fixed" },
];

export function DanielSlide(_: NewProps) {
  const { goId, numOf } = useDeckNav();
  return (
    <Frame bg={C.orange}>
      {FLOW.map((f, i) => (
        <div key={f.label}>
          <div className="font-sans" style={{ ...abs(700, 96 + i * 186, { width: 520, height: 140 }), boxSizing: "border-box", background: i === 2 ? "#2B2420" : "#fff", color: i === 2 ? "#fff" : "#2B2420", borderRadius: 14, padding: "20px 26px" }}>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: i === 2 ? "#FF6100" : "#C74400" }}>{f.label}</div>
            <div className="font-serif" style={{ fontSize: 30, lineHeight: 1.12, marginTop: 8 }}>{f.title}</div>
            <div style={{ fontSize: 15, lineHeight: 1.35, marginTop: 8, opacity: 0.85 }}>{f.text}</div>
          </div>
          {i < 2 && (
            <div className="font-serif" style={{ ...abs(944, 236 + i * 186, { width: 32, height: 46 }), color: "#fff", fontSize: 40, lineHeight: "46px", textAlign: "center" }}>↓</div>
          )}
        </div>
      ))}
      <div className="font-sans text-white" style={abs(64, 74, { fontSize: 14, fontWeight: 700, letterSpacing: "0.16em", textTransform: "uppercase" })}>
        Our running example
      </div>
      <div className="font-serif text-white" style={abs(58, 108, { fontSize: 118, lineHeight: 1, letterSpacing: "-0.01em", whiteSpace: "nowrap" })}>
        Meet <span style={{ fontStyle: "italic" }}>Daniel</span>
      </div>
      <Swoosh left={60} top={236} width={400} tail="end" />
      <div className="font-serif text-white" style={abs(64, 288, { fontSize: 32, fontStyle: "italic", fontWeight: 300, width: 560, lineHeight: 1.15 })}>
        A Mari Savings customer, with no credit card yet
      </div>
      <div className="font-sans text-white" style={abs(64, 372, { width: 540, fontSize: 18, lineHeight: 1.45 })}>
        He pays for a flight in yen with his Mari Debit Card. The end product for him is a 0% FX fee Mari Credit Card offer, shown only if his data is right and his consent is on file.
      </div>
      <div className="font-sans text-white" style={abs(64, 506, { fontSize: 12, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase" })}>
        What the next slides show
      </div>
      {TILES.map((t, i) => {
        const a = numOf(t.from);
        const b = numOf(t.to);
        return (
          <button
            key={t.from}
            type="button"
            onClick={() => goId(t.from)}
            className="font-sans"
            style={{ all: "unset", cursor: "pointer", boxSizing: "border-box", ...abs(64 + i * 190, 530, { width: 178, height: 124 }), background: "#fff", color: "#2B2420", borderRadius: 10, padding: "10px 12px" }}
          >
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "#C74400" }}>{a === b ? `Slide ${a}` : `Slides ${a}–${b}`}</div>
            <div style={{ fontSize: 13.5, lineHeight: 1.3, marginTop: 5 }}>{t.text}</div>
          </button>
        );
      })}
    </Frame>
  );
}

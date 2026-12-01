"use client";

import { PptxSlide } from "@/components/deck/PptxSlide";
import type { DeckSlide } from "@/components/deck/types";
import { Phone } from "@/components/phone/Phone";
import { ChecksList, DataToggle, GateSwitch, ResultBadge, ScenarioChips, type DemoState } from "@/components/demo/Demo";
import type { ComponentId } from "@/data/scenarios";
import deckData from "@/data/deck.json";

const IN = 96;
/** The demo frame on slide 4, from the deck: x 7.5", y 1.95", 5.2" x 4.9". */
const FRAME = { x: 7.5, y: 1.95, w: 5.2, h: 4.9 };
/** The three component cards on slide 4 (x 0.6", w 6.3", h 1.15"). */
const CARDS: { id: ComponentId; y: number }[] = [
  { id: "crosssell", y: 2.35 },
  { id: "targeting", y: 3.62 },
  { id: "dashboard", y: 4.89 },
];
/** Phone at the deck's size (1.94" x 3.77"). */
const PHONE_SCALE = (3.77 * IN) / 620;

const inFrame = (e: { x: number; y: number; w: number; h: number }) =>
  e.x >= FRAME.x - 0.01 && e.y >= FRAME.y + 0.4 && e.x + e.w <= FRAME.x + FRAME.w + 0.01 && e.y + e.h <= FRAME.y + FRAME.h + 0.01;

/**
 * Slide 4 drawn from the deck, with the static phone picture and the
 * "Replace this frame with the live Vercel app" caption swapped for the live demo.
 */
export function Slide04({ demo, slide }: { demo: DemoState; slide?: DeckSlide }) {
  const base = slide ?? ((deckData as unknown as { slides: DeckSlide[] }).slides[3]);
  const s: DeckSlide = {
    ...base,
    elements: base.elements.filter((e) => !(inFrame(e) && (e.t === "pic" || (e.t === "shape" && e.text && !e.fill)))),
  };
  return (
    <PptxSlide slide={s}>
      {CARDS.map((c) => {
        const active = demo.component === c.id;
        return (
          <button
            key={c.id}
            onClick={() => demo.setComponent(c.id)}
            aria-pressed={active}
            aria-label={`Show component ${c.id}`}
            className="absolute cursor-pointer rounded-[8px] transition-[outline-color]"
            style={{
              left: 0.6 * IN,
              top: c.y * IN,
              width: 6.3 * IN,
              height: 1.15 * IN,
              outline: `2px solid ${active ? "#2B2420" : "transparent"}`,
              outlineOffset: 3,
            }}
          />
        );
      })}

      <div className="absolute" style={{ left: 7.72 * IN, top: 2.5 * IN }}>
        <Phone result={demo.result} scale={PHONE_SCALE} />
      </div>

      <div className="absolute flex flex-col gap-[8px]" style={{ left: 9.86 * IN, top: 2.5 * IN, width: 2.66 * IN, height: 3.8 * IN }}>
        <DataToggle demo={demo} />
        <GateSwitch demo={demo} />
        <ScenarioChips demo={demo} />
        <div>
          <ResultBadge result={demo.result} />
        </div>
        <ChecksList result={demo.result} dense />
      </div>

      <div
        className="absolute flex items-center justify-center text-center font-sans text-muted"
        style={{ left: 7.7 * IN, top: 6.33 * IN, width: 4.8 * IN, height: 0.48 * IN, fontSize: 14, lineHeight: 1.15 }}
        aria-live="polite"
      >
        {demo.result.caption}
      </div>
    </PptxSlide>
  );
}

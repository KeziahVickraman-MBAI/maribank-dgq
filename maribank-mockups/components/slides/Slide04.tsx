"use client";

import { Box, Header, Label, RADIUS, Slide, T, inch } from "./primitives";
import { SLIDES } from "@/data/deck";
import type { ComponentId } from "@/data/scenarios";
import { Phone } from "@/components/phone/Phone";
import { ChecksList, DataToggle, GateSwitch, ResultBadge, ScenarioChips, useDemo } from "@/components/demo/Demo";

const CARDS: { id: ComponentId; n: number; y: number; title: string; desc: string; example: string; fill: string; num: string; text: string }[] = [
  { id: "crosssell", n: 1, y: 2.35, title: "Cross-sell", desc: "A prompt to take another product, triggered by behaviour.", example: "Example: Instant Loan after a large card purchase", fill: "#FF6100", num: "#FFFFFF", text: "#FFFFFF" },
  { id: "targeting", n: 2, y: 3.62, title: "Data-driven consumer targeting", desc: "Choosing who receives which campaign, measured against a holdout group.", example: "Example: Card activation; birthday treat", fill: "#2B2420", num: "#FFFFFF", text: "#FFFFFF" },
  { id: "dashboard", n: 3, y: 4.89, title: "Customer experience: dashboard", desc: "An in-app view of each customer’s own spending by category.", example: "Example: “My spending this month”", fill: "#FFE9DD", num: "#FF6100", text: "#2B2420" },
];

/** Phone sized as on the deck (1.94" x 3.77"). */
const PHONE_SCALE = inch(3.77) / 620;

export function Slide04() {
  const demo = useDemo("targeting");
  const meta = SLIDES[3];
  return (
    <Slide page={4}>
      <Header num={meta.num!} label={meta.label!} title={meta.title} />

      <Box x={0.6} y={2.0} w={6.0} h={0.3}>
        <Label>Our innovation: three components</Label>
      </Box>

      {CARDS.map((c) => {
        const active = demo.component === c.id;
        return (
          <button
            key={c.id}
            onClick={() => demo.setComponent(c.id)}
            aria-pressed={active}
            className="absolute text-left transition-shadow"
            style={{
              left: inch(0.6),
              top: inch(c.y),
              width: inch(6.3),
              height: inch(1.15),
              background: c.fill,
              borderRadius: RADIUS,
              outline: active ? "2px solid #2B2420" : "none",
              outlineOffset: 3,
            }}
          >
            <Box x={0.2} y={0.1} w={0.6} h={0.9}>
              <T size={36} serif color={c.num}>
                {c.n}
              </T>
            </Box>
            <Box x={0.9} y={0.1} w={5.25} h={0.32}>
              <T size={15} bold color={c.text}>
                {c.title}
              </T>
            </Box>
            <Box x={0.9} y={0.42} w={5.25} h={0.32}>
              <T size={12} color={c.text}>
                {c.desc}
              </T>
            </Box>
            <Box x={0.9} y={0.76} w={5.25} h={0.3}>
              <T size={11.5} italic color={c.text}>
                {c.example}
              </T>
            </Box>
          </button>
        );
      })}

      <Box x={0.6} y={6.2} w={6.3} h={0.65} className="bg-cream" style={{ borderRadius: RADIUS }} />
      <Box x={0.8} y={6.2} w={6.0} h={0.65} anchor="ctr">
        <span>
          <T size={12} bold>
            One engine, one data foundation.
          </T>
          <T size={12}> At most one pre-approved prompt a day; every response returns as data.</T>
        </span>
      </Box>

      {/* Demo frame: cream, dashed orange, as on the slide */}
      <Box
        x={7.5}
        y={1.95}
        w={5.2}
        h={4.9}
        className="bg-cream"
        style={{ border: "1.5px dashed #FF6100", borderRadius: inch(0.1) }}
      />
      <Box x={7.5} y={2.15} w={5.2} h={0.3}>
        <Label spc={200} center>
          Interactive demo
        </Label>
      </Box>

      <Box x={7.72} y={2.5} w={1.94} h={3.77}>
        <Phone result={demo.result} scale={PHONE_SCALE} />
      </Box>

      <Box x={9.86} y={2.5} w={2.66} h={3.8} className="flex flex-col gap-[8px]">
        <DataToggle demo={demo} />
        <GateSwitch demo={demo} />
        <ScenarioChips demo={demo} />
        <div>
          <ResultBadge result={demo.result} />
        </div>
        <ChecksList result={demo.result} dense />
      </Box>

      <Box x={7.7} y={6.33} w={4.8} h={0.48} anchor="ctr" className="text-center">
        <T size={10.5} color="#6F665F" style={{ lineHeight: 1.15 }}>
          {demo.result.caption}
        </T>
      </Box>
    </Slide>
  );
}

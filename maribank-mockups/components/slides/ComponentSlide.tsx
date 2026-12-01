import { Box, Bullets, Header, Label, RADIUS, Slide, T, pt } from "./primitives";
import { COMPONENT_SLIDES, SLIDES } from "@/data/deck";

/** Slides 12, 13 and 14: one layout, measurements from the .pptx. */
export function ComponentSlide({ n }: { n: 12 | 13 | 14 }) {
  const meta = SLIDES[n - 1];
  const c = COMPONENT_SLIDES[n];
  const card = (x: number, fill: string, border?: string) => (
    <Box x={x} y={3.6} w={2.86} h={2.5} style={{ background: fill, borderRadius: RADIUS, border: border ? `1px solid ${border}` : undefined }} />
  );
  return (
    <Slide page={n}>
      <Header num={meta.num!} label={meta.label!} title={meta.title} />

      {/* Row 1 */}
      <Box x={0.6} y={2.0} w={5.7} h={1.4} className="bg-peach" style={{ borderRadius: RADIUS }} />
      <Box x={0.78} y={2.08} w={3.0} h={0.3}>
        <Label>What it is</Label>
      </Box>
      <Box x={0.78} y={2.36} w={5.35} h={0.55}>
        <T size={12.5}>{c.whatItIs}</T>
      </Box>
      <Box x={0.78} y={2.95} w={5.35} h={0.4}>
        <T size={11.5} italic color="#6F665F">
          {c.example}
        </T>
      </Box>

      <Box x={6.45} y={2.0} w={2.1} h={1.4} className="bg-orange" style={{ borderRadius: RADIUS }} />
      <Box x={6.6} y={2.06} w={1.85} h={0.6}>
        <T size={28} serif color="#FFFFFF">
          {c.value}
        </T>
      </Box>
      <Box x={6.6} y={2.68} w={1.85} h={0.3}>
        <T size={11.5} bold color="#FFFFFF" className="whitespace-pre">
          {c.valueSub}
        </T>
      </Box>
      <Box x={6.6} y={2.96} w={1.85} h={0.4}>
        <T size={10} color="#FFFFFF">
          {c.valueNote}
        </T>
      </Box>

      <Box x={8.7} y={2.0} w={4.0} h={1.4} className="bg-white" style={{ borderRadius: RADIUS, border: "1px solid #E3D9D1" }} />
      <Box x={8.88} y={2.08} w={3.6} h={0.3}>
        <Label>Accountable owner</Label>
      </Box>
      <Box x={8.88} y={2.36} w={3.65} h={0.35}>
        <T size={14} bold>
          {c.owner}
        </T>
      </Box>
      <Box x={8.88} y={2.72} w={3.65} h={0.62}>
        <T size={11} color="#6F665F">
          {c.ownerNote}
        </T>
      </Box>

      {/* Row 2 */}
      {card(0.6, "#F7F4F1")}
      {card(3.68, "#2B2420")}
      {card(6.76, "#FFFFFF", "#FF6100")}
      {card(9.84, "#FFE9DD")}

      <Box x={0.75} y={3.7} w={2.5} h={0.3}>
        <Label>Data used</Label>
      </Box>
      <Box x={0.75} y={4.02} w={2.56} h={2.0}>
        <Bullets items={c.dataUsed} after={2} />
      </Box>

      <Box x={3.83} y={3.7} w={2.5} h={0.3}>
        <Label>What goes wrong</Label>
      </Box>
      <Box x={3.83} y={4.02} w={2.56} h={1.2}>
        <T size={12} color="#FFFFFF">
          {c.wrong}
        </T>
      </Box>
      <Box x={3.83} y={5.22} w={2.56} h={0.82}>
        <T size={10.5} color="#FFB380">
          {c.rootCause}
        </T>
      </Box>

      <Box x={6.91} y={3.7} w={2.5} h={0.3}>
        <Label>The fix</Label>
      </Box>
      <Box x={6.91} y={4.02} w={2.56} h={2.0}>
        <p style={{ marginBottom: pt(6), lineHeight: 1.2 }}>
          <T size={11.5} bold>
            Tactical:{" "}
          </T>
          <T size={11.5}>{c.tactical}</T>
        </p>
        <p style={{ lineHeight: 1.2 }}>
          <T size={11.5} bold color="#FF6100">
            Strategic:{" "}
          </T>
          <T size={11.5}>{c.strategic}</T>
        </p>
      </Box>

      <Box x={9.99} y={3.7} w={2.6} h={0.3}>
        <Label>Control and threshold</Label>
      </Box>
      <Box x={9.99} y={4.02} w={2.56} h={2.0}>
        <Bullets items={c.control} after={3} />
      </Box>

      {[3.46, 6.54, 9.62].map((x) => (
        <Box key={x} x={x} y={4.6} w={0.22} h={0.5} className="text-center">
          <T size={20} bold color="#FF6100">
            ›
          </T>
        </Box>
      ))}

      <Box x={0.6} y={6.25} w={12.1} h={0.6} className="bg-orange" style={{ borderRadius: RADIUS }} />
      <Box x={0.85} y={6.25} w={11.6} h={0.6} anchor="ctr">
        <T size={15} serif italic color="#FFFFFF">
          {c.takeaway}
        </T>
      </Box>
    </Slide>
  );
}

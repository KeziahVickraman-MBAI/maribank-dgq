import { Box, Header, Slide, T } from "./primitives";
import type { SlideMeta } from "@/data/deck";

/** Slides not yet rebuilt for the web. Title only, copied from the deck. */
export function PlaceholderSlide({ meta }: { meta: SlideMeta }) {
  return (
    <Slide page={meta.n}>
      {meta.num ? (
        <Header num={meta.num} label={meta.label!} title={meta.title} />
      ) : (
        <Box x={0.6} y={0.72} w={12.1} h={1.05}>
          <T size={28} serif>
            {meta.title}
          </T>
        </Box>
      )}
      <Box x={0.6} y={2.0} w={12.1} h={4.85} className="flex items-center justify-center rounded-[8px] border border-dashed border-line bg-cream">
        <T size={14} color="#6F665F">
          [Placeholder] Slide {meta.n} content to be added
        </T>
      </Box>
    </Slide>
  );
}

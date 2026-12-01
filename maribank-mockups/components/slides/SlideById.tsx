"use client";

import { SLIDES } from "@/data/deck";
import { ComponentSlide } from "./ComponentSlide";
import { PlaceholderSlide } from "./PlaceholderSlide";
import { Slide04 } from "./Slide04";

export function SlideById({ n }: { n: number }) {
  if (n === 4) return <Slide04 />;
  if (n === 12 || n === 13 || n === 14) return <ComponentSlide n={n} />;
  return <PlaceholderSlide meta={SLIDES[n - 1]} />;
}

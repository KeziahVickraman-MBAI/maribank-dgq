"use client";

import { Fit } from "@/components/deck/Fit";
import { Slide04 } from "@/components/slides/Slide04";
import { useDemo } from "@/components/demo/Demo";

/** The clean vs dirty data demo with the data quality gate, kept for the data quality slides (unchanged). */
export default function DemoOnly() {
  const demo = useDemo("targeting");
  return (
    <main className="h-dvh w-full bg-white">
      <Fit>
        <Slide04 demo={demo} />
      </Fit>
    </main>
  );
}

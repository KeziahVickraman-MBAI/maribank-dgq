"use client";

import { Fit } from "@/components/deck/Fit";
import { Slide04 } from "@/components/slides/Slide04";
import { useDemo } from "@/components/demo/Demo";

/** Slide 4 on its own, scaled to the window: for embedding the live demo in PowerPoint. */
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

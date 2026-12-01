import { Fit } from "@/components/slides/Fit";
import { Slide04 } from "@/components/slides/Slide04";

/** The live demo on its own: slide 4, scaled to the window. Use this URL inside the slide's demo frame. */
export default function Home() {
  return (
    <main className="h-dvh w-full bg-white">
      <Fit>
        <Slide04 />
      </Fit>
    </main>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { SceneStage } from "./SceneStage";
import { SCENE_ORDER, type SceneSlug } from "./meta";

export function SceneRoute({ slug, present, step, params }: { slug: SceneSlug; present: boolean; step?: number; params?: Record<string, string | undefined> }) {
  const router = useRouter();
  const i = SCENE_ORDER.indexOf(slug);
  const go = (s: SceneSlug) => router.push(`/${s}${present ? "?present=1" : ""}`);
  return (
    <main className="h-dvh w-full bg-[#ECE7E2]">
      <SceneStage
        slug={slug}
        present={present}
        frozenStep={step}
        params={params}
        onGo={go}
        onNext={i < SCENE_ORDER.length - 1 ? () => go(SCENE_ORDER[i + 1]) : undefined}
        onPrev={i > 0 ? () => go(SCENE_ORDER[i - 1]) : undefined}
      />
    </main>
  );
}

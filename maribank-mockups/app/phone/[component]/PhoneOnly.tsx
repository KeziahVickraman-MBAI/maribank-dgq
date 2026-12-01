"use client";

import { getScenario, type ComponentId } from "@/data/scenarios";
import { runScenario, type DataMode } from "@/lib/engine";
import { Phone } from "@/components/phone/Phone";

export function PhoneOnly({ scenarioId, mode, gate, bg }: { component: ComponentId; scenarioId: string; mode: DataMode; gate: boolean; bg: "cream" | "transparent" }) {
  const result = runScenario(getScenario(scenarioId), mode, gate);
  return (
    <main className="flex min-h-dvh items-center justify-center" style={{ background: bg === "cream" ? "#F7F4F1" : "transparent" }}>
      <style>{`html,body{background:${bg === "cream" ? "#F7F4F1" : "transparent"} !important}`}</style>
      <Phone result={result} id="phone" />
    </main>
  );
}

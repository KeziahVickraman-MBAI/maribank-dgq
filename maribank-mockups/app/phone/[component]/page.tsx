import { notFound } from "next/navigation";
import { COMPONENTS, SCENARIOS, type ComponentId } from "@/data/scenarios";
import { PhoneOnly } from "./PhoneOnly";

/**
 * Phone only, for screenshots: /phone/crosssell?scenario=loan&data=dirty&gate=on
 * Used by scripts/export.mjs.
 */
export default async function PhonePage({
  params,
  searchParams,
}: {
  params: Promise<{ component: string }>;
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const { component } = await params;
  const sp = await searchParams;
  const meta = COMPONENTS.find((c) => c.id === component);
  if (!meta) notFound();
  const scenarioId = sp.scenario ?? meta.heroScenario;
  if (!SCENARIOS.some((s) => s.id === scenarioId && s.component === component)) notFound();
  return (
    <PhoneOnly
      component={component as ComponentId}
      scenarioId={scenarioId}
      mode={sp.data === "dirty" ? "dirty" : "clean"}
      gate={sp.gate === "on"}
      bg={sp.bg === "cream" ? "cream" : "transparent"}
    />
  );
}

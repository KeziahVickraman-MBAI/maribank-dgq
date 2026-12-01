import { SceneRoute } from "@/components/scene/SceneRoute";
import { SCENE_META } from "@/components/scene/meta";

export const metadata = { title: `${SCENE_META["customer-experience"].short} · Banking on good data` };

/** ?present=1 hides the navigation; ?step=N freezes the animation on step N. /targeting also takes ?view=bank&who=marcus&drawer=dining&from=marcus. */
export default async function Page({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const sp = await searchParams;
  const step = sp.step ? Number(sp.step) : undefined;
  return <SceneRoute slug="customer-experience" present={sp.present === "1"} step={Number.isFinite(step) ? step : undefined} params={sp} />;
}

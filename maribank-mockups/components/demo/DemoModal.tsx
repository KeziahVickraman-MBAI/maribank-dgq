"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { COMPONENTS, type ComponentId } from "@/data/scenarios";
import { Phone } from "@/components/phone/Phone";
import { ChecksList, DataToggle, GateSwitch, ResultBadge, ScenarioChips, SmallCaps, useDemo } from "./Demo";

/** The interactive demo for one component, opened from slides 12 to 14. Sits over the slide; does not change it. */
export function DemoModal({ component, onClose }: { component: ComponentId; onClose: () => void }) {
  const demo = useDemo(component);
  const meta = COMPONENTS.find((c) => c.id === component)!;
  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4" onClick={onClose}>
      <div
        className="relative flex max-h-full items-stretch gap-8 overflow-auto rounded-[10px] bg-cream p-6"
        style={{ border: "1.5px dashed #FF6100" }}
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} aria-label="Close demo" className="absolute right-3 top-3 rounded-full bg-white p-1.5 text-ink hover:text-orange">
          <X size={16} />
        </button>
        <Phone result={demo.result} scale={0.95} />
        <div className="flex w-[320px] flex-col gap-3">
          <SmallCaps className="tracking-[0.2em]">Interactive demo</SmallCaps>
          <div>
            <div className="font-serif text-[22px] leading-tight text-ink">
              <span className="text-orange">{meta.n}</span> {meta.name}
            </div>
            <div className="text-[13px] text-muted">Owner: {meta.owner}</div>
          </div>
          <DataToggle demo={demo} />
          <GateSwitch demo={demo} />
          <ScenarioChips demo={demo} />
          <div>
            <ResultBadge result={demo.result} />
          </div>
          <ChecksList result={demo.result} />
          <p className="mt-auto text-[13.5px] leading-snug text-muted">{demo.result.caption}</p>
        </div>
      </div>
    </div>
  );
}

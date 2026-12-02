"use client";

import { useMemo, useState } from "react";
import { Check as CheckIcon, RotateCcw, X } from "lucide-react";
import { COMPONENTS, getScenario, scenariosFor, type ComponentId } from "@/data/scenarios";
import { runScenario, type DataMode, type EngineResult, type Outcome } from "@/lib/engine";
import { TEST_RESULTS, TIER_THRESHOLD, type Check } from "@/lib/rules";

export interface DemoState {
  component: ComponentId;
  setComponent: (c: ComponentId) => void;
  scenarioId: string;
  setScenarioId: (id: string) => void;
  mode: DataMode;
  setMode: (m: DataMode) => void;
  gate: boolean;
  setGate: (g: boolean) => void;
  result: EngineResult;
}

export function useDemo(initial: ComponentId = "targeting"): DemoState {
  const [component, setComponentRaw] = useState<ComponentId>(initial);
  const [picked, setPicked] = useState<Record<ComponentId, string>>(
    () => Object.fromEntries(COMPONENTS.map((c) => [c.id, c.heroScenario])) as Record<ComponentId, string>,
  );
  const [mode, setMode] = useState<DataMode>("clean");
  const [gate, setGate] = useState(false);
  const scenarioId = picked[component];
  const result = useMemo(() => runScenario(getScenario(scenarioId), mode, gate), [scenarioId, mode, gate]);
  return {
    component,
    setComponent: setComponentRaw,
    scenarioId,
    setScenarioId: (id) => setPicked((p) => ({ ...p, [component]: id })),
    mode,
    setMode,
    gate,
    setGate,
    result,
  };
}

// --- Controls -----------------------------------------------------------------

export function DataToggle({ demo }: { demo: DemoState }) {
  return (
    <div role="radiogroup" aria-label="Data quality" className="inline-flex rounded-full border border-line bg-white p-[3px] text-[12.5px] font-bold">
      {(["clean", "dirty"] as const).map((m) => {
        const on = demo.mode === m;
        return (
          <button
            key={m}
            role="radio"
            aria-checked={on}
            onClick={() => demo.setMode(m)}
            className={`rounded-full px-[12px] py-[4px] transition-colors ${on ? (m === "clean" ? "bg-ink text-white" : "bg-orange text-white") : "text-muted hover:text-ink"}`}
          >
            {m === "clean" ? "Clean data" : "Dirty data"}
          </button>
        );
      })}
    </div>
  );
}

export function GateSwitch({ demo }: { demo: DemoState }) {
  return (
    <button
      role="switch"
      aria-checked={demo.gate}
      onClick={() => demo.setGate(!demo.gate)}
      className="inline-flex items-center gap-[8px] text-[12.5px] text-ink"
    >
      <span className={`relative h-[18px] w-[32px] rounded-full transition-colors ${demo.gate ? "bg-pass" : "bg-line"}`}>
        <span className={`absolute top-[2px] h-[14px] w-[14px] rounded-full bg-white transition-all ${demo.gate ? "left-[16px]" : "left-[2px]"}`} />
      </span>
      <span>
        Data quality gate: <b className={demo.gate ? "text-pass" : "text-muted"}>{demo.gate ? "ON" : "OFF"}</b>
      </span>
    </button>
  );
}

export function ScenarioChips({ demo }: { demo: DemoState }) {
  const list = scenariosFor(demo.component);
  if (list.length < 2) return null;
  return (
    <div className="flex flex-wrap gap-[5px]">
      {list.map((s) => {
        const on = s.id === demo.scenarioId;
        return (
          <button
            key={s.id}
            onClick={() => demo.setScenarioId(s.id)}
            title={s.title}
            className={`rounded-full border px-[9px] py-[2px] text-[11.5px] font-bold transition-colors ${on ? "border-orange bg-peach text-ink" : "border-line bg-white text-muted hover:text-ink"}`}
          >
            {s.chip}
          </button>
        );
      })}
    </div>
  );
}

export function SmallCaps({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`text-[11px] font-bold uppercase tracking-[0.1em] text-orange ${className}`}>{children}</div>;
}

// --- Checks and result --------------------------------------------------------

const OUTCOME: Record<Outcome, { label: string; cls: string }> = {
  correct: { label: "Correct", cls: "bg-pass text-white" },
  wrong: { label: "Wrong prompt reached the customer", cls: "bg-orange text-white" },
  held: { label: "Held by the gate", cls: "bg-ink text-white" },
  fixed: { label: "Fixed by the gate", cls: "bg-pass text-white" },
};

export function outcomeLabel(r: EngineResult) {
  if (r.dashboard) {
    if (r.outcome === "wrong") return "Wrong category shown";
    if (r.outcome === "fixed") return "“Uncategorised”, not a guess";
    return "Categories correct";
  }
  if (r.outcome === "correct") return r.prompts.length ? "Correct prompt" : "Correctly, no prompt";
  if (r.outcome === "fixed") return "Merged by the gate: one prompt";
  return OUTCOME[r.outcome].label;
}

export function ResultBadge({ result }: { result: EngineResult }) {
  return (
    <span className={`inline-flex items-center rounded-full px-[10px] py-[3px] text-[11.5px] font-bold ${OUTCOME[result.outcome].cls}`}>
      {outcomeLabel(result)}
    </span>
  );
}

export function ChecksList({ result, dense = false }: { result: EngineResult; dense?: boolean }) {
  return (
    <div>
      <div className="flex items-baseline justify-between gap-[8px]">
        <SmallCaps>Data quality checks</SmallCaps>
        <span className="text-[10.5px] text-muted">{result.gateOn ? "Gate ON: enforced" : "Gate OFF: not enforced"}</span>
      </div>
      <ul className={`mt-[5px] flex flex-col ${dense ? "gap-[3px]" : "gap-[6px]"}`}>
        {result.checks.map((c) => (
          <CheckRow key={c.field} c={c} gateOn={result.gateOn} dense={dense} />
        ))}
      </ul>
    </div>
  );
}

function CheckRow({ c, gateOn, dense }: { c: Check; gateOn: boolean; dense: boolean }) {
  const icon =
    c.status === "pass" ? (
      <CheckIcon size={13} strokeWidth={3} className="text-pass" />
    ) : c.status === "fixed" ? (
      <RotateCcw size={12} strokeWidth={2.75} className="text-pass" />
    ) : (
      <X size={13} strokeWidth={3} className={gateOn ? "text-ink" : "text-orange"} />
    );
  const test = TEST_RESULTS[c.field];
  return (
    <li
      className={`flex items-start gap-[7px] rounded-[6px] bg-white px-[7px] ${dense ? "py-[3px]" : "py-[5px]"} ${c.status === "fail" ? "ring-1 ring-orange-light" : ""}`}
      title={`Tier ${c.tier} threshold ${TIER_THRESHOLD[c.tier]}${test ? `; our test result ${test}` : ""}`}
    >
      <span className={`mt-[1px] shrink-0 rounded-[3px] px-[4px] text-[9.5px] font-bold leading-[14px] ${c.tier === 1 ? "bg-ink text-white" : c.tier === 2 ? "bg-dark-2 text-white" : "bg-line text-ink"}`}>
        T{c.tier}
      </span>
      <span className="min-w-0 flex-1 leading-[1.2]">
        <span className="block text-[12px] font-bold text-ink">{c.label}</span>
        <span className={`block truncate text-[10.5px] ${c.status === "fail" ? "text-dark-2" : "text-muted"}`}>{c.detail}</span>
      </span>
      <span className="mt-[1px] shrink-0">{icon}</span>
    </li>
  );
}

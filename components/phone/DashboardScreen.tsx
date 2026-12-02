"use client";

import { useState } from "react";
import { Check, CircleHelp, X } from "lucide-react";
import { DASHBOARD_CATEGORIES } from "@/data/scenarios";
import { SkeletonRow } from "./Phone";
import type { DashboardCategory, EngineResult } from "@/lib/engine";

const money = (n: number) => n.toLocaleString("en-SG", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export function DashboardScreen({ result }: { result: EngineResult }) {
  const d = result.dashboard!;
  // Customer corrections (override table). Counted as a data quality signal.
  const [overrides, setOverrides] = useState<Record<string, string>>({});
  const categories = applyOverrides(d.categories, overrides);
  const [selected, setSelected] = useState<string>(
    (categories.find((c) => c.uncategorised) ?? categories[0]).name,
  );
  const [sheet, setSheet] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const sel = categories.find((c) => c.name === selected) ?? categories[0];
  const max = Math.max(...categories.map((c) => c.amount));

  const flash = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast(null), 2400);
  };

  return (
    <>
      <div className="pt-[10px]">
        <div className="text-[12px] leading-tight text-muted">1 to 7 December · Mari Credit Card</div>
        <div className="font-serif text-[24px] leading-[1.15] text-ink">My spending this month</div>
        <div className="mt-[6px] flex items-baseline gap-[6px]">
          <span className="font-serif text-[30px] leading-none text-ink">S${money(d.total)}</span>
          <span className="text-[11px] text-muted">total</span>
        </div>
      </div>

      <div className="mt-[12px] flex flex-col gap-[6px]">
        {categories.map((c) => {
          const active = c.name === sel.name;
          return (
            <button
              key={c.name}
              onClick={() => setSelected(c.name)}
              className={`rounded-[12px] px-[10px] py-[7px] text-left transition-colors ${
                active ? "bg-white ring-[1.5px] ring-orange" : c.uncategorised ? "border-[1.5px] border-dashed border-orange-light bg-white" : "bg-white"
              }`}
            >
              <div className="flex items-center justify-between text-[12.5px] leading-tight">
                <span className={`flex items-center gap-[4px] font-bold ${c.uncategorised ? "text-dark-2" : "text-ink"}`}>
                  {c.uncategorised && <CircleHelp size={12} strokeWidth={2.25} className="text-orange" />}
                  {c.name}
                </span>
                <span className="text-ink">S${money(c.amount)}</span>
              </div>
              <div className="mt-[5px] h-[6px] w-full rounded-full bg-cream">
                <div
                  className={`h-full rounded-full ${c.uncategorised ? "bg-muted/50" : "bg-orange"}`}
                  style={{ width: `${Math.max(3, (c.amount / max) * 100)}%` }}
                />
              </div>
              {c.uncategorised && (
                <div className="mt-[4px] truncate text-[10px] leading-tight text-muted">{c.merchants[0]}: tell us what this was</div>
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-[10px] rounded-[14px] bg-peach px-[12px] py-[9px] text-[12px] leading-[1.3] text-ink">
        You spent <b>{d.diningGap}% less</b> on dining than others aged {d.ageGroup}.
      </div>

      <div className="mt-[10px] flex gap-[8px]">
        <button onClick={() => setSheet(true)} className="flex-1 rounded-full bg-orange py-[9px] text-[12.5px] font-bold text-white">
          Fix this category
        </button>
        <button
          onClick={() => flash(`[Placeholder] Budget for ${sel.name} set`)}
          className="flex-1 rounded-full border-[1.5px] border-ink bg-white py-[8px] text-[12.5px] font-bold text-ink"
        >
          Set a budget
        </button>
      </div>
      {!categories.some((c) => c.uncategorised) && (
        <>
          <div className="mt-[14px] text-[12px] font-bold text-ink">Recent transactions</div>
          <SkeletonRow className="mt-[6px]" />
        </>
      )}
      <div className="flex-1" />

      {sheet && (
        <FixSheet
          category={sel}
          onClose={() => setSheet(false)}
          onPick={(to) => {
            setOverrides((o) => ({ ...o, [sel.name]: to }));
            setSelected(to);
            setSheet(false);
            flash("Thanks, this helps us improve our data");
          }}
        />
      )}
      {toast && (
        <div className="toast-in absolute bottom-[14px] left-1/2 z-20 flex w-[86%] -translate-x-1/2 items-center gap-[8px] rounded-[12px] bg-ink px-[12px] py-[10px] text-[12px] leading-tight text-white">
          <Check size={14} strokeWidth={2.5} className="shrink-0 text-orange-light" />
          {toast}
        </div>
      )}
    </>
  );
}

function applyOverrides(cats: DashboardCategory[], overrides: Record<string, string>) {
  const map = new Map<string, DashboardCategory>();
  for (const c of cats) {
    const name = overrides[c.name] ?? c.name;
    const prev = map.get(name);
    map.set(name, prev ? { ...prev, amount: prev.amount + c.amount, merchants: [...prev.merchants, ...c.merchants], uncategorised: false } : { ...c, name, uncategorised: overrides[c.name] ? false : c.uncategorised });
  }
  return [...map.values()].sort((a, b) => b.amount - a.amount);
}

function FixSheet({ category, onClose, onPick }: { category: DashboardCategory; onClose: () => void; onPick: (c: string) => void }) {
  return (
    <div className="absolute inset-0 z-10 flex flex-col justify-end bg-ink/30">
      <div className="sheet-in rounded-t-[22px] bg-white px-[18px] pb-[34px] pt-[14px]">
        <div className="flex items-start justify-between">
          <div>
            <div className="text-[11px] text-muted">Fix this category</div>
            <div className="mt-[2px] text-[14px] font-bold leading-tight text-ink">
              {category.uncategorised ? `What was “${category.merchants[0]}”?` : `Move “${category.name}” to…`}
            </div>
          </div>
          <button onClick={onClose} aria-label="Close" className="rounded-full bg-cream p-[4px] text-ink">
            <X size={14} />
          </button>
        </div>
        <div className="mt-[12px] flex flex-wrap gap-[6px]">
          {DASHBOARD_CATEGORIES.filter((c) => c !== category.name).map((c) => (
            <button key={c} onClick={() => onPick(c)} className="rounded-full border border-line bg-cream px-[12px] py-[6px] text-[12px] font-bold text-ink hover:border-orange">
              {c}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

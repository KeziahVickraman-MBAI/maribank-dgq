"use client";

/** Shared layout for the cross-sell and customer experience detail scenes: point cards left, demo frame right. */
import { AlertTriangle, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { At, Caps, pt } from "./frame";
import type { PointCard } from "@/data/scenarios";

export const LEFT = { x: 0.6, y: 1.5, w: 5.7, h: 5.35 };
export const FRAME = { x: 6.55, y: 1.5, w: 6.15, h: 5.35 };

/**
 * Stacked point cards. Two modes:
 * - `active` (cross-sell): the card for the current step gets an orange left border; the rest dim slightly.
 * - `emphasis` (customer experience): those cards keep the orange left border on every step, nothing dims,
 *   and chips with `chipKeys` get icons and link to callouts through `hot` / `onHot`.
 */
export function PointCards({
  cards,
  active,
  emphasis,
  chipIcons = {},
  hot,
  onHot,
}: {
  cards: PointCard[];
  active?: string;
  emphasis?: string[];
  chipIcons?: Record<string, LucideIcon>;
  hot?: string | null;
  onHot?: (key: string | null) => void;
}) {
  const fixed = !!emphasis;
  return (
    <At x={LEFT.x} y={LEFT.y} w={LEFT.w} h={LEFT.h} className="flex flex-col gap-[8px]">
      {cards.map((c) => {
        const on = fixed ? emphasis.includes(c.id) : c.id === active;
        const dim = !fixed && !!active && !on && !c.warning;
        return (
          <div
            key={c.id}
            className={`flex flex-1 flex-col justify-center rounded-[8px] py-[8px] pr-[16px] transition-all duration-500 ${c.warning ? "bg-ink text-white" : on ? "bg-white text-ink" : "bg-cream text-ink"}`}
            style={{
              opacity: dim ? 0.5 : 1,
              borderLeft: `5px solid ${on ? "#FF6100" : "transparent"}`,
              paddingLeft: 13,
              boxShadow: on ? "inset 0 0 0 1px #E3D9D1" : undefined,
            }}
          >
            <div className="flex items-center gap-[6px]">
              {c.warning && <AlertTriangle size={13} className="text-orange-light" />}
              <Caps color={c.warning ? "text-orange-light" : "text-orange"}>{c.label}</Caps>
            </div>
            {c.body && (
              <div className="mt-[3px] font-sans leading-snug" style={{ fontSize: pt(12) }}>
                {c.body}
              </div>
            )}
            {c.chips && (
              <div className="mt-[5px] flex flex-wrap gap-[5px]">
                {c.chips.map((x, i) => {
                  const key = c.chipKeys?.[i];
                  const Icon = key ? chipIcons[key] : undefined;
                  const [label, note] = x.split(" ~~");
                  const tag = note ? <span className="italic text-muted" style={{ fontSize: pt(9.5) }}> {note.replace(/~~$/, "")}</span> : null;
                  if (!fixed || !key)
                    return (
                      <span key={x} className={`rounded-full px-[9px] py-[1px] font-sans ${on ? "bg-peach" : "bg-white"}`} style={{ fontSize: pt(10.5) }}>
                        {label}
                        {tag}
                      </span>
                    );
                  return (
                    <span
                      key={x}
                      onMouseEnter={() => onHot?.(key)}
                      onMouseLeave={() => onHot?.(null)}
                      onClick={(e) => {
                        e.stopPropagation();
                        onHot?.(key);
                      }}
                      className={`inline-flex cursor-default items-center gap-[5px] rounded-full border bg-white px-[9px] py-[2px] font-sans font-medium text-ink transition-colors ${hot === key ? "pulse-hot border-orange" : "border-line"}`}
                      style={{ fontSize: pt(10.5) }}
                    >
                      {Icon && <Icon size={13} strokeWidth={2} className="text-orange" />}
                      {x}
                    </span>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </At>
  );
}

/** The dashed orange "INTERACTIVE DEMO" frame from slide 4, with a caption line at the bottom. */
export function DemoFrame({ caption, children }: { caption?: string; children: ReactNode }) {
  return (
    <>
      <At x={FRAME.x} y={FRAME.y} w={FRAME.w} h={FRAME.h} className="bg-cream" style={{ border: "1.5px dashed #FF6100", borderRadius: 9.6 }} />
      <At x={FRAME.x} y={FRAME.y + 0.14} w={FRAME.w} className="text-center">
        <Caps className="tracking-[0.2em]">Interactive demo</Caps>
      </At>
      {children}
      {caption && (
        <At x={FRAME.x + 0.2} y={FRAME.y + FRAME.h - 0.42} w={FRAME.w - 0.4} h={0.32} className="flex items-center justify-center text-center font-sans text-muted" style={{ fontSize: pt(10.5) }}>
          <span key={caption} className="fade-in">
            {caption}
          </span>
        </At>
      )}
    </>
  );
}

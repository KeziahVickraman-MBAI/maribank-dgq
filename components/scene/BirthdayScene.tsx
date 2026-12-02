"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { BarChart3, CalendarDays, CreditCard, ShieldCheck, type LucideIcon } from "lucide-react";
import { At, Caps, IN, SceneSlide, pt } from "./frame";
import { DemoFrame, FRAME, PointCards } from "./detail";
import { SCENE_META } from "./meta";
import type { Steps } from "./useSteps";
import { PhoneFrame } from "@/components/phone/Phone";
import { BirthdayScreen } from "@/components/phone/screens";
import { CUSTOMER_EXPERIENCE_DETAIL as D, type CxCallout } from "@/data/scenarios";

const PHONE_SCALE = (4.45 * IN) / 620;
const PHONE_W_IN = (300 * PHONE_SCALE) / IN;
const PHONE_X = FRAME.x + (FRAME.w - PHONE_W_IN) / 2;
const PHONE_Y = FRAME.y + 0.48;

/** Icons for the DATA USED chips; a callout shows the icons of the chips it uses. */
const CHIP_ICONS: Record<string, LucideIcon> = { dob: CalendarDays, consent: ShieldCheck, card: CreditCard, spending: BarChart3 };

// callout columns, in px on the 1280 x 720 slide
const BOX_W = 164;
const GAP = 10;
const LEFT_X = FRAME.x * IN + 12;
const RIGHT_X = (FRAME.x + FRAME.w) * IN - 12 - BOX_W;
const PHONE_L = PHONE_X * IN;
const PHONE_R = (PHONE_X + PHONE_W_IN) * IN;
const TOP = FRAME.y * IN + 34; // below "INTERACTIVE DEMO"
const BOTTOM = (FRAME.y + FRAME.h - 0.48) * IN; // above the caption

type Point = { x: number; y: number };

export function BirthdayScene({ steps }: { steps: Steps }) {
  const m = SCENE_META["customer-experience"];
  const s = steps.step;
  const [hot, setHot] = useState<string | null>(null);
  const shown = D.callouts.filter((c) => s >= c.from && s <= c.to);

  // where each anchor in the phone is, and how tall each callout is, so the boxes and lines can be placed
  const rootRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const boxRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const [anchors, setAnchors] = useState<Record<string, Point>>({});
  const [heights, setHeights] = useState<Record<string, number>>({});
  const ids = shown.map((c) => c.id).join(",");

  useLayoutEffect(() => {
    const measure = () => {
      const root = rootRef.current?.getBoundingClientRect();
      const phone = phoneRef.current;
      if (!root || !phone) return;
      const k = root.width / 1280 || 1;
      const out: Record<string, Point> = {};
      for (const c of D.callouts) {
        const el = phone.querySelector<HTMLElement>(`[data-anchor="${c.anchor}"]`);
        if (!el) continue;
        const rects = el.getClientRects();
        // text that wraps: point at the last line's end (right) or the first line's start (left)
        const r = c.side === "right" ? rects[rects.length - 1] : rects[0];
        const box = el.getBoundingClientRect();
        const y = c.anchor === "prompt" ? r.top + 20 * k : c.anchor === "headline" ? box.top + box.height / 2 : r.top + r.height / 2;
        // text anchors: put the dot just outside the words so it doesn't cover a letter
        const pad = c.anchor === "headline" || c.anchor === "card-name" ? 6 : 0;
        const x = c.side === "right" ? (r.right - root.left) / k + pad : (r.left - root.left) / k - pad;
        out[c.id] = { x, y: (y - root.top) / k };
      }
      setAnchors(out);
      const hs: Record<string, number> = {};
      for (const [id, el] of Object.entries(boxRefs.current)) if (el) hs[id] = el.offsetHeight;
      setHeights(hs);
    };
    measure();
    const t = [setTimeout(measure, 450), setTimeout(measure, 900)]; // after the phone's own animations
    window.addEventListener("resize", measure);
    return () => {
      t.forEach(clearTimeout);
      window.removeEventListener("resize", measure);
    };
  }, [s, ids, steps.run]);

  const tops = { ...place(shown.filter((c) => c.side === "left"), anchors, heights), ...place(shown.filter((c) => c.side === "right"), anchors, heights) };
  // callouts that arrive on this step come in one by one
  const delay = (c: CxCallout) => (c.from === s ? 300 + shown.filter((x) => x.from === s).indexOf(c) * 600 : 0);

  return (
    <SceneSlide num={m.num} label={m.label} title={m.title} page={m.page}>
      <div ref={rootRef} className="pointer-events-none absolute inset-0" />
      <PointCards cards={D.cards} emphasis={D.emphasis} chipIcons={CHIP_ICONS} hot={hot} onHot={setHot} />
      <DemoFrame caption={D.captions[s]}>
        <At x={PHONE_X} y={PHONE_Y} className="cursor-pointer" style={{ zIndex: 2 }}>
          <div
            ref={phoneRef}
            onClick={(e) => {
              e.stopPropagation();
              steps.next();
            }}
          >
            <PhoneFrame scale={PHONE_SCALE}>
              <BirthdayScreen
                step={Math.min(s, 3)}
                run={steps.run}
                view={s >= 4 ? "spending" : "home"}
                onClaim={() => steps.go(2)}
                onSpending={() => steps.go(4)}
              />
            </PhoneFrame>
          </div>
        </At>

        {/* connector lines, drawn over the phone so the dot sits on the part it explains */}
        <svg className="pointer-events-none absolute left-0 top-0" width={1280} height={720} style={{ zIndex: 3 }}>
          {shown.map((c) => {
            const a = anchors[c.id];
            const top = tops[c.id];
            if (!a || top == null) return null;
            const y = top + (heights[c.id] ?? 0) / 2;
            const fromX = c.side === "left" ? LEFT_X + BOX_W : RIGHT_X;
            const elbowX = c.side === "left" ? PHONE_L - 6 : PHONE_R + 6;
            return (
              <g key={`${c.id}-${steps.run}`} className="fade-in" style={{ animationDelay: `${delay(c)}ms` }}>
                <path d={`M ${fromX} ${y} L ${elbowX} ${y} L ${a.x} ${a.y}`} fill="none" stroke="#FF6100" strokeWidth={1.2} />
                <circle cx={a.x} cy={a.y} r={3.5} fill="#FF6100" stroke="#fff" strokeWidth={1.5} />
              </g>
            );
          })}
        </svg>

        {shown.map((c) => (
          <div
            key={`${c.id}-${steps.run}`}
            ref={(el) => {
              boxRefs.current[c.id] = el;
            }}
            onMouseEnter={() => c.chips[0] && setHot(c.chips[0])}
            onMouseLeave={() => setHot(null)}
            onClick={(e) => {
              e.stopPropagation();
              if (c.chips[0]) setHot(c.chips[0]);
            }}
            className={`fade-in absolute rounded-[7px] border bg-white px-[10px] py-[7px] font-sans ${hot && c.chips.includes(hot) ? "pulse-hot border-orange" : "border-line"}`}
            style={{
              left: c.side === "left" ? LEFT_X : RIGHT_X,
              top: tops[c.id] ?? TOP,
              width: BOX_W,
              zIndex: 4,
              animationDelay: `${delay(c)}ms`,
              transition: "top 300ms ease-out, border-color 200ms",
              // "inherit", not "visible": a visible child would show through the deck's hidden slides
              visibility: tops[c.id] == null ? "hidden" : "inherit",
            }}
          >
            <div className="flex items-center gap-[4px]">
              {c.chips.map((k) => {
                const Icon = CHIP_ICONS[k];
                return <Icon key={k} size={11} strokeWidth={2.25} className="text-orange" />;
              })}
              <Caps className="!text-[9.5px] !tracking-[0.08em]">{c.label}</Caps>
            </div>
            <div className="mt-[2px] leading-[1.3] text-ink" style={{ fontSize: pt(8.5) }}>
              {c.text}
            </div>
          </div>
        ))}
      </DemoFrame>
    </SceneSlide>
  );
}

/** Stack one column of callouts near their anchors without overlapping, inside the demo frame. */
function place(list: CxCallout[], anchors: Record<string, Point>, heights: Record<string, number>) {
  const sorted = [...list].sort((a, b) => (anchors[a.id]?.y ?? 0) - (anchors[b.id]?.y ?? 0));
  const out: Record<string, number> = {};
  let next = TOP;
  for (const c of sorted) {
    const a = anchors[c.id];
    const h = heights[c.id];
    if (!a || h == null) continue;
    const top = Math.max(a.y - h / 2, next);
    out[c.id] = top;
    next = top + h + GAP;
  }
  // if the column runs past the caption, push it back up
  const over = next - GAP - BOTTOM;
  if (over > 0) for (const id of Object.keys(out)) out[id] = Math.max(TOP, out[id] - over);
  return out;
}

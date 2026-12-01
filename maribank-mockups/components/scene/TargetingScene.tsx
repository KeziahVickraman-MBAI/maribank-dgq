"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { ArrowRight, Check, Clock, Send, UserRound, X } from "lucide-react";
import { At, Caps, IN, SceneSlide, pt } from "./frame";
import { SCENE_META } from "./meta";
import { PhoneFrame } from "@/components/phone/Phone";
import { ICONS, TargetFeedScreen } from "@/components/phone/screens";
import { bankOverlap, bankRow, bankView, TARGET_CUSTOMERS, TARGETING_DETAIL as T, type BankCde, type BankFeed, type BankRow } from "@/data/scenarios";

export type View = "customer" | "bank";
const CONTENT_Y = 2.32;
const PHONE_SCALE = (4.26 * IN) / 620;
const PHONE_W = (300 * PHONE_SCALE) / IN;
const PHONE_X = (13.333 - PHONE_W) / 2;
const PHONE_Y = CONTENT_Y + 0.42;

export interface TargetingParams {
  view?: string;
  who?: string;
  seg?: string; // the selected segment on the bank view
  drawer?: string; // old name for seg
  from?: string;
}

/**
 * `view` + `onViewChange` let the deck drive the toggle (Next goes customer → bank); without them the
 * scene keeps its own state, as on /targeting.
 */
export function TargetingScene({
  params = {},
  active = true,
  view: viewProp,
  onViewChange,
}: {
  params?: TargetingParams;
  active?: boolean;
  view?: View;
  onViewChange?: (v: View) => void;
}) {
  const m = SCENE_META.targeting;
  const [localView, setLocalView] = useState<View>(params.view === "bank" ? "bank" : "customer");
  const view = viewProp ?? localView;
  const [who, setWho] = useState(TARGET_CUSTOMERS.some((c) => c.id === params.who) ? params.who! : "priya");
  const [from, setFrom] = useState<string | null>(TARGET_CUSTOMERS.find((c) => c.id === params.from)?.id ?? null);
  // the bank view opens on the customer's segment, else the one named in the URL, else the top row by value
  const topByValue = [...bankView.segments].sort((a, b) => b.valueM - a.valueM)[0].id;
  const known = (id?: string) => (bankView.segments.some((s) => s.id === id) ? id : undefined);
  const [seg, setSeg] = useState<string>(known(params.seg) ?? known(params.drawer) ?? TARGET_CUSTOMERS.find((c) => c.id === params.from)?.segment ?? topByValue);

  const setView = useCallback((v: View) => (onViewChange ? onViewChange(v) : setLocalView(v)), [onViewChange]);
  const toggle = useCallback(() => setView(view === "customer" ? "bank" : "customer"), [setView, view]);

  // arriving on the bank view pins the customer you were looking at on their segment
  const prevView = useRef(view);
  useEffect(() => {
    if (prevView.current === "customer" && view === "bank") {
      setFrom(who);
      setSeg(TARGET_CUSTOMERS.find((c) => c.id === who)!.segment); // land on that customer's segment
    }
    prevView.current = view;
  }, [view, who]);
  useEffect(() => {
    if (!active) return;
    const k = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement).closest?.("input,select,textarea")) return;
      if (e.key === "t" || e.key === "T") toggle();
    };
    window.addEventListener("keydown", k);
    return () => window.removeEventListener("keydown", k);
  }, [toggle, active]);

  return (
    <SceneSlide num={m.num} label={m.label} title={m.title} page={m.page}>
      {/* the toggle */}
      <At x={(13.333 - 6.0) / 2} y={1.76} w={6.0} h={0.42} className="flex rounded-full border border-line bg-white p-[3px] font-sans">
        {(["customer", "bank"] as View[]).map((v, i) => (
          <button
            key={v}
            onClick={() => setView(v)}
            className={`flex-1 rounded-full font-bold transition-colors duration-300 ${view === v ? "bg-orange text-white" : "text-muted hover:text-ink"}`}
            style={{ fontSize: pt(13) }}
          >
            {T.toggle[i]}
          </button>
        ))}
      </At>

      <div className="absolute inset-0" style={{ pointerEvents: "none" }}>
        <Pane on={view === "customer"} dir={-1}>
          <CustomerView who={who} setWho={setWho} />
        </Pane>
        <Pane on={view === "bank"} dir={1}>
          <BankView seg={seg} setSeg={setSeg} from={from ? TARGET_CUSTOMERS.find((c) => c.id === from)! : null} />
        </Pane>
      </div>
    </SceneSlide>
  );
}

/** Cross-fade and slide between the two views. */
function Pane({ on, dir, children }: { on: boolean; dir: 1 | -1; children: React.ReactNode }) {
  return (
    <div
      className="absolute inset-0 transition-all duration-500 ease-out"
      style={{ opacity: on ? 1 : 0, transform: on ? "none" : `translateX(${dir * 28}px)`, pointerEvents: on ? "auto" : "none" }}
      aria-hidden={!on}
    >
      {children}
    </div>
  );
}

// --- customer view ---------------------------------------------------------------

function CustomerView({ who, setWho }: { who: string; setWho: (w: string) => void }) {
  const customer = TARGET_CUSTOMERS.find((c) => c.id === who)!;
  const callouts = T.callouts[who] ?? [];
  const rootRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const [targets, setTargets] = useState<Record<string, number>>({});

  // measure where each part of the screen is, so the connector lines point at it
  useLayoutEffect(() => {
    const measure = () => {
      const root = rootRef.current;
      const phone = phoneRef.current;
      if (!root || !phone) return;
      const r = root.getBoundingClientRect();
      const k = r.width / 1280 || 1;
      const out: Record<string, number> = {};
      phone.querySelectorAll<HTMLElement>("[data-anchor]").forEach((el) => {
        const b = el.getBoundingClientRect();
        out[el.dataset.anchor!] = (b.top + b.height / 2 - r.top) / k;
      });
      setTargets(out);
    };
    measure();
    const t = setTimeout(measure, 400);
    window.addEventListener("resize", measure);
    return () => {
      clearTimeout(t);
      window.removeEventListener("resize", measure);
    };
  }, [who]);

  const left = callouts.filter((c) => c.side === "left");
  const right = callouts.filter((c) => c.side === "right");
  const BOX_W = 3.25 * IN;
  const BOX_H = 74;
  const place = (list: typeof callouts) => {
    // put each box near its target, keeping them apart
    const ys: number[] = [];
    list.forEach((c, i) => {
      let y = (targets[c.target] ?? (PHONE_Y + 1.5 + i) * IN) - BOX_H / 2;
      if (i > 0) y = Math.max(y, ys[i - 1] + BOX_H + 22);
      ys.push(Math.min(Math.max(y, CONTENT_Y * IN + 40), 6.95 * IN - BOX_H));
    });
    return ys;
  };
  const ly = place(left);
  const ry = place(right);
  const phoneL = PHONE_X * IN;
  const phoneR = (PHONE_X + PHONE_W) * IN;

  return (
    <div ref={rootRef} className="absolute inset-0">
      {/* customer tabs */}
      <At x={(13.333 - 5.0) / 2} y={CONTENT_Y} w={5.0} className="flex gap-[6px]">
        {TARGET_CUSTOMERS.map((c) => (
          <button
            key={c.id}
            onClick={() => setWho(c.id)}
            className={`flex-1 rounded-full border px-[8px] py-[4px] font-sans transition-colors ${c.id === who ? "border-ink bg-ink text-white" : "border-line bg-white text-dark-2 hover:border-orange"}`}
            style={{ fontSize: pt(11) }}
          >
            <b>{c.name}</b> · {c.persona}
          </button>
        ))}
      </At>

      <At x={PHONE_X} y={PHONE_Y}>
        <div ref={phoneRef}>
          <PhoneFrame scale={PHONE_SCALE}>
            <TargetFeedScreen customer={customer} />
          </PhoneFrame>
        </div>
      </At>

      {/* connector lines */}
      <svg className="pointer-events-none absolute left-0 top-0" width={1280} height={720}>
        {left.map((c, i) =>
          targets[c.target] != null ? (
            <g key={`l${who}${i}`} className="fade-in">
              <path d={`M ${0.6 * IN + BOX_W} ${ly[i] + BOX_H / 2} L ${phoneL - 18} ${ly[i] + BOX_H / 2} L ${phoneL + 22} ${targets[c.target]}`} fill="none" stroke="#FF6100" strokeWidth={1.2} />
              <circle cx={phoneL + 22} cy={targets[c.target]} r={4} fill="#FF6100" stroke="#fff" strokeWidth={1.5} />
            </g>
          ) : null,
        )}
        {right.map((c, i) =>
          targets[c.target] != null ? (
            <g key={`r${who}${i}`} className="fade-in">
              <path d={`M ${12.7 * IN - BOX_W} ${ry[i] + BOX_H / 2} L ${phoneR + 18} ${ry[i] + BOX_H / 2} L ${phoneR - 22} ${targets[c.target]}`} fill="none" stroke="#FF6100" strokeWidth={1.2} />
              <circle cx={phoneR - 22} cy={targets[c.target]} r={4} fill="#FF6100" stroke="#fff" strokeWidth={1.5} />
            </g>
          ) : null,
        )}
      </svg>

      {left.map((c, i) => (
        <CalloutBox key={`lb${who}${i}`} x={0.6 * IN} y={ly[i]} w={BOX_W} h={BOX_H} label={c.label} text={c.text} />
      ))}
      {right.map((c, i) => (
        <CalloutBox key={`rb${who}${i}`} x={12.7 * IN - BOX_W} y={ry[i]} w={BOX_W} h={BOX_H} label={c.label} text={c.text} />
      ))}

    </div>
  );
}

function CalloutBox({ x, y, w, h, label, text }: { x: number; y: number; w: number; h: number; label: string; text: string }) {
  return (
    <div className="fade-in absolute flex flex-col justify-center rounded-[8px] border border-line bg-white px-[14px] font-sans" style={{ left: x, top: y, width: w, height: h }}>
      <Caps className="!text-[11px]">{label}</Caps>
      <div className="mt-[3px] leading-snug text-ink" style={{ fontSize: pt(12) }}>
        {text}
      </div>
    </div>
  );
}

// --- bank view -------------------------------------------------------------------
// A dashboard that answers four questions: is the data fresh (feeds), what should we run next (table),
// why does the funnel leak (drill-down), and what does one customer actually get (arbitration).
// All numbers come from `bankView` in data/scenarios.ts. Text is 12 px or larger.

const n = (x: number) => x.toLocaleString("en-SG");
const DOT = { green: "#2E7D5B", amber: "#E0A030", red: "#C0392B", none: "#BDB2A9" } as const;
const WARN = "#A8660A"; // amber text that stays readable on white
const COLS = "226px 44px 60px 54px 62px 74px 1fr";
type SortKey = "value" | "targetable" | "uplift" | "size";

function BankView({ seg, setSeg, from }: { seg: string; setSeg: (s: string) => void; from: (typeof TARGET_CUSTOMERS)[number] | null }) {
  const [sent, setSent] = useState<Record<string, boolean>>({});
  const [feed, setFeed] = useState<string | null>(null);
  const [sort, setSort] = useState<SortKey>("value");

  const rows = bankView.segments.map((s) => bankRow(s.id));
  const key = (r: BankRow) => (sort === "value" ? r.sg.valueM : sort === "targetable" ? r.targetable : sort === "uplift" ? r.uplift : r.sg.size);
  const ordered = [...rows].sort((a, b) => key(b) - key(a));
  const selected = rows.find((r) => r.sg.id === seg) ?? ordered[0];
  const feedObj = bankView.feeds.find((f) => f.id === feed) ?? null;

  return (
    <At x={0.6} y={CONTENT_Y} w={12.1} h={6.85 - CONTENT_Y} className="bank-root flex flex-col gap-[6px] rounded-[10px] bg-cream p-[8px] font-sans">
      <FeedStrip feed={feed} setFeed={setFeed} />
      <div className="flex min-h-0 flex-1 gap-[8px]">
        <SegmentTable
          rows={ordered}
          selected={selected.sg.id}
          setSeg={setSeg}
          feed={feedObj}
          sort={sort}
          setSort={setSort}
          sent={sent}
          onSend={(id) => setSent((x) => ({ ...x, [id]: true }))}
          pin={from ? { seg: from.segment, name: from.name } : null}
        />
        <DrillDown row={selected} />
      </div>
      <Arbitration from={from} />
    </At>
  );
}

// 1. data feeds -------------------------------------------------------------------

function Tip({ children, tip, w = 300, at = "down", align = "left" }: { children: React.ReactNode; tip: React.ReactNode; w?: number; at?: "down" | "up"; align?: "left" | "right" }) {
  return (
    <span className="group/tip relative inline-flex">
      {children}
      <span
        className="pointer-events-none absolute z-40 hidden rounded-[8px] border border-orange bg-white px-[10px] py-[8px] text-left font-normal text-ink shadow-md group-hover/tip:block"
        style={{ width: w, [at === "down" ? "top" : "bottom"]: "calc(100% + 4px)", [align]: 0 }}
      >
        {tip}
      </span>
    </span>
  );
}

function FeedStrip({ feed, setFeed }: { feed: string | null; setFeed: (f: string | null) => void }) {
  return (
    <div className="relative z-40 flex shrink-0 items-center gap-[10px] rounded-[8px] bg-white px-[10px] py-[5px]">
      <Caps className="!text-[12px] w-[64px] shrink-0 whitespace-nowrap leading-tight">Sources</Caps>
      <div className="grid grid-flow-col grid-cols-[auto_auto_auto] grid-rows-2 gap-x-[5px] gap-y-[3px]">
        {bankView.feeds.map((f, i) => (
          <Tip
            key={f.id}
            w={280}
            tip={
              <>
                <b className="block text-[13px]">{f.label}</b>
                <span className="block text-[12px] text-dark-2">
                  {f.source} · {f.asOf}
                </span>
                <span className="mt-[3px] block text-[12px] leading-snug">{f.note}</span>
                <span className="mt-[3px] block text-[12px] text-muted">Click to highlight the segments that depend on it.</span>
              </>
            }
          >
            <button
              onClick={() => setFeed(feed === f.id ? null : f.id)}
              aria-pressed={feed === f.id}
              className={`flex items-center gap-[6px] whitespace-nowrap rounded-full border px-[7px] py-[1px] text-[12px] leading-[17px] transition-colors ${feed === f.id ? "border-orange bg-peach" : "border-line bg-cream hover:border-orange"} ${i === 0 ? "" : ""}`}
            >
              <span className="h-[8px] w-[8px] shrink-0 rounded-full" style={{ background: DOT[f.status] }} />
              <b className="font-bold text-ink">{f.label}</b>
              <span style={{ color: f.status === "amber" ? WARN : undefined }} className={f.status === "amber" ? "font-bold" : "text-dark-2"}>
                · {f.asOf}
              </span>
            </button>
          </Tip>
        ))}
      </div>
      <div className="ml-auto flex shrink-0 items-center gap-[3px] whitespace-nowrap text-[12px] font-bold text-dark-2">
        {bankView.pipeline.map((p, i) => (
          <span key={p} className="flex items-center gap-[3px]">
            <ArrowRight size={12} className="text-orange" />
            <span className={`rounded-full border px-[8px] py-[1px] ${i === 0 ? "border-orange bg-peach text-ink" : "border-line bg-cream"}`}>{p}</span>
          </span>
        ))}
      </div>
    </div>
  );
}

// 2. segment table ----------------------------------------------------------------

function CdeLine({ c, state }: { c: BankCde; state: BankRow["cdeHealth"][number]["state"] }) {
  const mark =
    state === "none" ? (
      <span className="text-muted">not in our test</span>
    ) : state === "green" ? (
      <span className="inline-flex items-center gap-[3px] font-bold text-pass">
        {c.score!.toFixed(2)}% <Check size={12} />
      </span>
    ) : (
      <span className="inline-flex items-center gap-[3px] font-bold" style={{ color: state === "red" ? DOT.red : WARN }}>
        {c.score!.toFixed(2)}% &lt; {c.threshold}% <X size={12} />
      </span>
    );
  return (
    <span className="flex items-center gap-[6px] text-[12px] leading-[15px]">
      <span className="h-[8px] w-[8px] shrink-0 rounded-full" style={{ background: DOT[state] }} />
      <b className="text-ink">{c.name}</b>
      <span className="text-muted">{c.tier ? `Tier ${c.tier}` : "—"}</span>
      <span className="ml-auto whitespace-nowrap">{mark}</span>
    </span>
  );
}

function SegmentTable({
  rows,
  selected,
  setSeg,
  feed,
  sort,
  setSort,
  sent,
  onSend,
  pin,
}: {
  rows: BankRow[];
  selected: string;
  setSeg: (s: string) => void;
  feed: BankFeed | null;
  sort: SortKey;
  setSort: (s: SortKey) => void;
  sent: Record<string, boolean>;
  onSend: (id: string) => void;
  pin: { seg: string; name: string } | null;
}) {
  const Head = ({ k, label, sub, right = true }: { k?: SortKey; label: string; sub?: string; right?: boolean }) => (
    <div className={`whitespace-nowrap leading-tight ${right ? "text-right" : ""}`}>
      {k ? (
        <button onClick={() => setSort(k)} className={`font-bold hover:text-orange ${sort === k ? "text-orange" : "text-ink"}`}>
          {label}
          {sort === k ? " ▾" : ""}
        </button>
      ) : (
        <b className="text-ink">{label}</b>
      )}
      {sub && <div className="text-muted">{sub}</div>}
    </div>
  );
  return (
    <div className="relative z-30 flex w-[700px] shrink-0 flex-col rounded-[8px] bg-white px-[8px] pb-[2px] pt-[6px] text-[12px]">
      <div className="grid items-end gap-x-[6px] border-b border-line pb-[3px] pl-[6px]" style={{ gridTemplateColumns: COLS }}>
        <Head label="Segment, ranked by expected value" right={false} />
        <Head k="size" label="Size" />
        <span title="Targetable = consented AND passed the data quality gate"><Head k="targetable" label="Targetable" sub="after gate" /></span>
        <span title="Conversion uplift in points vs the 10% holdout group"><Head k="uplift" label="Uplift" sub="vs holdout" /></span>
        <span title="S$ a year. Appendix E where it has a figure, otherwise illustrative"><Head k="value" label="Est. value" sub="S$ a year" /></span>
        <Head label="CDE health" right={false} />
        <Head label="Status" right={false} />
      </div>
      {rows.map((r, i) => {
        const sg = r.sg;
        const Icon = ICONS[sg.icon];
        const isSel = sg.id === selected;
        const rec = sg.id === bankView.recommended;
        const dep = feed ? sg.feeds.includes(feed.id) : false;
        const tint = dep ? (feed!.status === "amber" ? "#FFEFC7" : "#E3F1E9") : isSel ? "#FFF1E8" : "transparent";
        return (
          <div
            key={sg.id}
            onClick={() => setSeg(sg.id)}
            className="relative grid cursor-pointer items-center gap-x-[6px] border-b border-line py-[2px] pl-[6px] last:border-b-0 hover:bg-cream"
            style={{ gridTemplateColumns: COLS, background: tint, borderLeft: rec ? "3px solid #FF6100" : "3px solid transparent", marginLeft: -3, minHeight: 38 }}
          >
            <Tip
              w={310}
              at="down"
              tip={
                <>
                  <b className="block text-[13px]">{sg.name}</b>
                  <span className="block text-[12px] leading-snug">{sg.ruleFull}</span>
                  <span className="mt-[2px] block text-[12px] text-dark-2">
                    Campaign: <b>{sg.campaign}</b>
                  </span>
                  {sg.categoryMix && (
                    <span className="mt-[5px] block border-t border-line pt-[4px]">
                      <span className="block text-[12px] font-bold">Spend by category in this segment</span>
                      <span className="grid grid-cols-2 gap-x-[10px]">
                        {sg.categoryMix.map((c) => (
                          <span key={c.name} className="flex items-center gap-[5px] text-[12px] leading-[15px]">
                            <span className="w-[58px] shrink-0">{c.name}</span>
                            <span className="h-[7px] rounded-full bg-orange" style={{ width: c.pct * 1.1 }} />
                            <span className="text-dark-2">{c.pct}%</span>
                          </span>
                        ))}
                      </span>
                      <span className="mt-[3px] block text-[12px] leading-snug" style={{ color: WARN }}>
                        {bankView.categoryNote}
                      </span>
                    </span>
                  )}
                </>
              }
            >
              <span className="flex min-w-0 items-center gap-[7px]">
                <Icon size={16} className="shrink-0 text-orange" />
                <span className="min-w-0">
                  <span className="flex items-center gap-[6px] whitespace-nowrap">
                    <b className="text-[14px] text-ink">{sg.name}</b>
                    {rec && <span className="rounded-full bg-orange px-[7px] text-[12px] font-bold leading-[16px] text-white">Recommended next</span>}
                    {pin?.seg === sg.id && (
                      <span className="pop-in inline-flex items-center gap-[3px] rounded-full bg-ink px-[7px] text-[12px] font-bold leading-[16px] text-white">
                        <UserRound size={11} /> {pin.name}
                      </span>
                    )}
                  </span>
                  <span className="block truncate text-[12px] leading-[15px] text-muted" style={{ maxWidth: 200 }}>
                    {sg.rule}
                  </span>
                </span>
              </span>
            </Tip>
            <span className="text-right text-[13px] text-ink">{n(sg.size)}</span>
            <span className="text-right leading-tight">
              <b className={`block text-[13px] ${sg.status === "held" ? "text-[#C0392B]" : "text-ink"}`}>{n(r.targetable)}</b>
              <span className="block text-[12px] text-muted">{n(r.held)} held</span>
            </span>
            <span className="text-right text-[13px] font-bold text-pass">+{r.uplift.toFixed(1)}</span>
            <span className="text-right leading-tight">
              <b className={`block text-[13px] ${sg.status === "held" ? "text-muted" : "text-ink"}`}>S${sg.valueM.toFixed(2)}m</b>
              <span className="block text-[12px] text-muted">{sg.valueBasis === "deck" ? "Appendix E" : "illustrative"}</span>
            </span>
            <Tip
              w={286}
              at={i >= 4 ? "up" : "down"}
              align="right"
              tip={
                <>
                  <b className="mb-[3px] block text-[12px]">CDEs used by {sg.name}</b>
                  {r.cdeHealth.map(({ cde, state }) => (
                    <CdeLine key={cde.id} c={cde} state={state} />
                  ))}
                </>
              }
            >
              <span className="flex items-center gap-[3px]">
                {r.cdeHealth.map(({ cde, state }) => (
                  <span key={cde.id} className="h-[9px] w-[9px] rounded-full" style={{ background: DOT[state] }} />
                ))}
              </span>
            </Tip>
            <span className="leading-tight">
              {sg.status === "live" && (
                <b className="inline-flex items-center gap-[5px] text-[13px] text-pass">
                  <span className="h-[8px] w-[8px] rounded-full bg-pass" /> Live
                </b>
              )}
              {sg.status === "approval" && (
                <>
                  <b className="block text-[12px] text-ink">Awaiting approval</b>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onSend(sg.id);
                    }}
                    className={`mt-[1px] inline-flex items-center gap-[4px] rounded-full px-[9px] text-[12px] font-bold leading-[17px] ${sent[sg.id] ? "bg-cream text-dark-2" : "bg-ink text-white"}`}
                  >
                    {sent[sg.id] ? <Clock size={11} /> : <Send size={11} />}
                    {sent[sg.id] ? "Sent, pending" : "Send for approval"}
                  </button>
                </>
              )}
              {sg.status === "held" && (
                <>
                  <b className="block text-[13px] text-[#C0392B]">Held: data quality</b>
                  <span className="block text-[12px] text-[#C0392B]">{sg.heldBy?.reason}</span>
                </>
              )}
            </span>
          </div>
        );
      })}
    </div>
  );
}

// 3. drill-down -------------------------------------------------------------------

function DrillDown({ row: r }: { row: BankRow }) {
  const sg = r.sg;
  const Icon = ICONS[sg.icon];
  const steps = [
    { label: "In segment", v: sg.size, drop: 0, why: "" },
    { label: "With consent", v: r.consented, drop: sg.size - r.consented, why: "no consent" },
    { label: "Passed gate", v: r.targetable, drop: r.held, why: "held" },
    { label: "Not in holdout", v: r.notHoldout, drop: r.holdout, why: `holdout ${bankView.holdoutPct}%` },
    { label: "Prompted", v: r.prompted, drop: r.deferred, why: "queued" },
    { label: "Converted", v: r.converted, drop: r.prompted - r.converted, why: "no action" },
  ];
  // biggest drop before the prompt is sent (conversion is behaviour, not a loss to explain)
  const loss = [
    { drop: steps[1].drop, text: "without marketing consent" },
    { drop: steps[2].drop, text: `held: ${r.holds[0]?.reason ?? "data quality"}` },
    { drop: steps[3].drop, text: `in the ${bankView.holdoutPct}% holdout` },
    { drop: steps[4].drop, text: "queued (better offer)" },
  ];
  const big = loss.reduce((a, b) => (b.drop > a.drop ? b : a));
  const gateTop = r.holds[0];
  const held = sg.status === "held";
  const maxW = 84;
  const rate = (x: number) => `${x.toFixed(1)}%`;

  return (
    <div className="flex min-w-0 flex-1 flex-col gap-[6px]">
      <div key={sg.id} className="fade-in rounded-[8px] bg-white px-[10px] pb-[4px] pt-[5px] text-[12px]">
        <div className="mb-[3px] flex items-center gap-[6px]">
          <Icon size={16} className="text-orange" />
          <b className="text-[14px] text-ink">{sg.name}</b>
          <Caps className="!text-[12px]">funnel</Caps>
          <span className="ml-auto text-muted">
            of {n(bankView.base.customers)} in scope · {bankView.base.consentPct}% consented overall
          </span>
        </div>
        {steps.map((s, i) => (
          <div key={s.label} className="grid items-center gap-x-[6px] leading-[17px]" style={{ gridTemplateColumns: "82px 1fr 118px" }}>
            <span className="text-ink">{s.label}</span>
            <span className="flex items-center gap-[5px]">
              <span className={`h-[11px] rounded-[3px] ${i === 5 ? "bg-pass" : i === 2 ? "bg-ink" : "bg-orange"}`} style={{ width: Math.max(2, (s.v / sg.size) * maxW) }} />
              <b className="text-ink">{n(s.v)}</b>
            </span>
            <span className={`truncate ${i === 2 && s.drop > 0 ? "font-bold text-[#C0392B]" : i > 0 && i < 5 && s.drop === big.drop && s.drop > 0 ? "font-bold text-orange" : "text-muted"}`}>
              {i > 0 && (s.drop > 0 || i === 2) ? `−${n(s.drop)} ${s.why}` : ""}
            </span>
          </div>
        ))}
        <div className="mt-[2px] border-t border-line pt-[3px] leading-[16px] text-dark-2">
          <b className="text-ink">Top drop:</b> {n(big.drop)} {big.text}
          {gateTop && big.text.indexOf("held") !== 0 && (
            <>
              {" "}
              · <b className="text-[#C0392B]">Gate:</b> {n(gateTop.count)} {gateTop.reason}
            </>
          )}
        </div>
      </div>

      <div key={`b${sg.id}`} className="fade-in flex min-h-0 flex-1 gap-[6px]">
        <div className="flex w-[172px] shrink-0 flex-col rounded-[8px] bg-white px-[10px] py-[5px] text-[12px]">
          <div className="whitespace-nowrap text-[12px] font-bold uppercase tracking-[0.04em] text-orange">Targeted vs holdout</div>
          <div className="whitespace-nowrap text-muted">{held ? "Last run, before hold" : sg.basis}</div>
          <div className="mt-[4px] flex flex-col gap-[3px]">
            {(
              [
                ["Targeted", sg.targetedRate, "bg-orange"],
                ["Holdout", sg.holdoutRate, "bg-dark-2"],
              ] as const
            ).map(([l, v, c]) => (
              <div key={l} className="flex items-center gap-[5px]">
                <span className="w-[52px] shrink-0">{l}</span>
                <span className={`h-[10px] rounded-[3px] ${c}`} style={{ width: (v / sg.targetedRate) * 40 }} />
                <b>{rate(v)}</b>
              </div>
            ))}
          </div>
          <div className="mt-auto font-serif text-[17px] leading-none text-orange">+{r.uplift.toFixed(1)} pts</div>
          <div className="text-muted">uplift, 30 days</div>
        </div>

        <div className="min-w-0 flex-1 rounded-[8px] bg-white px-[10px] py-[5px] text-[12px]">
          <div className="whitespace-nowrap text-[12px] font-bold uppercase tracking-[0.04em] text-orange">Data quality: this segment</div>
          <div className="mt-[2px] flex flex-col">
            {r.cdeHealth.map(({ cde, state }) => (
              <CdeLine key={cde.id} c={cde} state={state} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// 4. overlap arbitration ----------------------------------------------------------

function Arbitration({ from }: { from: (typeof TARGET_CUSTOMERS)[number] | null }) {
  const o = bankOverlap();
  const who = from ?? TARGET_CUSTOMERS[0];
  const ex = bankView.arbitration[who.id];
  const segName = (id: string) => bankView.segments.find((s) => s.id === id)?.name ?? id;
  const bar = [
    { label: "1", pct: bankView.overlap.one, count: o.one, c: "bg-dark-2" },
    { label: "2", pct: bankView.overlap.two, count: o.two, c: "bg-orange-light" },
    { label: "3+", pct: bankView.overlap.threePlus, count: o.threePlus, c: "bg-orange" },
  ];
  return (
    <div className="relative z-10 flex h-[70px] shrink-0 items-center gap-[16px] rounded-[8px] bg-white px-[12px] text-[12px]">
      <div className="w-[330px] shrink-0">
        <Caps className="!text-[12px]">One prompt a day: overlap</Caps>
        <div className="leading-[16px] text-ink">
          <b>{o.multiPct}%</b> of {n(o.unique)} targetable customers are in more than one segment
        </div>
        <div className="mt-[3px] flex h-[10px] overflow-hidden rounded-full">
          {bar.map((b) => (
            <span key={b.label} className={b.c} style={{ width: `${b.pct}%` }} title={`${b.label} segment${b.label === "1" ? "" : "s"}: ${n(b.count)}`} />
          ))}
        </div>
        <div className="flex gap-[10px] leading-[15px] text-dark-2">
          {bar.map((b) => (
            <span key={b.label}>
              <b className="text-ink">{b.label}</b> seg · {b.pct}% · {n(b.count)}
            </span>
          ))}
        </div>
      </div>
      <div className="h-[46px] w-px shrink-0 bg-line" />
      <div className="min-w-0 flex-1 leading-[17px] text-ink">
        <Caps className="!text-[12px]">Worked example: the engine picks one</Caps>
        <span key={who.id} className="fade-in block">
          <b className={from ? "rounded-full bg-orange px-[7px] text-white" : ""}>{who.name}</b>
          {from && <span className="pop-in ml-[4px] text-[12px] text-orange">is here</span>}
          {": "}
          {ex.checks.map((c, i) => (
            <span key={c.segment} className="whitespace-nowrap">
              {i > 0 && " · "}
              {segName(c.segment)} {c.ok ? <Check size={12} className="inline text-pass" strokeWidth={3} /> : <X size={12} className="inline text-[#C0392B]" strokeWidth={3} />}
            </span>
          ))}{" "}
          → {ex.outcome}
        </span>
      </div>
    </div>
  );
}

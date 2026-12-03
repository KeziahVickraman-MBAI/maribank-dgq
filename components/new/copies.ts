/**
 * The CDE-aligned copies of the three component summary slides (new-12, new-13, new-14). Each is cloned from the old
 * slide's shapes in data/deck.json, so layout, S$ values, examples and accountable owners stay exactly as they were;
 * only the data and data quality text boxes are replaced, with text from data/dq.ts (COMPONENT_COPY).
 */
import deckData from "@/data/deck.json";
import { COMPONENT_COPY } from "@/data/dq";
import { patchText } from "@/data/layoutTweaks";
import type { DeckData, DeckElement, DeckPara, DeckShape, DeckSlide } from "@/components/deck/types";

const DECK = deckData as unknown as DeckData;
type Copy = { dataUsed: string[]; wrong: string; root: string; fix: string[]; control: string[]; bar?: string };

const COPY_FOR: Record<number, Copy> = { 12: COMPONENT_COPY.crossSell, 13: COMPONENT_COPY.targeting, 14: COMPONENT_COPY.experience };
/** Title changes (the old titles that no longer match the report's thresholds). */
const TITLE_FOR: Record<number, string> = { 13: "Targeting decides who is contacted, so identity and consent carry the strictest rules" };

const textOf = (el: DeckElement) => (el.t === "shape" && el.text ? el.text.paras.map((p) => p.runs.map((r) => r.text ?? "").join("")).join(" ") : "");

/** Old shape index -> the label it must start with (a guard: the copy must be patching the shapes it thinks it is). */
const SLOTS = { dataLabel: 16, data: 17, wrongLabel: 19, wrong: 20, root: 21, fixLabel: 23, fix: 24, controlLabel: 26, control: 27, bar: 32, title: 2 } as const;

export function componentCopy(src: number): DeckSlide {
  const slide = DECK.slides.find((s) => s.n === src);
  const c = COPY_FOR[src];
  if (!slide || !c) throw new Error(`no component copy for slide ${src}`);
  const els = slide.elements.map((e) => e) as DeckElement[];
  const expect = (i: number, prefix: string) => {
    if (!textOf(els[i]).startsWith(prefix)) throw new Error(`slide ${src} shape ${i}: expected "${prefix}", found "${textOf(els[i]).slice(0, 30)}"`);
  };
  expect(SLOTS.dataLabel, "DATA USED");
  expect(SLOTS.wrongLabel, "WHAT GOES WRONG");
  expect(SLOTS.fixLabel, "THE FIX");
  expect(SLOTS.controlLabel, "CONTROL AND THRESHOLD");

  const shape = (i: number) => els[i] as DeckShape;
  const withParas = (i: number, paras: DeckPara[]) => {
    const el = shape(i);
    els[i] = { ...el, text: { ...el.text!, paras } };
  };
  const proto = (i: number, k = 0) => shape(i).text!.paras[Math.min(k, shape(i).text!.paras.length - 1)];
  /** Text with **bold** and ~~small muted~~ spans becomes runs; the paragraph's first run supplies the style. */
  const rich = (base: DeckPara["runs"][number], text: string) => {
    let bold = false;
    let small = false;
    return text
      .split(/(\*\*|~~)/)
      .flatMap((t) => {
        if (t === "**") return ((bold = !bold), []);
        if (t === "~~") return ((small = !small), []);
        if (!t) return [];
        return [small ? { ...base, text: t, b: false, i: true, sz: Math.max(10, base.sz * 0.8), color: "#6F665F" } : { ...base, text: t, b: bold ? true : base.b }];
      });
  };
  const single = (i: number, text: string) => withParas(i, [{ ...proto(i), runs: rich(proto(i).runs[0], text) }]);

  withParas(SLOTS.data, c.dataUsed.map((t) => ({ ...proto(SLOTS.data), runs: rich(proto(SLOTS.data).runs[0], t) })));
  single(SLOTS.wrong, c.wrong);
  single(SLOTS.root, c.root);
  withParas(
    SLOTS.fix,
    c.fix.map((t, k) => {
      const pr = proto(SLOTS.fix, k);
      const at = t.indexOf(": ");
      return { ...pr, runs: [{ ...pr.runs[0], text: t.slice(0, at + 2) }, ...rich(pr.runs[1], t.slice(at + 2))] };
    }),
  );
  withParas(SLOTS.control, c.control.map((t) => ({ ...proto(SLOTS.control), runs: rich(proto(SLOTS.control).runs[0], t) })));
  if (c.bar) single(SLOTS.bar, c.bar);
  const title = TITLE_FOR[src];
  if (title) single(SLOTS.title, title);
  const out = { ...slide, elements: els, title: title ?? slide.title };
  // targeting summary: the example is the frequent-traveller card offer, not the birthday treat
  return src === 13 ? patchText(out, [["birthday treat for cardholders", "frequent-traveller card offer"]]) : out;
}

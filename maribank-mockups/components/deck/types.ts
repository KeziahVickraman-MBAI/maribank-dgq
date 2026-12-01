/** Shape of data/deck.json, written by scripts/pptx-to-deck.py. Units: inches and points. */

export interface DeckRun {
  text?: string;
  br?: boolean;
  sz: number;
  b?: boolean;
  i?: boolean;
  u?: boolean;
  color?: string;
  font?: "serif" | "sans";
  spc?: number;
  baseline?: number;
  field?: "slidenum";
}
export interface DeckPara {
  algn: string;
  marL: number;
  indent: number;
  bullet?: string;
  spcBef?: number;
  spcAft?: number;
  lnSpc?: number;
  runs: DeckRun[];
}
export interface DeckText {
  ins: [number, number, number, number];
  anchor: string;
  paras: DeckPara[];
}
interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}
export interface DeckShape extends Box {
  t: "shape";
  name?: string;
  geom: string;
  adj: number | null;
  rot?: number;
  flipH?: boolean;
  flipV?: boolean;
  fill: { color: string | null; alpha: number } | null;
  line: { w: number; color: string | null; alpha: number; dash: string; head: string | null; tail: string | null } | null;
  text: DeckText | null;
  ph?: string;
}
export interface DeckPic extends Box {
  t: "pic";
  src: string;
  geom: string;
  adj: number | null;
  alt?: string;
}
export interface DeckTable extends Box {
  t: "table";
  cols: number[];
  rows: {
    h: number;
    cells: {
      text: DeckText | null;
      fill: string | null;
      borders: Partial<Record<"L" | "R" | "T" | "B", { w: number; color: string | null }>>;
      span: number;
      rowSpan: number;
      hMerge: boolean;
      vMerge: boolean;
    }[];
  }[];
}
export interface DeckChart extends Box {
  t: "chart";
  title: string;
  cats: string[];
  vals: number[];
  colors: string[];
  suffix: string;
  gap: number;
  min?: number;
}
export type DeckElement = (DeckShape | DeckPic | DeckTable | DeckChart) & { _hidden?: boolean };

export interface DeckSlide {
  n: number;
  layout: string;
  bg: string;
  title: string;
  elements: DeckElement[];
  notes: string[];
  hidden: boolean;
}
export interface DeckData {
  source: string;
  size: { w: number; h: number };
  slides: DeckSlide[];
}

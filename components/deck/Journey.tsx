"use client";

import { createContext, useContext, useState } from "react";
import type { Chip } from "@/data/journey";

/** Navigation by slide id, provided by DeckApp. `via` records where a chip was clicked from, for the Back chip. */
export const DeckNav = createContext<{ goId: (id: string, via?: boolean) => void; numOf: (id: string) => number }>({ goId: () => {}, numOf: () => 0 });
export const useDeckNav = () => useContext(DeckNav);

const ORANGE = "#FF6100";
const DEEP = "#C74400";

/** One "See more" button, bottom right: a single link opens directly; several open a short list of appendix slides. */
export function SeeMore({ chips, go }: { chips: Chip[]; go: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const btn = { all: "unset", cursor: "pointer", boxSizing: "border-box", fontSize: 12, fontWeight: 600, lineHeight: "20px", padding: "0 10px", borderRadius: 999, border: `1px solid #FFD2B8`, color: DEEP, background: "#fff", whiteSpace: "nowrap" } as const;
  const single = chips.length === 1;
  return (
    <div data-seemore style={{ position: "absolute", right: 57.6, top: 650, zIndex: 30 }}>
      {open && !single && (
        <div className="font-sans" style={{ position: "absolute", right: 0, bottom: 26, minWidth: 220, background: "#fff", border: "1px solid #EADFD6", borderRadius: 10, boxShadow: "0 8px 24px rgba(43,36,32,0.14)", padding: 6 }}>
          {chips.map((c) => (
            <button
              key={c.id + c.label}
              type="button"
              onClick={() => {
                setOpen(false);
                go(c.id);
              }}
              style={{ all: "unset", cursor: "pointer", display: "block", boxSizing: "border-box", width: "100%", padding: "6px 10px", borderRadius: 6, fontSize: 13, color: "#2B2420", whiteSpace: "nowrap" }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#FFF4EC")}
              onMouseLeave={(e) => (e.currentTarget.style.background = "transparent")}
            >
              {c.label} <span style={{ color: ORANGE }}>→</span>
            </button>
          ))}
        </div>
      )}
      <button type="button" className="font-sans" style={btn} onClick={() => (single ? go(chips[0].id) : setOpen((v) => !v))}>
        {single ? `See more → ${chips[0].label}` : `See more in the appendix (${chips.length}) ${open ? "▾" : "▴"}`}
      </button>
    </div>
  );
}

/** "← Back to the presentation", top right of a linked appendix slide. */
export function BackChip({ onClick }: { onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="font-sans"
      style={{ all: "unset", cursor: "pointer", position: "absolute", right: 57.6, top: 30, zIndex: 30, boxSizing: "border-box", fontSize: 12, fontWeight: 700, lineHeight: "22px", padding: "0 12px", borderRadius: 999, border: `1.5px solid ${ORANGE}`, color: DEEP, background: "#fff", whiteSpace: "nowrap" }}
    >
      ← Back to the presentation
    </button>
  );
}

export function SlideNote({ children }: { children: string }) {
  return (
    <div className="font-sans" style={{ position: "absolute", left: 57.6, top: 651, width: 640, fontSize: 12, lineHeight: 1.3, color: "#6F665F", zIndex: 30 }}>
      {children}
    </div>
  );
}

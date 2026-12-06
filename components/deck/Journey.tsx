"use client";

import { createContext, useContext, useState } from "react";
import type { Chip } from "@/data/journey";

/** Navigation by slide id, provided by DeckApp. `via` records where a chip was clicked from, for the Back chip. */
export const DeckNav = createContext<{ goId: (id: string, via?: boolean) => void; numOf: (id: string) => number }>({ goId: () => {}, numOf: () => 0 });
export const useDeckNav = () => useContext(DeckNav);

const ORANGE = "#FF6100";
const DEEP = "#C74400";

/** One "More in appendix" button, in the footer row beside the page number: a single link opens directly; several open a short list of appendix slides. */
export function SeeMore({ chips, go }: { chips: Chip[]; go: (id: string) => void }) {
  const [open, setOpen] = useState(false);
  const btn = { all: "unset", cursor: "pointer", boxSizing: "border-box", fontSize: 12, fontWeight: 600, lineHeight: "20px", padding: "0 10px", borderRadius: 999, border: "1px solid #E6DED7", color: "#8A817A", background: "#fff", whiteSpace: "nowrap" } as const;
  // in the footer row, centred on its line (y 691) and just left of the page number
  return (
    <div data-seemore style={{ position: "absolute", right: 82, top: 678, zIndex: 30 }}>
      {open && (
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
      <button type="button" className="font-sans" style={btn} onClick={() => setOpen((v) => !v)}>
        {`More in appendix ${open ? "▾" : "▴"}`}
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
      className="font-sans no-print"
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

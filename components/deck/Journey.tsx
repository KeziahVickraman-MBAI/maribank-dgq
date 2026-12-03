"use client";

import { createContext, useContext } from "react";
import type { Chip } from "@/data/journey";

/** Navigation by slide id, provided by DeckApp. `via` records where a chip was clicked from, for the Back chip. */
export const DeckNav = createContext<{ goId: (id: string, via?: boolean) => void; numOf: (id: string) => number }>({ goId: () => {}, numOf: () => 0 });
export const useDeckNav = () => useContext(DeckNav);

const ORANGE = "#FF6100";
const DEEP = "#C74400";

/** "See more →" chips, bottom right: small, orange outline. */
export function SeeMore({ chips, go }: { chips: Chip[]; go: (id: string) => void }) {
  return (
    <div style={{ position: "absolute", right: 57.6, top: 650, display: "flex", gap: 8, zIndex: 30 }}>
      {chips.map((c) => (
        <button
          key={c.id + c.label}
          type="button"
          onClick={() => go(c.id)}
          className="font-sans"
          style={{ all: "unset", cursor: "pointer", boxSizing: "border-box", fontSize: 12, fontWeight: 600, lineHeight: "20px", padding: "0 10px", borderRadius: 999, border: `1.5px solid ${ORANGE}`, color: DEEP, background: "#fff", whiteSpace: "nowrap" }}
        >
          See more → {c.label}
        </button>
      ))}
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

"use client";

import { createContext, useContext } from "react";
import { STEPS, STEP_FIRST, type Chip } from "@/data/journey";

/** Navigation by slide id, provided by DeckApp. `via` records where a chip was clicked from, for the Back chip. */
export const DeckNav = createContext<{ goId: (id: string, via?: boolean) => void }>({ goId: () => {} });
export const useDeckNav = () => useContext(DeckNav);

const INK = "#2B2420";
const ORANGE = "#FF6100";
const DEEP = "#C74400";

/** The slim journey tracker across the top of a step slide: nine numbered dots with short labels. */
export function Tracker({ current, go }: { current: number; go: (id: string) => void }) {
  return (
    <nav aria-label="Journey" style={{ position: "absolute", left: 57.6, width: 1164.8 - 70, top: 3, height: 20, display: "flex", alignItems: "center", zIndex: 30 }}>
      {STEPS.map((s, i) => {
        const done = s.n <= 2 || s.n < current;
        const now = s.n === current;
        return (
          <div key={s.n} style={{ display: "flex", alignItems: "center", flex: i < STEPS.length - 1 ? 1 : "none", minWidth: 0 }}>
            <button
              type="button"
              onClick={() => go(STEP_FIRST[s.n])}
              title={`Step ${s.n}: ${s.name}`}
              aria-current={now ? "step" : undefined}
              className="font-sans"
              style={{ all: "unset", cursor: "pointer", display: "flex", alignItems: "center", gap: 5, whiteSpace: "nowrap" }}
            >
              <span
                style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", width: 18, height: 18, borderRadius: "50%", boxSizing: "border-box", fontSize: 12, fontWeight: 700, lineHeight: 1, background: now ? ORANGE : done ? INK : "#fff", color: now || done ? "#fff" : INK, border: `1.5px solid ${now ? ORANGE : done ? INK : "#B9AEA6"}` }}
              >
                {s.n}
              </span>
              <span style={{ fontSize: 12, lineHeight: 1, fontWeight: now ? 700 : 500, color: now ? DEEP : done ? INK : "#6F665F" }}>{s.label}</span>
            </button>
            {i < STEPS.length - 1 && <span aria-hidden style={{ flex: 1, height: 1.5, margin: "0 6px", background: s.n < current ? INK : "#E3D9D1", minWidth: 6 }} />}
          </div>
        );
      })}
    </nav>
  );
}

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

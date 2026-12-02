"use client";

import { FLOW_INSIGHT, FLOW_STAGES, SHOPEE_STRIP, WALKTHROUGH } from "@/data/foundation";
import { Card, Chip, Frame, Gate, InsightBar, Label, T, X0, CW, abs, type NewProps } from "./ui";

const dash = (s: string) => s.replace(/-/g, "–");
const GAP = 12;
const CARD_W = (CW - 6 * GAP) / 7;
const BAND_Y = 168;
const BAND_H = 184;

/** new-09: the seven-stage flow (the report's Figure 1) and the click-through of one customer's payment. */
export function HowDataFlows(p: NewProps) {
  const step = p.step; // 0 = overview, 1..7 = one beat per stage
  const beat = step >= 1 ? WALKTHROUGH.beats[step - 1] : null;
  const stageName = beat ? FLOW_STAGES[beat.stage - 1].name : "";
  const cx = (i: number) => X0 + i * (CARD_W + GAP) + CARD_W / 2;
  const arrowY = BAND_Y + BAND_H + 6;
  const panelY = arrowY + 26;
  return (
    <Frame p={p}>
      {/* the seven stages */}
      {FLOW_STAGES.map((s, i) => {
        const on = step === s.n;
        const dim = step > 0 && !on;
        return (
          <Card
            key={s.n}
            tone={on ? "white" : "cream"}
            style={{ ...abs(X0 + i * (CARD_W + GAP), BAND_Y, CARD_W, BAND_H), padding: "10px 10px 8px", border: `2px solid ${on ? T.orange : s.gate ? "#F6B48A" : "transparent"}`, opacity: dim ? 0.5 : 1, boxShadow: on ? "0 8px 22px rgba(255,97,0,0.28)" : "none", transition: "opacity .35s, box-shadow .35s, border-color .35s, background .35s" }}
          >
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 28 }}>
              <span className="font-sans" style={{ width: 24, height: 24, borderRadius: "50%", background: T.orange, color: T.white, fontSize: 13, fontWeight: 700, display: "inline-flex", alignItems: "center", justifyContent: "center" }}>{s.n}</span>
              {s.gate ? <Gate n={s.gate as 1 | 2} /> : null}
            </div>
            <div className="font-sans" style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.15, marginTop: 5, color: T.deep }}>{s.name}</div>
            <div className="font-sans" style={{ fontSize: 12, lineHeight: 1.25, marginTop: 4, color: T.ink }}>{s.text}</div>
            <div style={{ position: "absolute", left: 10, right: 10, bottom: 8, display: "flex", flexDirection: "column", gap: 3, alignItems: "flex-start" }}>
              <Chip>{dash(s.cde)}</Chip>
              {s.ref ? <Chip tone="ref">{s.ref}</Chip> : null}
              {s.rules ? <Chip tone="rule">{dash(s.rules)}</Chip> : null}
              {s.note ? <span className="font-sans" style={{ fontSize: 12, color: T.muted, lineHeight: 1.1 }}>{s.note}</span> : null}
            </div>
          </Card>
        );
      })}
      {/* arrows between the stages */}
      {FLOW_STAGES.slice(0, 6).map((s, i) => (
        <span key={s.n} className="font-sans" style={{ ...abs(X0 + (i + 1) * (CARD_W + GAP) - GAP - 1, BAND_Y + BAND_H / 2 - 12, GAP + 2, 24), color: T.orange, fontSize: 16, fontWeight: 700, textAlign: "center", zIndex: 1 }}>›</span>
      ))}
      {/* the return arrow: responses come back as data */}
      <svg style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }} width={1280} height={720} aria-hidden>
        <defs>
          <marker id="flow-ret" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill={step === 7 ? T.orange : "#B9ADA4"} />
          </marker>
        </defs>
        <path d={`M ${cx(6)} ${BAND_Y + BAND_H} V ${arrowY + 10} H ${cx(0)} V ${BAND_Y + BAND_H + 2}`} fill="none" stroke={step === 7 ? T.orange : "#B9ADA4"} strokeWidth={step === 7 ? 2.4 : 1.6} strokeDasharray={step === 7 ? undefined : "5 4"} markerEnd="url(#flow-ret)" style={{ transition: "stroke .35s" }} />
      </svg>
      <div className="font-sans" style={{ ...abs(cx(2), arrowY - 1, cx(4) - cx(2), 20), textAlign: "center", fontSize: 12, fontWeight: 600, color: step === 7 ? T.deep : T.muted, background: T.white, lineHeight: "20px" }}>
        responses return as data for the next prompt
      </div>

      {/* the click-through */}
      <Card tone="peach" style={{ ...abs(X0, panelY, CW * 0.64 - 6, 134), padding: "12px 18px" }}>
        {beat ? (
          <div key={`${p.run}-${step}`} className="fade-in">
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Label>Step {step} of 7 · {stageName}</Label>
              <span style={{ display: "flex", gap: 4 }}>
                {WALKTHROUGH.beats.map((_, k) => (
                  <span key={k} style={{ width: 8, height: 8, borderRadius: "50%", background: k + 1 <= step ? T.orange : "#F6C9AC" }} />
                ))}
              </span>
            </div>
            <div className="font-sans" style={{ fontSize: 16, lineHeight: 1.35, marginTop: 7 }}>{beat.text}</div>
            <div style={{ display: "flex", gap: 6, marginTop: 9, flexWrap: "wrap" }}>
              {beat.chips.map((c) => (
                <Chip key={c} tone={c.startsWith("RD") ? "ref" : "cde"}>{dash(c)}</Chip>
              ))}
            </div>
          </div>
        ) : (
          <div key="intro" className="fade-in">
            <Label>Follow one payment</Label>
            <div className="font-sans" style={{ fontSize: 16, lineHeight: 1.35, marginTop: 7 }}>{WALKTHROUGH.intro}</div>
            <div className="font-sans" style={{ fontSize: 13, color: T.deep, fontWeight: 600, marginTop: 10 }}>Click or press → to step through. Press R to replay.</div>
          </div>
        )}
      </Card>
      <Card tone="cream" style={{ ...abs(X0 + CW * 0.64 + 6, panelY, CW * 0.36 - 6, 134), padding: "12px 18px" }}>
        <Label color={T.muted}>Why it matters</Label>
        <div className="font-sans" style={{ fontSize: 14, lineHeight: 1.35, marginTop: 7, color: T.ink }}>
          {step === 3
            ? "A failing record is quarantined here, so it never reaches the model."
            : step === 4
              ? "One wrong MCC mapping distorts the travel share and every score built on it."
              : step === 5
                ? "Gate 2 is the last check before the customer: one wrong consent or income value becomes a wrong offer."
                : step === 7
                  ? "Each response becomes data for the next prompt."
                  : "Each stage names its CDEs and the rules that test them. Gates 1 and 2 are where a bad record is stopped."}
        </div>
      </Card>

      {/* Shopee: a conditional proposal */}
      <Card dashed tone="cream" style={{ ...abs(X0, panelY + 142, CW, 62), padding: "6px 16px", display: "flex", alignItems: "center", gap: 18 }}>
        <div className="font-sans" style={{ width: 170, flexShrink: 0, fontSize: 13, fontWeight: 700, lineHeight: 1.2, color: T.deep }}>{SHOPEE_STRIP.title}</div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "5px 7px" }}>
          {SHOPEE_STRIP.items.map((it) => (
            <span key={it} className="font-sans" style={{ fontSize: 12, lineHeight: "20px", padding: "0 9px", borderRadius: 999, background: T.white, border: `1px solid ${T.line}`, whiteSpace: "nowrap" }}>{it}</span>
          ))}
        </div>
      </Card>

      <InsightBar style={abs(X0, panelY + 212, CW, 46)}>{FLOW_INSIGHT}</InsightBar>
    </Frame>
  );
}

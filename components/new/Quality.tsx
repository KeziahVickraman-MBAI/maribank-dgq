"use client";

import { useState } from "react";
import { COUNTS, DIMENSIONS, GAPS, HEAT_ROWS, RED_TABLE, RULE, RULES, passRate, resultText, statusOf, thresholdText, type Dimension, type Status } from "@/data/dq";
import { METHOD, TEST_INSIGHT } from "@/data/foundation";
import { POPULATION, fmtInt, fmtMillions } from "@/data/config";
import { Card, Chip, Frame, Gate, InsightBar, Label, STATUS_STYLE, StatusTag, T, X0, CW, abs, type NewProps } from "./ui";

/** new-10: the four-step method, then the two controls on every rule. */
/** Lecture 7 standard band: 95% and up is "Very good". The line is only shown while it is true of every rule. */
const VERY_GOOD = 95;
export function HowWeTest(p: NewProps) {
  const r12 = RULE("R12");
  const lowest = Math.min(...RULES.map(passRate));
  const allVeryGood = lowest >= VERY_GOOD;
  const s = p.step; // 0 start, 1 record travels and is blocked, 2 gauge fills and turns red
  const panelY = 322;
  const panelH = 282;
  const trackY = 128; // the line the record travels along, inside the left card
  const panelW = (CW - 16) / 2;
  const cardW = (CW - 3 * 14) / 4;
  const track = { x: 36, w: 350 };
  return (
    <Frame p={p}>
      {METHOD.map((m, i) => (
        <Card key={m.n} tone="cream" style={{ ...abs(X0 + i * (cardW + 14), 128, cardW, 96), padding: "10px 14px", display: "flex", gap: 12 }}>
          <span className="font-serif" style={{ fontSize: 30, lineHeight: 1, color: T.orange }}>{m.n}</span>
          <div>
            <div className="font-sans" style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.15 }}>{m.name}</div>
            <div className="font-sans" style={{ fontSize: 12.5, lineHeight: 1.3, marginTop: 3, color: T.ink }}>{m.text}</div>
          </div>
        </Card>
      ))}
      {/* the headline numbers */}
      <div style={{ ...abs(X0, 232, CW, 52), display: "flex", alignItems: "center", gap: 14 }}>
        {[
          [String(COUNTS.rules), "rules"],
          [String(COUNTS.zeroTolerance), "at 100%"],
        ].map(([big, small]) => (
          <div key={small} style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span className="font-serif" style={{ fontSize: 38, lineHeight: 1, color: T.deep }}>{big}</span>
            <span className="font-sans" style={{ fontSize: 15, fontWeight: 600 }}>{small}</span>
            <span className="font-sans" style={{ fontSize: 18, color: T.muted, marginLeft: 6 }}>·</span>
          </div>
        ))}
        <span className="font-sans" style={{ fontSize: 15, fontWeight: 600 }}>each failing Tier 1 record blocked at once</span>
      </div>
      {allVeryGood && (
        <div className="font-sans" style={{ ...abs(X0, 288, CW), fontSize: 15, lineHeight: 1.3, color: T.ink }}>
          All {COUNTS.rules} rules would score <b>“Very good”</b> on the Lecture 7 standard band ({VERY_GOOD}% and up; the lowest is {lowest.toFixed(2)}%), yet <b style={{ color: T.red.text }}>{COUNTS.red} are red</b>.
        </div>
      )}

      {/* left: record-level control */}
      <Card tone="white" style={{ ...abs(X0, panelY, panelW, panelH), padding: "12px 18px", overflow: "hidden" }}>
        <Label>Record-level control · fail-closed</Label>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 12 }}>
          <Card tone="cream" style={{ padding: "6px 10px", flex: 1 }}>
            <div className="font-sans" style={{ fontSize: 12, color: T.muted }}>Consent platform (authoritative)</div>
            <div className="font-sans" style={{ fontSize: 15, fontWeight: 700 }}>Withdrawn: N</div>
          </Card>
          <span className="font-serif" style={{ fontSize: 26, color: T.deep }}>≠</span>
          <Card tone="cream" style={{ padding: "6px 10px", flex: 1 }}>
            <div className="font-sans" style={{ fontSize: 12, color: T.muted }}>Feature-store copy of consent</div>
            <div className="font-sans" style={{ fontSize: 15, fontWeight: 700 }}>Opted in: Y</div>
          </Card>
        </div>
        {/* the track the record travels along */}
        <div style={{ position: "absolute", left: track.x, top: trackY, width: track.w + 92, height: 2, background: T.line }} />
        <div className="font-sans" style={{ position: "absolute", left: track.x, top: trackY - 38, fontSize: 12, color: T.muted }}>A customer record on its way to a prompt</div>
        <div
          key={`rec-${p.run}`}
          className="font-sans"
          style={{ position: "absolute", top: trackY - 18, left: track.x, width: 130, height: 38, transform: `translateX(${s >= 1 ? track.w - 150 : 0}px)`, transition: "transform 1.5s cubic-bezier(.4,0,.2,1)", background: s >= 1 ? "#FFF3EE" : T.white, border: `1.5px solid ${s >= 1 ? T.red.edge : T.ink}`, borderRadius: 8, padding: "3px 9px", fontSize: 12, lineHeight: 1.2, boxSizing: "border-box" }}
        >
          <b>Customer record</b>
          <br />
          consent copy: Y
        </div>
        <div style={{ position: "absolute", left: track.x + track.w - 12, top: trackY - 20, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
          <Gate n={2} size={34} />
          <span className="font-sans" style={{ fontSize: 12, fontWeight: 700, color: T.deep }}>Gate 2</span>
        </div>
        <div className="font-sans" style={{ position: "absolute", left: 18, right: 18, top: 196, display: "flex", justifyContent: "flex-end", opacity: s >= 1 ? 1 : 0, transition: "opacity .5s 1.3s" }}>
          <span style={{ background: T.red.bg, color: T.red.text, border: `1.5px solid ${T.red.edge}`, borderRadius: 8, padding: "6px 12px", fontSize: 14, fontWeight: 700 }}>Blocked: no prompt until copies match</span>
        </div>
        <div className="font-sans" style={{ position: "absolute", left: 18, right: 18, bottom: 12, fontSize: 12.5, color: T.muted, lineHeight: 1.3 }}>A failed sample (R24) suspends the whole rule version.</div>
      </Card>

      {/* right: population threshold */}
      <Card tone="white" style={{ ...abs(X0 + panelW + 16, panelY, panelW, panelH), padding: "12px 18px", overflow: "hidden" }}>
        <Label>Population threshold</Label>
        <div className="font-sans" style={{ fontSize: 13, color: T.muted, marginTop: 4 }}>R12 · the feature store’s consent equals the consent platform</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginTop: 8 }}>
          <span className="font-serif" style={{ fontSize: 46, lineHeight: 1, color: s >= 2 ? T.red.text : T.ink, transition: "color .6s" }}>{resultText(r12)}</span>
          <span className="font-sans" style={{ fontSize: 14, color: T.muted }}>{fmtInt(r12.failed)} failed of {fmtInt(r12.assessed)}</span>
        </div>
        {/* the gauge: 99.90% to 100%, with the green line at 100% */}
        <div style={{ position: "absolute", left: 18, right: 38, top: 142, height: 22, borderRadius: 11, background: T.cream, border: `1px solid ${T.line}`, overflow: "hidden" }}>
          <div key={`g-${p.run}`} style={{ width: s >= 2 ? `${((passRate(r12) - 99.9) / 0.1) * 100}%` : "0%", height: "100%", background: s >= 2 ? T.red.edge : T.line, transition: "width 1.4s cubic-bezier(.4,0,.2,1), background .6s" }} />
        </div>
        <div style={{ position: "absolute", right: 38, top: 134, width: 3, height: 38, background: T.green.edge, borderRadius: 2 }} />
        <div className="font-sans" style={{ position: "absolute", left: 18, top: 170, fontSize: 12, color: T.muted }}>99.90%</div>
        <div className="font-sans" style={{ position: "absolute", right: 18, top: 170, fontSize: 12, fontWeight: 700, color: T.green.text, textAlign: "right" }}>green ≥ 100%</div>
        <div className="font-sans" style={{ position: "absolute", left: 18, right: 18, top: 206, opacity: s >= 2 ? 1 : 0, transition: "opacity .5s .9s", display: "flex", alignItems: "center", gap: 10 }}>
          <StatusTag s="red" />
          <span style={{ fontSize: 14, fontWeight: 700, color: T.red.text }}>Below the red line: triggers remediation by the owner</span>
        </div>
        <div className="font-sans" style={{ position: "absolute", left: 18, right: 18, bottom: 12, fontSize: 12.5, color: T.muted, lineHeight: 1.3 }}>
          Green at or above the threshold, red below the red line, amber between. R12’s two lines are both 100%.
        </div>
      </Card>

      <InsightBar style={abs(X0, 614, CW, 48)}>{TEST_INSIGHT}</InsightBar>
    </Frame>
  );
}

const worst = (ids: string[]): Status => (ids.some((i) => statusOf(RULE(i)) === "red") ? "red" : ids.some((i) => statusOf(RULE(i)) === "amber") ? "amber" : "green");

/** new-11: the data quality dashboard (the report's Figure 2) and the gaps ranked by exposure. */
export function WhatTestShowed(p: NewProps) {
  const [sel, setSel] = useState<{ group: string; dim: Dimension } | null>(null);
  const labelW = 164;
  const colW = 78;
  const rowH = 42;
  const top = 150; // column headings
  const rowsTop = top + 26;
  const heatW = labelW + 7 * colW;
  const rx = X0 + heatW + 28;
  const rw = X0 + CW - rx;
  const cellRules = sel ? (HEAT_ROWS.find((r) => r.group === sel.group)?.cells[sel.dim] ?? []) : [];
  return (
    <Frame p={p}>
      {/* heading and counts */}
      <div className="font-sans" style={{ ...abs(X0, 118, heatW, 24), display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 14, fontWeight: 700 }}>Pass rate by CDE group and dimension · worst rule shown first</span>
        <span style={{ display: "flex", gap: 10, fontSize: 13 }}>
          {([["red", COUNTS.red], ["amber", COUNTS.amber], ["green", COUNTS.green]] as const).map(([s, n]) => (
            <span key={s} style={{ display: "flex", alignItems: "baseline", gap: 4 }}>
              <span className="font-serif" style={{ fontSize: 20, color: STATUS_STYLE[s].text }}>{n}</span>
              <span style={{ color: T.muted }}>{s}</span>
            </span>
          ))}
        </span>
      </div>
      {/* column headings */}
      {DIMENSIONS.map((d, i) => (
        <div key={d} className="font-sans" style={{ ...abs(X0 + labelW + i * colW, top, colW, 24), textAlign: "center", fontSize: 12, fontWeight: 700, color: T.muted, lineHeight: "24px" }}>{d}</div>
      ))}
      {/* rows */}
      {HEAT_ROWS.map((row, ri) => (
        <div key={row.group}>
          <div className="font-sans" style={{ ...abs(X0, rowsTop + ri * rowH, labelW, rowH - 3), display: "flex", flexDirection: "column", justifyContent: "center", paddingLeft: 8, borderLeft: `4px solid ${row.tier === 1 ? T.orange : T.sand}`, boxSizing: "border-box" }}>
            <span style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.1 }}>{row.group}</span>
            <span style={{ fontSize: 12, color: T.muted, lineHeight: 1.2 }}>{row.ids.replace(/-/g, "–")}</span>
          </div>
          {DIMENSIONS.map((d, ci) => {
            const ids = row.cells[d];
            const x = X0 + labelW + ci * colW;
            const y = rowsTop + ri * rowH;
            if (!ids) return <div key={d} className="font-sans" style={{ ...abs(x + 2, y, colW - 4, rowH - 3), display: "flex", alignItems: "center", justifyContent: "center", color: "#C9BEB5", fontSize: 13, background: "#FBF9F7", borderRadius: 6 }}>–</div>;
            const st = worst(ids);
            const c = STATUS_STYLE[st];
            const on = sel?.group === row.group && sel.dim === d;
            return (
              <button
                key={d}
                type="button"
                onClick={() => setSel(on ? null : { group: row.group, dim: d })}
                aria-label={`${row.group}, ${d}: ${ids.join(", ")}`}
                className="font-sans"
                style={{ ...abs(x + 2, y, colW - 4, rowH - 3), display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 0, background: c.bg, color: c.text, border: `${on ? 2.5 : 1}px solid ${on ? T.ink : c.edge}`, borderRadius: 6, fontSize: 12, fontWeight: 600, lineHeight: 1.2, cursor: "pointer", boxSizing: "border-box", padding: 0 }}
              >
                {ids.map((id) => (
                  <span key={id} style={{ whiteSpace: "nowrap", fontWeight: statusOf(RULE(id)) === "red" ? 800 : 600 }}>{id} {resultText(RULE(id))}</span>
                ))}
              </button>
            );
          })}
        </div>
      ))}
      <div className="font-sans" style={{ ...abs(X0, rowsTop + 10 * rowH + 4, heatW, 34), fontSize: 12, color: T.muted, lineHeight: 1.3 }}>
        Illustrative daily runs, 1–30 November 2026: {fmtInt(POPULATION.customers)} customers, {fmtMillions(POPULATION.cardTransactions)} transactions, {fmtMillions(POPULATION.promptsDispatched)} prompts ({POPULATION.label}), not MariBank data. Click a cell for its rules.
      </div>

      {/* right: the cell’s rules, or the gaps */}
      {sel ? (
        <div className="fade-in" key={`${sel.group}-${sel.dim}`} style={{ ...abs(rx, 118, rw, 480), overflow: "auto" }} data-scroll>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span className="font-serif" style={{ fontSize: 20 }}>{sel.group} · {sel.dim}</span>
            <button type="button" onClick={() => setSel(null)} className="font-sans" style={{ fontSize: 12, color: T.deep, fontWeight: 700, cursor: "pointer", background: "none", border: "none" }}>✕ Back to gaps</button>
          </div>
          {cellRules.map((id) => {
            const r = RULE(id);
            const st = statusOf(r);
            const red = RED_TABLE.find((t) => t.rules.includes(id));
            return (
              <Card key={id} tone="cream" style={{ marginTop: 8, padding: "9px 12px", borderLeft: `4px solid ${STATUS_STYLE[st].edge}` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <b className="font-sans" style={{ fontSize: 14 }}>{red ? red.cdeName : r.id}</b>
                  <Chip>{(red ? red.cde : r.cde).replace(/-/g, "–")}</Chip>
                  <StatusTag s={st} />
                </div>
                <div className="font-sans" style={{ fontSize: 12.5, color: T.muted, marginTop: 3 }}>{red ? red.type : `${r.dim} · ${r.kind === "B" ? "business" : "technical"} rule`}</div>
                <div className="font-sans" style={{ fontSize: 13, lineHeight: 1.3, marginTop: 4 }}>{red ? red.text : `${r.id} ${r.rule}`}</div>
                <div className="font-sans" style={{ fontSize: 13, marginTop: 4 }}>
                  <b>Threshold</b> {red ? red.threshold : thresholdText(r)} · <b>Nov</b> <span style={{ color: STATUS_STYLE[st].text, fontWeight: 700 }}>{red ? red.nov : resultText(r)}</span>
                  <span style={{ color: T.muted }}> ({fmtInt(r.failed)} failed of {fmtInt(r.assessed)})</span>
                </div>
                <div className="font-sans" style={{ fontSize: 13, lineHeight: 1.3, marginTop: 4 }}>
                  <b style={{ color: T.deep }}>{red ? "If it fails, AI recommendations: " : "Record-level control: "}</b>
                  {red ? red.effect : r.control}
                </div>
              </Card>
            );
          })}
        </div>
      ) : (
        <div style={abs(rx, 118, rw, 480)}>
          <Label>Gaps and priorities</Label>
          <div className="font-sans" style={{ fontSize: 13, color: T.muted, marginTop: 2 }}>Ranked by exposure, not failure count</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 10 }}>
            {GAPS.map((g) => (
              <Card key={g.n} tone="cream" style={{ padding: "10px 14px", display: "flex", gap: 12, alignItems: "flex-start", height: 96, boxSizing: "border-box" }}>
                <span className="font-serif" style={{ fontSize: 30, lineHeight: 1, color: T.orange, width: 20 }}>{g.n}</span>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <b className="font-sans" style={{ fontSize: 15 }}>{g.title}</b>
                    <span className="font-sans" style={{ fontSize: 12, fontWeight: 700, padding: "0 8px", lineHeight: "18px", borderRadius: 999, background: g.tag === "Uncontained" ? T.red.bg : T.green.bg, color: g.tag === "Uncontained" ? T.red.text : T.green.text }}>{g.tag}</span>
                  </div>
                  <div className="font-sans" style={{ fontSize: 13, lineHeight: 1.3, marginTop: 3 }}>{g.line}</div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      )}
      <InsightBar style={abs(rx, 616, rw, 44)} label="">Gaps are ranked by exposure, not failure count.</InsightBar>
    </Frame>
  );
}

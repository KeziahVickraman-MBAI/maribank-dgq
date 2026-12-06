"use client";

import { useMemo, useState, type CSSProperties, type ReactNode } from "react";
import { ARCH_GOVERNANCE, ARCH_LAYERS, CRITERIA, LINEAGE, MONITOR_ONLY, REF_DATA, REGISTER, SCORING, SHOPEE_RULES, SHOPEE_STRIP, SHOPEE_WHY, SHOPEE_LINE, TIER1_HANDLING, TRIGGERS, type LNode } from "@/data/foundation";
import { COST_BASIS, COSTS, REMEDIATION_AMBER, REMEDIATION_RED, RULES, passRate, resultText, statusOf, thresholdText, type Rule, type Status } from "@/data/dq";
import { fmtInt } from "@/data/config";
import { Badge, Card, Chip, Frame, Gate, Label, Scroll, StatusTag, T, X0, CW, abs, type NewProps } from "./ui";

const cell: CSSProperties = { fontSize: 12, lineHeight: 1.3, padding: "0 6px", display: "flex", alignItems: "center", minWidth: 0 };
const head: CSSProperties = { ...cell, fontWeight: 700, color: T.muted, textTransform: "uppercase", letterSpacing: "0.06em", background: T.cream };
const grid = (cols: string, extra?: CSSProperties): CSSProperties => ({ display: "grid", gridTemplateColumns: cols, ...extra });

/* ---------------------------------- J · CDE register ---------------------------------- */
export function AppRegister(p: NewProps) {
  const cols = "40px 168px 42px 478px 246px 1fr";
  return (
    <Frame p={p}>
      <div className="font-sans" style={{ ...abs(X0, 122, CW), ...grid(cols), height: 24 }}>
        {["ID", "CDE", "Tier", "Definition", "Golden source", "Accountable owner"].map((h) => (
          <div key={h} style={head}>{h}</div>
        ))}
      </div>
      {REGISTER.map((r, i) => (
        <div key={r.id} className="font-sans" style={{ ...abs(X0, 148 + i * 20, CW, 20), ...grid(cols), background: i % 2 ? T.white : "#FBF9F7", borderLeft: `4px solid ${r.tier === 1 ? T.orange : T.sand}`, boxSizing: "border-box", width: CW }}>
          <div style={{ ...cell, fontWeight: 700, color: T.deep }}>{r.id}</div>
          <div style={{ ...cell, fontWeight: 700 }}>{r.name}{r.override ? <span title="CDE by owner override" style={{ marginLeft: 6, color: T.orange, fontSize: 14 }}>●</span> : null}</div>
          <div style={cell}>{r.tier}</div>
          <div style={cell}>{r.def}</div>
          <div style={cell}>{r.source}</div>
          <div style={cell}>{r.owner}</div>
        </div>
      ))}
      <div className="font-sans" style={{ ...abs(X0, 148 + 24 * 20 + 8, CW), fontSize: 12, color: T.muted }}>Orange edge: Tier 1, a failing record is blocked at once. Sand edge: Tier 2, escalated if a defect is shared, large or repeated. ● marks the two CDEs by owner override (C10 and C14).</div>
    </Frame>
  );
}

/* ---------------------------------- K · scoring matrix ---------------------------------- */
const SHORT = ["Regulatory", "Privacy and security", "Reporting level", "Reputational", "Financial", "Enterprise performance", "Operational risk", "Risk management"];
export function AppScoring(p: NewProps) {
  const cols = "44px 196px repeat(8, 82px) 50px 1fr";
  return (
    <Frame p={p}>
      <div className="font-sans" style={{ ...abs(X0, 118, CW, 50), ...grid(cols), alignItems: "end" }}>
        <div style={{ ...head, height: 50 }}>ID</div>
        <div style={{ ...head, height: 50 }}>Field</div>
        {CRITERIA.map((c, i) => (
          <div key={c.n} style={{ ...head, height: 50, flexDirection: "column", justifyContent: "flex-end", gap: 2, textTransform: "none", letterSpacing: 0, textAlign: "center", padding: "0 2px 3px", lineHeight: 1.1 }}>
            <Badge n={c.n} size={18} fill />
            <span style={{ fontSize: 12, fontWeight: 600 }}>{SHORT[i]}</span>
          </div>
        ))}
        <div style={{ ...head, height: 50 }}>Met</div>
        <div style={{ ...head, height: 50 }}>Result</div>
      </div>
      {REGISTER.map((r, i) => {
        const met = SCORING[r.id];
        const hi = !!r.override;
        return (
          <div key={r.id} className="font-sans" style={{ ...abs(X0, 170 + i * 19.5, CW, 19.5), ...grid(cols), background: hi ? T.peach : i % 2 ? T.white : "#FBF9F7", boxSizing: "border-box", outline: hi ? `1.5px solid ${T.orange}` : undefined, outlineOffset: -1 }}>
            <div style={{ ...cell, fontWeight: 700, color: T.deep }}>{r.id}</div>
            <div style={{ ...cell, fontWeight: hi ? 700 : 500 }}>{r.name}</div>
            {CRITERIA.map((c) => (
              <div key={c.n} style={{ ...cell, justifyContent: "center" }}>{met.includes(c.n) ? <span style={{ width: 9, height: 9, borderRadius: "50%", background: T.orange, display: "inline-block" }} /> : null}</div>
            ))}
            <div style={{ ...cell, fontWeight: 700, justifyContent: "center" }}>{met.length}</div>
            <div style={{ ...cell, fontWeight: hi ? 700 : 400, color: hi ? T.deep : T.ink }}>{hi ? "CDE by override" : "CDE"}</div>
          </div>
        );
      })}
      <div className="font-sans" style={{ ...abs(X0, 170 + 24 * 19.5 + 6, CW), fontSize: 12, color: T.muted, lineHeight: 1.3 }}>
        A field is a CDE if it meets at least three criteria, one of them 1, 2 or 5. C10 and C14 meet only two, and enter by owner override (highlighted). Monitor-only fields not shown: {MONITOR_ONLY.length} (credit-limit utilisation, device type, raw merchant name).
      </div>
    </Frame>
  );
}

/* ---------------------------------- L · lineage ---------------------------------- */
const NODE: Record<LNode["kind"], CSSProperties> = {
  out: { background: "#FFF6F0", border: `2.5px solid ${T.orange}` },
  calc: { background: T.white, border: `1.5px dashed ${T.muted}` },
  cde: { background: "#EDE7E1", border: `1px solid ${T.line}` },
  ref: { background: T.white, border: `1.5px dotted ${T.muted}` },
};
/** One lineage figure per slide (A1, A2, A3) so each can be printed and read on its own. */
function LineageSlide({ p, index }: { p: NewProps; index: number }) {
  const L = LINEAGE[index];
  return (
    <Frame p={p}>
      <div style={{ ...abs(X0, 122, CW, 30), display: "flex", gap: 8, alignItems: "center" }}>
        {LINEAGE.map((l, i) => (
          <span key={l.key} className="font-sans" style={{ fontSize: 13, fontWeight: 700, padding: "4px 14px", borderRadius: 999, border: `1.5px solid ${i === index ? T.orange : T.line}`, background: i === index ? T.orange : T.white, color: i === index ? T.white : T.muted }}>
            {l.key} · {l.tab}
          </span>
        ))}
        <span className="font-sans" style={{ marginLeft: "auto", fontSize: 12, color: T.muted }}>Read bottom-up: golden source → computed check (ƒ) → data element used</span>
      </div>
      <div className="font-sans" style={{ ...abs(X0, 164, CW), fontSize: 15, fontWeight: 700 }}>{L.title}</div>
      <div style={{ ...abs(X0, 192, CW), display: "flex", flexDirection: "column", gap: 14 }}>
        {L.rows.map((row, ri) => (
          <div key={ri} style={{ display: "flex", justifyContent: "center", gap: 10, position: "relative" }}>
            {row.map((n) => (
              <div key={n.name} className="font-sans" style={{ ...NODE[n.kind], borderRadius: 8, padding: "6px 10px", width: Math.min(440, (CW - (row.length - 1) * 10) / row.length), boxSizing: "border-box" }}>
                <div style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.15 }}>{n.kind === "calc" ? <span style={{ color: T.muted, fontStyle: "italic", marginRight: 4 }}>ƒ</span> : null}{n.name}</div>
                {n.sub ? <div style={{ fontSize: 12, lineHeight: 1.25, color: T.muted, marginTop: 1 }}>{n.sub}</div> : null}
                {n.crit ? (
                  <div style={{ display: "flex", gap: 3, marginTop: 4 }}>
                    {n.crit.map((c) => (
                      <Badge key={c} n={c} size={17} />
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
            {ri > 0 && <span className="font-sans" style={{ position: "absolute", left: "50%", top: -13, transform: "translateX(-50%)", fontSize: 12, color: T.muted, lineHeight: "14px" }}>▲</span>}
          </div>
        ))}
      </div>
      <div className="font-sans" style={{ ...abs(X0, 628, CW, 56), fontSize: 12, lineHeight: 1.35 }}>
        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", color: T.muted }}>
          <span><span style={{ display: "inline-block", width: 14, height: 10, background: "#EDE7E1", border: `1px solid ${T.line}`, verticalAlign: "middle", marginRight: 5 }} />CDE at golden source</span>
          <span><span style={{ display: "inline-block", width: 14, height: 10, border: `1.5px dashed ${T.muted}`, verticalAlign: "middle", marginRight: 5 }} />ƒ computed field</span>
          <span><span style={{ display: "inline-block", width: 14, height: 10, border: `2px solid ${T.orange}`, verticalAlign: "middle", marginRight: 5 }} />data element or report</span>
          <span><span style={{ display: "inline-block", width: 14, height: 10, border: `1.5px dotted ${T.muted}`, verticalAlign: "middle", marginRight: 5 }} />reference data</span>
          <span>Numbered rings: the criteria the box meets (1 Regulatory … 8 Risk management)</span>
        </div>
        <div style={{ marginTop: 4 }}>{L.foot}</div>
      </div>
    </Frame>
  );
}
export const AppLineage = (p: NewProps) => <LineageSlide p={p} index={0} />;
export const AppLineageA2 = (p: NewProps) => <LineageSlide p={p} index={1} />;
export const AppLineageA3 = (p: NewProps) => <LineageSlide p={p} index={2} />;

/* ---------------------------------- M · architecture ---------------------------------- */
export function AppArchitecture(p: NewProps) {
  const boxX = X0 + 150;
  const boxW = 690;
  const ctlX = boxX + boxW + 14;
  const ctlW = X0 + CW - ctlX;
  let y = 150;
  return (
    <Frame p={p}>
      <Label style={abs(ctlX, 126, ctlW)}>CDE control point</Label>
      {ARCH_LAYERS.map((L) => {
        const rows = L.n === 1 ? 2 : 1;
        const per = L.n === 1 ? 4 : L.boxes.length;
        const h = rows === 2 ? 122 : 72;
        const top = y;
        y += h + 8;
        return (
          <div key={L.n}>
            <Card tone="cream" style={{ ...abs(X0, top, 142, h), padding: "8px 10px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <span className="font-serif" style={{ fontSize: 24, color: T.orange, lineHeight: 1 }}>{L.n}</span>
              <span className="font-sans" style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.15 }}>{L.name}</span>
            </Card>
            {L.boxes.map((b, i) => {
              const gate = (L.gate as readonly number[]).includes(i);
              const shopee = b[0] === "Shopee";
              const w = (boxW - (per - 1) * 8) / per;
              const bx = boxX + (i % per) * (w + 8);
              const by = top + Math.floor(i / per) * ((h - 6) / rows + 6);
              return (
                <Card key={b[0]} dashed={shopee} tone={gate ? "white" : "white"} style={{ ...abs(bx, by, w, (h - 6) / rows), padding: "5px 9px", border: gate ? `2px solid ${T.orange}` : shopee ? `1.5px dashed ${T.muted}` : `1px solid ${T.line}`, background: gate ? "#FFF6F0" : undefined, overflow: "hidden" }}>
                  <div className="font-sans" style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.15, display: "flex", gap: 6, alignItems: "center" }}>
                    {gate ? <Gate n={L.n === 2 ? 1 : 2} size={18} /> : null}
                    {b[0]}
                  </div>
                  <div className="font-sans" style={{ fontSize: 12, lineHeight: 1.2, color: T.muted, marginTop: 1 }}>{b[1]}</div>
                </Card>
              );
            })}
            <div className="font-sans" style={{ ...abs(ctlX, top, ctlW, h), fontSize: 12, lineHeight: 1.3, display: "flex", alignItems: "center" }}>{L.control}</div>
          </div>
        );
      })}
      <Card tone="sand" style={{ ...abs(X0, y, CW, 36), padding: "0 14px", display: "flex", alignItems: "center" }}>
        <span className="font-sans" style={{ fontSize: 12.5, fontWeight: 600 }}>{ARCH_GOVERNANCE}</span>
      </Card>
      <div className="font-sans" style={{ ...abs(X0, y + 44, CW), fontSize: 12, color: T.muted }}>Customer responses go back to Capture, so each prompt’s outcome becomes training data for the next. Shaded = control gate; dashed = conditional source.</div>
    </Frame>
  );
}

/* ---------------------------------- N · all 33 rules ---------------------------------- */
type SortKey = "id" | "cde" | "dim" | "threshold" | "result" | "status";
const ORDER_STATUS: Record<Status, number> = { red: 0, amber: 1, green: 2 };
const num = (id: string) => parseInt(id.slice(1), 10);
export function AppRules(p: NewProps) {
  const [group, setGroup] = useState("All");
  const [sort, setSort] = useState<{ key: SortKey; dir: 1 | -1 }>({ key: "status", dir: 1 });
  const [open, setOpen] = useState<string | null>(null);
  const groups = useMemo(() => ["All", ...Array.from(new Set(RULES.map((r) => r.group)))], []);
  const rows = useMemo(() => {
    const val = (r: Rule): number | string => ({ id: num(r.id), cde: r.cde, dim: r.dim, threshold: r.green, result: passRate(r), status: ORDER_STATUS[statusOf(r)] })[sort.key];
    return RULES.filter((r) => group === "All" || r.group === group).sort((a, b) => {
      const x = val(a), y = val(b);
      const c = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y));
      return (c || num(a.id) - num(b.id)) * sort.dir;
    });
  }, [group, sort]);
  const cols = "52px 78px 150px 104px 1fr 112px 74px 66px 92px";
  const H = ({ k, children }: { k: SortKey; children: ReactNode }) => (
    <button type="button" onClick={() => setSort((s) => (s.key === k ? { key: k, dir: (-s.dir) as 1 | -1 } : { key: k, dir: 1 }))} className="font-sans" style={{ ...head, cursor: "pointer", border: "none", textAlign: "left", background: sort.key === k ? T.peach : T.cream, color: sort.key === k ? T.deep : T.muted, height: 26 }}>
      {children}{sort.key === k ? (sort.dir === 1 ? " ▲" : " ▼") : ""}
    </button>
  );
  return (
    <Frame p={p}>
      {/* the filter and its "click a heading" hint only work on screen, so they do not print */}
      <div className="font-sans no-print" style={{ ...abs(X0, 122, CW, 28), display: "flex", alignItems: "center", gap: 10, fontSize: 13 }}>
        <label style={{ fontWeight: 700 }}>
          CDE group{" "}
          <select value={group} onChange={(e) => setGroup(e.target.value)} style={{ font: "inherit", padding: "3px 8px", borderRadius: 8, border: `1px solid ${T.line}`, background: T.white }}>
            {groups.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </label>
        <span style={{ color: T.muted }}>{rows.length} of 33 rules · click a heading to sort, a row for its detail</span>
      </div>
      <div style={{ ...abs(X0, 154, CW, 26), ...grid(cols) }}>
        <H k="id">Rule</H>
        <H k="cde">CDE</H>
        <div style={head}>Group</div>
        <H k="dim">Dimension</H>
        <div style={head}>What the rule checks</div>
        <H k="threshold">Green / red</H>
        <H k="result">Nov</H>
        <div style={head}>Failed</div>
        <H k="status">Status</H>
      </div>
      <Scroll style={abs(X0, 180, CW, 444)}>
        {rows.map((r) => {
          const st = statusOf(r);
          const isOpen = open === r.id;
          return (
            <div key={r.id} onClick={() => setOpen(isOpen ? null : r.id)} className="font-sans" style={{ cursor: "pointer", borderBottom: `1px solid ${T.line}`, background: isOpen ? "#FFF6F0" : undefined }}>
              <div style={{ ...grid(cols), minHeight: 26 }}>
                <div style={{ ...cell, fontWeight: 700, color: T.deep }}>{r.id}</div>
                <div style={cell}>{r.cde.replace(/-/g, "–")}</div>
                <div style={cell}>{r.group}</div>
                <div style={cell}>{r.dim}</div>
                <div style={{ ...cell, display: "block", lineHeight: "26px", whiteSpace: isOpen ? "normal" : "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{r.rule}</div>
                <div style={cell}>{thresholdText(r)}</div>
                <div style={{ ...cell, fontWeight: 700, color: T.ink }}>{resultText(r)}</div>
                <div style={cell}>{fmtInt(r.failed)}</div>
                <div style={cell}><StatusTag s={st} /></div>
              </div>
              {isOpen && (
                <div style={{ padding: "2px 12px 8px 52px", fontSize: 12.5, lineHeight: 1.35 }}>
                  <div><b style={{ color: T.deep }}>{r.kind === "B" ? "Business rule" : "Technical rule"}.</b> {r.rule}</div>
                  <div><b style={{ color: T.deep }}>Record-level control.</b> {r.control}</div>
                  <div><b style={{ color: T.deep }}>If it fails, the engine…</b> {r.ifFails}</div>
                  <div style={{ color: T.muted }}>{fmtInt(r.failed)} failed of {fmtInt(r.assessed)} assessed</div>
                </div>
              )}
            </div>
          );
        })}
      </Scroll>
      <div className="font-sans" style={{ ...abs(X0, 632, CW), fontSize: 12, color: T.muted }}>Illustrative results from a synthetic November 2026 run, not MariBank data. Where green and red are both 100%, any failure is red.</div>
    </Frame>
  );
}

/* ---------------------------------- O · cost of the red rules ---------------------------------- */
export function AppCosts(p: NewProps) {
  const cols = "190px 250px 300px 150px 1fr";
  return (
    <Frame p={p}>
      <div className="font-sans" style={{ ...abs(X0, 122, CW, 26), ...grid(cols) }}>
        {["Issue", "Customers affected", "Financial exposure", "In November", "Next action"].map((h) => (
          <div key={h} style={head}>{h}</div>
        ))}
      </div>
      {COSTS.map((c, i) => (
        <div key={c.issue} className="font-sans" style={{ ...abs(X0, 150 + i * 80, CW, 76), ...grid(cols), background: i % 2 ? T.white : "#FBF9F7", borderLeft: `4px solid ${c.contained ? T.green.edge : T.red.edge}`, boxSizing: "border-box" }}>
          <div style={{ ...cell, flexDirection: "column", alignItems: "flex-start", justifyContent: "center" }}>
            <b style={{ fontSize: 14 }}>{c.issue}</b>
            <span style={{ display: "flex", gap: 4, marginTop: 2 }}>{c.rules.split(", ").map((r) => <Chip key={r} tone="rule">{r}</Chip>)}</span>
          </div>
          <div style={{ ...cell, fontSize: 13 }}>{c.customers}</div>
          <div style={{ ...cell, flexDirection: "column", alignItems: "flex-start", justifyContent: "center", fontSize: 13 }}>
            <span>{c.exposure}</span>
            {c.range ? <span style={{ fontSize: 12, color: T.muted }}>{c.range}</span> : null}
          </div>
          <div style={{ ...cell, flexDirection: "column", alignItems: "flex-start", justifyContent: "center", gap: 3, fontSize: 13 }}>
            <span style={{ fontWeight: 700, color: c.contained ? T.green.text : T.red.text }}>{c.contained ? "Contained" : "Uncontained"}</span>
            <span style={{ fontSize: 12, color: T.muted }}>{c.control}</span>
          </div>
          <div style={{ ...cell, fontSize: 13 }}>{c.next}</div>
        </div>
      ))}
      <div className="font-sans" style={{ ...abs(X0, 150 + 5 * 80, CW, 40), ...grid(cols), background: T.cream, borderLeft: `4px solid ${T.green.edge}`, boxSizing: "border-box" }}>
        <div style={{ ...cell, fontWeight: 700, fontSize: 14 }}>Six amber rules</div>
        <div style={{ ...cell, fontSize: 13 }}>Up to 1,440 records each</div>
        <div style={{ ...cell, fontSize: 13 }}>Not estimated</div>
        <div style={{ ...cell, fontWeight: 700, color: T.green.text, fontSize: 13 }}>Contained</div>
        <div style={{ ...cell, fontSize: 13 }}>Owner reviews (targets 31 Dec 2026 to 31 Jan 2027)</div>
      </div>
      <div className="font-sans" style={{ ...abs(X0, 150 + 5 * 80 + 48, CW), fontSize: 12, color: T.muted, lineHeight: 1.35 }}>{COST_BASIS} Consent is a maximum exposure, not an expected loss.</div>
    </Frame>
  );
}

/* ---------------------------------- P · remediation plan ---------------------------------- */
function RemediationSlide({ p, tab }: { p: NewProps; tab: "red" | "amber" }) {
  const redCols = "28px 118px 214px 128px 1fr 118px 168px";
  const ambCols = "176px 290px 300px 1fr 150px 84px";
  return (
    <Frame p={p}>
      <div style={{ ...abs(X0, 122, CW, 30), display: "flex", gap: 8 }}>
        {(["red", "amber"] as const).map((t) => (
          <span key={t} className="font-sans" style={{ fontSize: 13, fontWeight: 700, padding: "4px 14px", borderRadius: 999, border: `1.5px solid ${tab === t ? STATUS(t).edge : T.line}`, background: tab === t ? STATUS(t).bg : T.white, color: tab === t ? STATUS(t).text : T.muted }}>
            {t === "red" ? "Six red rules, five issues" : "Six amber rules"}
          </span>
        ))}
        <span className="font-sans" style={{ marginLeft: "auto", alignSelf: "center", fontSize: 12, color: T.muted }}>A root cause stays a hypothesis until the investigation confirms it. Dates are targets.</span>
      </div>
      {/* TODO: target dates are the teammate’s proposals; some fall before the 7 Dec 2026 presentation. Confirm before presenting them as commitments. */}
      {tab === "red" ? (
        <div key="red" className="fade-in">
          <div className="font-sans" style={{ ...abs(X0, 158, CW, 26), ...grid(redCols) }}>
            {["#", "Rule", "Root-cause hypothesis", "Owner", "Actions", "Target", "Retest criterion"].map((h) => (
              <div key={h} style={head}>{h}</div>
            ))}
          </div>
          {REMEDIATION_RED.map((r, i) => (
            <div key={r.priority} className="font-sans" style={{ ...abs(X0, 186 + i * 88, CW, 84), ...grid(redCols), background: i % 2 ? T.white : "#FBF9F7", borderLeft: `4px solid ${T.red.edge}`, boxSizing: "border-box" }}>
              <div style={{ ...cell, fontWeight: 700, fontSize: 15, color: T.deep }}>{r.priority}</div>
              <div style={{ ...cell, fontWeight: 700 }}>{r.rules}</div>
              <div style={cell}>{r.cause}</div>
              <div style={cell}>{r.owner}</div>
              <div style={{ ...cell, display: "block", padding: "6px" }}><b>Tactical:</b> {r.tactical}. <b>Strategic:</b> {r.strategic}.</div>
              <div style={cell}>Target {r.target.split(" · ").map((t) => t.replace(/ \((tactical|strategic)\)/, "")).join(" · ")}</div>
              <div style={cell}>{r.retest}</div>
            </div>
          ))}
        </div>
      ) : (
        <div key="amber" className="fade-in">
          <div className="font-sans" style={{ ...abs(X0, 158, CW, 26), ...grid(ambCols) }}>
            {["Rule", "Likely cause (hypothesis)", "Why it ranks below the red rules", "Action", "Owner", "Target"].map((h) => (
              <div key={h} style={head}>{h}</div>
            ))}
          </div>
          {REMEDIATION_AMBER.map((r, i) => (
            <div key={r.rule} className="font-sans" style={{ ...abs(X0, 186 + i * 70, CW, 66), ...grid(ambCols), background: i % 2 ? T.white : "#FBF9F7", borderLeft: `4px solid ${T.amber.edge}`, boxSizing: "border-box" }}>
              <div style={{ ...cell, fontWeight: 700 }}>{r.rule}</div>
              <div style={cell}>{r.cause}</div>
              <div style={cell}>{r.why}</div>
              <div style={cell}>{r.action}</div>
              <div style={cell}>{r.owner}</div>
              <div style={cell}>{r.target}</div>
            </div>
          ))}
        </div>
      )}
    </Frame>
  );
}
const STATUS = (t: "red" | "amber") => (t === "red" ? T.red : T.amber);

export const AppRemediation = (p: NewProps) => <RemediationSlide p={p} tab="red" />;
export const AppRemediationAmber = (p: NewProps) => <RemediationSlide p={p} tab="amber" />;

/* ---------------------------------- Q · reference data and triggers ---------------------------------- */
export function AppRefData(p: NewProps) {
  const cols = "206px 326px 252px 1fr";
  return (
    <Frame p={p}>
      <div className="font-sans" style={{ ...abs(X0, 124, CW, 24), ...grid(cols) }}>
        {["Critical reference data", "Measurable check and frequency", "Pass criterion", "If it fails"].map((h, k) => (
          <div key={h} style={{ ...head, color: k === 2 ? T.green.text : k === 3 ? T.red.text : head.color }}>{h}</div>
        ))}
      </div>
      {REF_DATA.map((r, i) => (
        <div key={r.id} className="font-sans" style={{ ...abs(X0, 150 + i * 74, CW, 70), ...grid(cols), background: i % 2 ? T.white : "#FBF9F7", borderLeft: `4px solid ${T.orange}`, boxSizing: "border-box" }}>
          <div style={{ ...cell, flexDirection: "column", alignItems: "flex-start", justifyContent: "center" }}>
            <span style={{ display: "flex", gap: 6, alignItems: "center" }}>
              <span style={{ background: T.orange, color: T.white, borderRadius: 999, padding: "1px 9px", fontSize: 12, fontWeight: 700 }}>{r.id}</span>
              <b style={{ fontSize: 13 }}>{r.item}</b>
            </span>
            <span style={{ fontSize: 12, color: T.muted }}>{r.owner}</span>
          </div>
          <div style={cell}>{r.check}</div>
          <div style={{ ...cell, background: T.green.bg, color: T.green.text, fontWeight: 600, margin: "6px 6px 6px 0", borderRadius: 6, padding: "0 10px" }}>{r.pass}</div>
          <div style={{ ...cell, background: T.red.bg, color: T.red.text, margin: "6px 6px 6px 0", borderRadius: 6, padding: "0 10px" }}>{r.fails}</div>
        </div>
      ))}
      <div className="font-sans" style={{ ...abs(X0, 456), fontSize: 13, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: T.red.text }}>A Tier 2 defect gets Tier 1 handling at once if…</div>
      {TRIGGERS.map((t, i) => (
        <div key={i} style={{ ...abs(X0 + i * ((CW - 4 * 10) / 5 + 10), 480, (CW - 4 * 10) / 5, 112), padding: "10px 12px", background: T.peach, borderTop: `4px solid ${T.orange}`, borderRadius: 8, boxSizing: "border-box" }}>
          <span className="font-serif" style={{ display: "inline-flex", width: 28, height: 28, borderRadius: 999, background: T.orange, color: T.white, fontSize: 17, alignItems: "center", justifyContent: "center", lineHeight: 1 }}>{i + 1}</span>
          <div className="font-sans" style={{ fontSize: 12.5, lineHeight: 1.3, marginTop: 6 }}>{t}</div>
        </div>
      ))}
      <div className="font-sans" style={{ ...abs(X0, 604, CW, 40), background: T.ink, color: T.white, borderRadius: 8, padding: "0 16px", display: "flex", alignItems: "center", fontSize: 13, fontWeight: 600 }}>{TIER1_HANDLING}</div>
    </Frame>
  );
}

/* ---------------------------------- R · rules that bound the Shopee design ---------------------------------- */
// Plain-language glosses added for the slide (not wording from the report).
const SHOPEE_TAGS = ["Consent", "AI governance", "Fairness", "Security"];
const SHOPEE_MEANS = [
  "No prompt goes out unless the customer has said yes; calls and SMS also check the Do Not Call list.",
  "The engine counts as a registered AI system, so it needs owners, tests and human oversight.",
  "We must be able to show the model is fair and explain why a customer got a prompt.",
  "Customer data is locked down and kept apart from Shopee’s systems.",
];

export function AppShopee(p: NewProps) {
  const lw = 740;
  return (
    <Frame p={p}>
      <div className="font-sans" style={{ ...abs(X0, 126, lw, 26), ...grid("270px 1fr") }}>
        <div style={head}>Rule</div>
        <div style={head}>What it requires of this architecture</div>
      </div>
      {SHOPEE_RULES.map((r, i) => (
        <div key={r.rule} className="font-sans" style={{ ...abs(X0, 154 + i * 98, lw, 92), ...grid("230px 1fr"), background: i % 2 ? T.white : "#FBF9F7", borderLeft: `4px solid ${T.orange}`, boxSizing: "border-box" }}>
          <div style={{ ...cell, flexDirection: "column", alignItems: "flex-start", justifyContent: "center", gap: 6 }}>
            <span style={{ background: T.orange, color: T.white, borderRadius: 999, padding: "2px 10px", fontSize: 12, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase" }}>{SHOPEE_TAGS[i]}</span>
            <span style={{ fontWeight: 700, fontSize: 13, lineHeight: 1.3 }}>{r.rule}</span>
          </div>
          <div style={{ ...cell, flexDirection: "column", alignItems: "flex-start", justifyContent: "center", gap: 6 }}>
            <span style={{ fontSize: 13, lineHeight: 1.35 }}>{r.requires}</span>
            <span style={{ background: T.peach, color: T.deep, borderRadius: 6, padding: "4px 10px", fontSize: 13, lineHeight: 1.3 }}>
              <b>What it means: </b>{SHOPEE_MEANS[i]}
            </span>
          </div>
        </div>
      ))}
      <div className="font-sans" style={{ ...abs(X0, 154 + 4 * 98 + 4, lw), fontSize: 13, lineHeight: 1.35 }}>The AI guidelines build on FEAT and treat AI as amplifying existing conduct, operational and reputational risks. That is why both gates sit inside the architecture rather than in a policy document.</div>
      <Card dashed tone="cream" style={{ ...abs(X0 + lw + 24, 126, CW - lw - 24, 460), padding: "16px 20px" }}>
        <Label>Shopee data: a conditional proposal</Label>
        <div className="font-sans" style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.3, marginTop: 8, color: T.deep }}>{SHOPEE_LINE}</div>
        <div className="font-sans" style={{ fontSize: 13, lineHeight: 1.4, marginTop: 10 }}>{SHOPEE_WHY}</div>
        <Label style={{ marginTop: 16 }}>Conditions before any flow</Label>
        <div style={{ display: "flex", flexDirection: "column", gap: 6, marginTop: 8 }}>
          {SHOPEE_STRIP.items.map((it, i) => (
            <div key={it} className="font-sans" style={{ display: "flex", gap: 8, fontSize: 13, alignItems: "baseline" }}>
              <span className="font-serif" style={{ fontSize: 18, color: T.orange, width: 16 }}>{i + 1}</span>
              {it}
            </div>
          ))}
        </div>
        <div className="font-sans" style={{ marginTop: 16, background: T.green.bg, border: `1px solid ${T.green.edge}`, borderRadius: 8, padding: "10px 14px", fontSize: 13, lineHeight: 1.4, color: T.green.text }}>
          <b>In plain words:</b> all six must be in place before any Shopee data flows. Until then the engine runs on MariBank data alone.
        </div>
      </Card>
    </Frame>
  );
}

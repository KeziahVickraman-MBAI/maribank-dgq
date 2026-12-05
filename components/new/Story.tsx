"use client";

import { Fragment } from "react";
import { RULE, resultText, statusOf } from "@/data/dq";
import { DATA_TYPE, REGISTER } from "@/data/foundation";
import { fmtInt } from "@/data/config";
import { useDeckNav } from "@/components/deck/Journey";
import { DEFENCE, DICTIONARY_C07, EXTERNAL, GLOSSARY_C07, HAVE_MISSING, HAVE_NEEDS_WORK, HAVE_READY, HUMAN_IN_LOOP, LIFECYCLE_C07, OWNERS, PREVENT_DETECT_CORRECT, PROFILING, REMEDIATE, TYPE_COLUMNS } from "@/data/story";
import { Card, Chip, Frame, InsightBar, Label, STATUS_STYLE, T, X0, CW, abs, type NewProps } from "./ui";

const TOP = 168; // content starts here: a two-line title ends near y = 150
const sans = "font-sans";

/** Small muted "Proposed" / "Our assumption" tag. */
function Tag({ children, style }: { children: string; style?: React.CSSProperties }) {
  return (
    <span className={sans} style={{ fontSize: 12, fontStyle: "italic", color: T.muted, ...style }}>
      {children}
    </span>
  );
}
const foot = (text: string, width = 700) => (
  <div className={sans} style={{ ...abs(X0, 651, width), fontSize: 12, fontStyle: "italic", color: T.muted, lineHeight: 1.3 }}>
    {text}
  </div>
);
/** A rule chip that opens the all-rules appendix slide (Back returns here). */
function RuleChip({ id }: { id: string }) {
  const { goId } = useDeckNav();
  return (
    <button type="button" onClick={() => goId("new-app-rules", true)} title={`Open ${id} in the rules appendix`} style={{ all: "unset", cursor: "pointer" }}>
      <Chip tone="rule">{id}</Chip>
    </button>
  );
}


export function HaveGap(p: NewProps) {
  const w = (CW - 2 * 16) / 3;
  const h = 436;
  const col = (i: number) => X0 + i * (w + 16);
  const head = (text: string, bg: string, fg: string) => (
    <div className={sans} style={{ display: "inline-block", fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", padding: "4px 10px", borderRadius: 999, background: bg, color: fg }}>
      {text}
    </div>
  );
  return (
    <Frame p={p}>
      <Card tone="white" style={{ ...abs(col(0), TOP, w, h), padding: "16px 18px", borderTop: `4px solid ${T.green.edge}` }}>
        {head("In the bank, ready", T.green.bg, T.green.text)}
        <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 12 }}>
          {HAVE_READY.map((r) => (
            <div key={r.name}>
              <div className={sans} style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.2 }}>{r.name}</div>
              <div className={sans} style={{ fontSize: 14.5, color: T.muted, lineHeight: 1.3 }}>{r.note}</div>
            </div>
          ))}
        </div>
      </Card>
      <Card tone="white" style={{ ...abs(col(1), TOP, w, h), padding: "16px 18px", borderTop: `4px solid ${T.amber.edge}` }}>
        {head("In the bank, needs work", T.amber.bg, T.amber.text)}
        <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 12 }}>
          {HAVE_NEEDS_WORK.map((r) => {
            const rule = RULE(r.rule);
            const st = STATUS_STYLE[statusOf(rule)];
            return (
              <div key={r.rule}>
                <div className={sans} style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.2 }}>{r.text}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 4 }}>
                  <RuleChip id={r.rule} />
                  <span className={sans} style={{ fontSize: 13, fontWeight: 700, color: st.text }}>{resultText(rule)} · {statusOf(rule)}</span>
                </div>
              </div>
            );
          })}
        </div>
      </Card>
      <Card tone="cream" dashed style={{ ...abs(col(2), TOP, w, h), padding: "16px 18px" }}>
        {head("Not in the bank", T.peach, T.deep)}
        <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 16 }}>
          {HAVE_MISSING.map((r) => (
            <div key={r.name}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 8, alignItems: "flex-start" }}>
                <div className={sans} style={{ fontSize: 16, fontWeight: 700, lineHeight: 1.2 }}>{r.name}</div>
                <span className={sans} style={{ fontSize: 12, fontWeight: 700, color: T.deep, whiteSpace: "nowrap", border: `1.5px solid ${T.orange}`, borderRadius: 999, padding: "0 8px", lineHeight: "18px", background: T.white }}>{r.tag}</span>
              </div>
              <div className={sans} style={{ fontSize: 13.5, color: T.muted, lineHeight: 1.35, marginTop: 3 }}>{r.note}</div>
            </div>
          ))}
        </div>
      </Card>
      <div style={abs(X0, 616)}>
        <Tag>Our assumptions about MariBank’s systems. Results are from our synthetic November 2026 sample.</Tag>
      </div>
    </Frame>
  );
}


export function GlossaryDict(p: NewProps) {
  const lw = 354;
  const gap = 14;
  const rx = X0 + 2 * lw + gap + 26;
  const rw = X0 + CW - rx;
  const h = 424;
  return (
    <Frame p={p}>
      <div className={sans} style={{ ...abs(X0, TOP - 2, 2 * lw + gap), fontSize: 12, color: T.muted }}>One CDE as the example: <b style={{ color: T.ink }}>C07 Marketing consent permission value</b></div>
      <Card tone="peach" style={{ ...abs(X0, TOP + 22, lw, h - 22), padding: "14px 16px" }}>
        <Label>Business glossary</Label>
        <div className={sans} style={{ fontSize: 12, color: T.muted, marginTop: 2 }}>What it means, for everyone</div>
        <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 13 }}>
          {GLOSSARY_C07.map(([k, v]) => (
            <div key={k}>
              <div className={sans} style={{ fontSize: 12, fontWeight: 700, color: T.deep, textTransform: "uppercase", letterSpacing: "0.06em" }}>{k}</div>
              <div className={sans} style={{ fontSize: 16.5, lineHeight: 1.3, marginTop: 2 }}>{v}</div>
            </div>
          ))}
        </div>
      </Card>
      <Card tone="white" style={{ ...abs(X0 + lw + gap, TOP + 22, lw, h - 22), padding: "14px 16px" }}>
        <Label>Data dictionary</Label>
        <div className={sans} style={{ fontSize: 12, color: T.muted, marginTop: 2 }}>How the field is stored, for the systems</div>
        <div style={{ marginTop: 12 }}>
          {DICTIONARY_C07.map(([k, v, proposed]) => (
            <div key={k} style={{ display: "flex", gap: 10, padding: "9px 0", borderTop: `1px solid ${T.line}` }}>
              <div className={sans} style={{ width: 104, flexShrink: 0, fontSize: 12, fontWeight: 700, color: T.deep, textTransform: "uppercase", letterSpacing: "0.04em", paddingTop: 2 }}>{k}</div>
              <div className={sans} style={{ fontSize: 15, lineHeight: 1.3 }}>
                {v}
                {proposed && <Tag style={{ marginLeft: 6 }}>Proposed</Tag>}
              </div>
            </div>
          ))}
        </div>
      </Card>
      <Card tone="cream" style={{ ...abs(rx, TOP, rw, h), padding: "14px 18px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <Label>Lifecycle of the same CDE</Label>
          <Tag>Proposed</Tag>
        </div>
        <div style={{ marginTop: 10 }}>
          {LIFECYCLE_C07.map((s, i) => (
            <div key={s.stage} style={{ display: "flex", gap: 12 }}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                <span className={sans} style={{ width: 24, height: 24, borderRadius: "50%", background: T.orange, color: T.white, fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{i + 1}</span>
                {i < LIFECYCLE_C07.length - 1 && <span style={{ width: 2, flex: 1, background: T.sand, minHeight: 20 }} />}
              </div>
              <div style={{ paddingBottom: 10 }}>
                <div className={sans} style={{ fontSize: 15, fontWeight: 700, lineHeight: "24px" }}>{s.stage}</div>
                <div className={sans} style={{ fontSize: 13.5, lineHeight: 1.3, color: T.ink }}>{s.text}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
      <InsightBar label="" style={abs(X0, TOP + h + 14, CW, 40)}>Glossary and dictionary signed off by each owner; reviewed yearly.</InsightBar>
    </Frame>
  );
}


/** The eight policy areas of the report's Table 11: name, who is responsible, and one line of what it requires. */
const POLICY_AREAS: { name: string; owner: string; text: string; key?: boolean }[] = [
  { name: "Data Management", owner: "Head of Data; DMO", text: "One owner and one golden source for each CDE, with a glossary, dictionary and lineage." },
  { name: "Data Quality", owner: "DMO; data owners", text: "Rules, thresholds and escalation, with fixes closed only on evidence that the control works." },
  { name: "Data Sharing", owner: "DPO; Legal", text: "Approved purposes and agreements; Shopee data only within the agreed scope." },
  { name: "Personal Data Protection", owner: "DPO; Head of Marketing", text: "Authoritative consent, a shared suppression list and a send-time check.", key: true },
  { name: "Marketing Communications", owner: "Head of Marketing", text: "Approved offers, frequency caps, customer preferences and reason codes." },
  { name: "Credit Eligibility and Underwriting", owner: "Designated Credit Risk authority", text: "Income verified only where a credit offer needs it; marketing eligibility is not credit approval." },
  { name: "Model Risk and AI Governance", owner: "CRO; NBA product owner", text: "AI inventory, approved rule versions, fairness testing and human oversight." },
  { name: "Access and Retention", owner: "CTO; data owners", text: "Authorised access, security, retention and controlled disposal of data." },
];

export function Policies(p: NewProps) {
  const gap = 14;
  const w = (CW - 3 * gap) / 4;
  const h = 220;
  return (
    <Frame p={p}>
      {POLICY_AREAS.map((pol, i) => (
        <Card key={pol.name} tone={pol.key ? "peach" : "white"} style={{ ...abs(X0 + (i % 4) * (w + gap), TOP + Math.floor(i / 4) * (h + gap), w, h), padding: "16px 18px", borderTop: `4px solid ${pol.key ? T.orange : T.sand}`, display: "flex", flexDirection: "column" }}>
          <div className="font-serif" style={{ fontSize: 20, lineHeight: 1.12, minHeight: 46 }}>{pol.name}</div>
          <div style={{ marginTop: 8, paddingTop: 8, borderTop: `1px solid ${pol.key ? "#FFD2B8" : T.line}` }}>
            <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.deep }}>Owner</div>
            <div className={sans} style={{ fontSize: 14.5, fontWeight: 700, lineHeight: 1.25, marginTop: 2 }}>{pol.owner}</div>
          </div>
          <div className={sans} style={{ fontSize: 14, lineHeight: 1.35, marginTop: 10 }}>{pol.text}</div>
          {pol.key && <div className={sans} style={{ fontSize: 13, fontWeight: 700, color: T.deep, marginTop: "auto" }}>The policy behind the opt-out controls</div>}
        </Card>
      ))}
      <div className={sans} style={{ ...abs(X0, TOP + 2 * h + gap + 10, CW), textAlign: "right", fontSize: 12, fontStyle: "italic", color: T.muted }}>
        Proposed. MariBank’s policy inventory is unverified; many requirements may need only an amendment or a supplementary standard.
      </div>
    </Frame>
  );
}

/** Data culture: the report's Figure 13, four groups of building blocks, each with an owner and two actions. */
const CULTURE_GROUPS: { name: string; owner: string; blocks: string; actions: string[] }[] = [
  { name: "Tone at the top", owner: "CEO; Head of Data", blocks: "KPIs and rewards, corporate values, senior communications", actions: ["Leaders champion trusted data, and heads answer for their CDEs", "Data quality is tied to commercial and customer outcomes"] },
  { name: "Embedding into operations", owner: "Business heads; stewards", blocks: "Decision-making, data-enabled processes, capability building", actions: ["Data readiness checks in product and campaign planning", "Stewards in each function, role-specific data literacy, quality designed in"] },
  { name: "Enabling employees", owner: "Data Management Office; CTO", blocks: "Frameworks, policies, procedures, better tools", actions: ["Common definitions, formal issue management and escalation", "Shared catalogue, governed self-service, automated monitoring"] },
  { name: "Long-term sustainability", owner: "Head of Data, with HR", blocks: "Success stories, worker empowerment", actions: ["Share remediation successes and encourage defect reporting", "Stewards empowered to improve; sustained results recognised"] },
];

export function Culture(p: NewProps) {
  const gap = 14;
  const w = (CW - 3 * gap) / 4;
  const h = 330;
  return (
    <Frame p={p}>
      {CULTURE_GROUPS.map((g, i) => {
        const last = i === 3;
        return (
          <div key={g.name}>
            <div style={{ ...abs(X0 + i * (w + gap), TOP, w, h), background: last ? T.orange : i === 0 ? T.ink : T.cream, color: last || i === 0 ? T.white : T.ink, borderRadius: 12, padding: "18px 18px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
              <div className="font-serif" style={{ fontSize: 24, lineHeight: 1.1, minHeight: 54 }}>{g.name}</div>
              <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: last ? T.ink : T.orange, marginTop: 6 }}>Owner</div>
              <div className={sans} style={{ fontSize: 15, fontWeight: 700, marginTop: 2 }}>{g.owner}</div>
              <div className={sans} style={{ fontSize: 13, lineHeight: 1.3, marginTop: 8, opacity: 0.85 }}>Covers: {g.blocks}</div>
              <div style={{ marginTop: "auto", paddingTop: 12, borderTop: "1px solid rgba(127,127,127,0.35)", display: "flex", flexDirection: "column", gap: 8 }}>
                {g.actions.map((a) => (
                  <div key={a} className={sans} style={{ fontSize: 14, lineHeight: 1.3, display: "flex", gap: 8 }}>
                    <span style={{ color: last ? T.ink : T.orange, fontWeight: 700 }}>›</span>
                    <span>{a}</span>
                  </div>
                ))}
              </div>
            </div>
            {i < 3 && <span className="font-serif" style={{ position: "absolute", left: X0 + i * (w + gap) + w - 2, top: TOP + h / 2 - 14, fontSize: 24, lineHeight: 1, color: T.orange, zIndex: 2 }}>›</span>}
          </div>
        );
      })}
      <div style={{ ...abs(X0, TOP + h + 16, (CW - gap) / 2, 96), border: `1.5px solid ${T.orange}`, borderRadius: 12, padding: "14px 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div className="font-serif" style={{ fontSize: 19, lineHeight: 1.1, color: T.deep }}>Reward ownership, not just pass rates</div>
        <div className={sans} style={{ fontSize: 14, lineHeight: 1.35, marginTop: 5 }}>Pass rates alone could discourage reporting defects. Incentives recognise ownership, open reporting, timely fixes and controls that keep working.</div>
      </div>
      <div style={{ ...abs(X0 + (CW - gap) / 2 + gap, TOP + h + 16, (CW - gap) / 2, 96), border: `1.5px solid ${T.orange}`, borderRadius: 12, padding: "14px 20px", boxSizing: "border-box", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div className="font-serif" style={{ fontSize: 19, lineHeight: 1.1, color: T.deep }}>Every issue has a home</div>
        <div className={sans} style={{ fontSize: 14, lineHeight: 1.35, marginTop: 5 }}>Each issue goes into a register, then to its owner, and is ranked by consequence. Material issues are reviewed every month.</div>
      </div>
    </Frame>
  );
}

export function Stakeholders(p: NewProps) {
  const lw = 740;
  const rx = X0 + lw + 22;
  const rw = X0 + CW - rx;
  const ow = (CW - 6 * 8) / 7;
  const dw = (lw - 2 * 10) / 3;
  const ew = (lw - 10) / 2;
  return (
    <Frame p={p}>
      <Label style={abs(X0, TOP - 4)}>Data owners, from the CDE register (24 CDEs)</Label>
      {OWNERS.map((o, i) => (
        <Card key={o.role} tone="peach" style={{ ...abs(X0 + i * (ow + 8), TOP + 18, ow, 104), padding: "8px 10px" }}>
          <div className={sans} style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.2 }}>{o.role}</div>
          <div className={sans} style={{ fontSize: 12, color: T.deep, fontWeight: 600, marginTop: 5, lineHeight: 1.3 }}>{o.ids.length} {o.ids.length === 1 ? "CDE" : "CDEs"} · {o.ids.length > 4 ? `${o.ids[0]}–${o.ids[3]}, ${o.ids.slice(4).join(", ")}` : o.ids.join(", ")}</div>
        </Card>
      ))}
      <Label style={abs(X0, 306)}>Three lines of defence</Label>
      {DEFENCE.map((d, i) => (
        <Card key={d.n} tone="white" style={{ ...abs(X0 + i * (dw + 10), 328, dw, 112), padding: "8px 12px" }}>
          <div className="font-serif" style={{ fontSize: 22, color: T.orange, lineHeight: 1.1 }}>{d.n}</div>
          <div className={sans} style={{ fontSize: 12.5, lineHeight: 1.3, marginTop: 3 }}>{d.text}</div>
        </Card>
      ))}
      <Label style={abs(X0, 456)}>External stakeholders</Label>
      {EXTERNAL.map((e, i) => (
        <Card key={e.who} tone="cream" dashed={e.who === "Shopee"} style={{ ...abs(X0 + i * (ew + 10), 478, ew, 150), padding: "10px 14px" }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
            <span className={sans} style={{ fontSize: 16, fontWeight: 700 }}>{e.who}</span>
            <span className={sans} style={{ fontSize: 12, fontWeight: 700, color: T.deep }}>{e.role}</span>
          </div>
          <div className={sans} style={{ fontSize: 13, lineHeight: 1.35, marginTop: 6 }}>{e.text}</div>
        </Card>
      ))}
      <Card tone="peach" style={{ ...abs(rx, 306, rw, 134), padding: "10px 16px" }}>
        <Label>Human in the loop</Label>
        {HUMAN_IN_LOOP.map((t, i) => (
          <div key={t} style={{ display: "flex", gap: 10, marginTop: 8 }}>
            <span className="font-serif" style={{ fontSize: 20, color: T.orange, lineHeight: 1.1 }}>{i + 1}</span>
            <span className={sans} style={{ fontSize: 13, lineHeight: 1.3 }}>{t}</span>
          </div>
        ))}
      </Card>
      <Card tone="peach" style={{ ...abs(rx, 456, rw, 172), padding: "10px 16px" }}>
        <Label>Operating model</Label>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 14 }}>
          <div className={sans} style={{ flex: 1, textAlign: "center", fontSize: 14, fontWeight: 700, background: T.ink, color: T.white, borderRadius: 10, padding: "13px 6px" }}>Now: centralised</div>
          <span className="font-serif" style={{ fontSize: 22, color: T.orange }}>→</span>
          <div className={sans} style={{ flex: 1, textAlign: "center", fontSize: 14, fontWeight: 700, color: T.deep, background: T.white, border: `1.5px solid ${T.orange}`, borderRadius: 10, padding: "13px 6px" }}>Later: federated</div>
        </div>
        <div className={sans} style={{ fontSize: 12.5, color: T.muted, lineHeight: 1.35, marginTop: 12 }}>Model owner accountable under MAS FEAT and the MAS AI risk guidelines.</div>
      </Card>
    </Frame>
  );
}


export function Classify(p: NewProps) {
  const w = (CW - 5 * 10) / 6;
  const colH = 358;
  const names = Object.fromEntries(REGISTER.map((r) => [r.id, r.name]));
  return (
    <Frame p={p}>
      {TYPE_COLUMNS.map((c, i) => {
        const ids = Object.keys(DATA_TYPE).filter((k) => DATA_TYPE[k] === c.type);
        return (
          <Card key={c.type} tone="white" style={{ ...abs(X0 + i * (w + 10), TOP, w, colH), padding: "10px 11px", borderTop: `4px solid ${T.orange}`, overflow: "hidden" }}>
            <div className={sans} style={{ fontSize: 13.5, fontWeight: 700, lineHeight: 1.15, minHeight: 32 }}>{c.label}</div>
            <div className="font-serif" style={{ fontSize: 26, color: T.deep, lineHeight: 1.1, marginTop: 2 }}>{ids.length} <span className={sans} style={{ fontSize: 12, color: T.muted }}>CDEs</span></div>
            <div style={{ marginTop: 6, display: "flex", flexDirection: "column", gap: 2, minHeight: 118 }}>
              {ids.map((id) => (
                <div key={id} className={sans} style={{ fontSize: 12, lineHeight: 1.2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  <b style={{ color: T.deep }}>{id}</b> {names[id]}
                </div>
              ))}
            </div>
            <div style={{ borderTop: `1px solid ${T.line}`, marginTop: 6, paddingTop: 7 }}>
              <div className={sans} style={{ fontSize: 12, fontWeight: 700, color: T.deep, textTransform: "uppercase", letterSpacing: "0.06em" }}>Rules it drives</div>
              <div className={sans} style={{ fontSize: 12.5, lineHeight: 1.3, marginTop: 2 }}>{c.rules}</div>
            </div>
            <div style={{ marginTop: 7 }}>
              <Chip tone="rule" title={RULE(c.eg).dim}>{c.eg}</Chip>
              <span className={sans} style={{ fontSize: 12, lineHeight: 1.3, color: T.muted }}> {c.egText}</span>
            </div>
          </Card>
        );
      })}
      <Label style={abs(X0, TOP + colH + 8)}>Profiling found, and the rules it shaped</Label>
      {PROFILING.map((f, i) => {
        const fw = (CW - 3 * 10) / 4;
        return (
          <Card key={f.head} tone="cream" style={{ ...abs(X0 + i * (fw + 10), TOP + colH + 28, fw, 86), padding: "6px 12px" }}>
            <div className={sans} style={{ fontSize: 13, fontWeight: 700 }}>{f.head}</div>
            <div className={sans} style={{ fontSize: 12, lineHeight: 1.25, color: T.ink, marginTop: 1 }}>{f.text}</div>
            <div className={sans} style={{ fontSize: 12, lineHeight: 1.25, color: T.deep, fontWeight: 600, marginTop: 2 }}>
              {f.refs.map(([r, unit], k) => (
                <Fragment key={r}>
                  {k > 0 && " · "}
                  {r}: {fmtInt(RULE(r).failed)} {unit}
                </Fragment>
              ))}
            </div>
          </Card>
        );
      })}
      {foot("Types are from the CDE register. Counts are from our synthetic November 2026 sample, not MariBank data.")}
    </Frame>
  );
}


export function Remediate(p: NewProps) {
  const lw = 806;
  const rx = X0 + lw + 20;
  const rw = X0 + CW - rx;
  const cols = [150, 252, 196, 176];
  const rowH = 88;
  const head = ["Issue and owner", "Tactical fix", "Strategic fix", "Retest when"];
  return (
    <Frame p={p}>
      <Card tone="white" style={{ ...abs(X0, TOP, lw, 26 + 5 * rowH), padding: 0, overflow: "hidden" }}>
        <div style={{ display: "flex", background: T.cream, height: 24, alignItems: "center", padding: "0 10px" }}>
          {head.map((h, i) => (
            <div key={h} className={sans} style={{ width: i === 0 ? cols[0] + 10 : cols[i], flexShrink: 0, fontSize: 12, fontWeight: 700, color: T.deep, textTransform: "uppercase", letterSpacing: "0.05em", paddingRight: 8 }}>{h}</div>
          ))}
        </div>
        {REMEDIATE.map((r) => (
          <div key={r.issue} style={{ display: "flex", height: rowH, padding: "6px 10px", borderTop: `1px solid ${T.line}`, boxSizing: "border-box" }}>
            <div style={{ width: cols[0] + 10, flexShrink: 0, paddingRight: 8 }}>
              <div className={sans} style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.15 }}>{r.issue}</div>
              <div style={{ marginTop: 2, display: "flex", gap: 3, flexWrap: "wrap" }}>{r.rules.map((x) => <Chip key={x} tone="rule" style={{ fontSize: 12 }}>{x}</Chip>)}</div>
              <div className={sans} style={{ fontSize: 12, color: T.muted, lineHeight: 1.15, marginTop: 2 }}>{r.owner}</div>
            </div>
            {[[r.tactical, r.tDate], [r.strategic, r.sDate], [r.retest, ""]].map(([t, d], i) => (
              <div key={i} className={sans} style={{ width: cols[i + 1], flexShrink: 0, fontSize: 12, lineHeight: 1.25, paddingRight: 8 }}>
                {t}
                {d && <div style={{ fontWeight: 700, color: T.deep, marginTop: 2 }}>{d}</div>}
              </div>
            ))}
          </div>
        ))}
      </Card>
      <div style={{ ...abs(rx, TOP, rw), display: "flex", flexDirection: "column", gap: 0 }}>
        {PREVENT_DETECT_CORRECT.map((s, i) => (
          <Fragment key={s.name}>
            <Card tone={i === 0 ? "peach" : "cream"} style={{ padding: "10px 14px", height: 122, borderLeft: `4px solid ${T.orange}` }}>
              <div className="font-serif" style={{ fontSize: 22, color: T.deep, lineHeight: 1.1 }}>{s.name}</div>
              <div className={sans} style={{ fontSize: 12.5, lineHeight: 1.3, marginTop: 4 }}>{s.text}</div>
              <div className={sans} style={{ fontSize: 12, fontWeight: 700, color: T.deep, marginTop: 4 }}>Owner: {s.owner}</div>
            </Card>
            {i < 2 && <div className="font-serif" style={{ textAlign: "center", color: T.orange, fontSize: 22, lineHeight: "22px" }}>↓</div>}
          </Fragment>
        ))}
      </div>
      {foot("Proposed, not achieved. Owners follow Section 05; dates: Appendix J.", 380)}
    </Frame>
  );
}

/** Section 09 · slide 21: where the deck answers each part of project question 2. Slide numbers come from the deck order. */
const ANSWERS: { part: string; where: { id: string; label: string }[]; also?: string }[] = [
  { part: "Why good-quality data matters for innovation", where: [{ id: "new-04", label: "The innovation" }, { id: "new-dqmethod", label: "How we test" }, { id: "new-results", label: "What the test showed" }] },
  { part: "Examples of the data that supports the innovation, and its financial value", where: [{ id: "new-04", label: "The innovation" }, { id: "p6", label: "Data strategy" }, { id: "p7", label: "Financial value" }, { id: "new-inventory", label: "Data inventory" }, { id: "new-cde", label: "The 24 CDEs" }] },
  { part: "Roles and responsibilities to ensure data quality", where: [{ id: "new-culture", label: "Culture" }, { id: "new-gov-lead", label: "Governance" }, { id: "new-gov-owners", label: "Data owners" }, { id: "new-gov-roles", label: "Roles and defence lines" }] },
  { part: "Pitfalls of poor-quality data, and their causes", where: [{ id: "new-gaps", label: "Gaps" }, { id: "new-controls", label: "Controls" }, { id: "new-results", label: "What the test showed" }], also: "Failure scenarios in the appendix" },
  { part: "How they should be remediated", where: [{ id: "new-remediate", label: "Fix, then prevent" }], also: "Remediation tables in the appendix" },
];
export function Answer(p: NewProps) {
  const { goId, numOf } = useDeckNav();
  const rowH = 80;
  const lw = 420;
  return (
    <Frame p={p}>
      <div className={sans} style={{ ...abs(X0, 124, CW, 26), display: "flex", alignItems: "center", boxSizing: "border-box", padding: "0 12px", background: T.peach, borderRadius: 6, fontSize: 13, color: T.ink }}>
        <b style={{ color: T.deep, marginRight: 8 }}>For the group to check:</b> does this mapping cover each part of the question? Please confirm or correct the slides before we finalise.
      </div>
      <div className={sans} style={{ ...abs(X0, TOP - 6, lw), fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.deep }}>Project question 2, in parts</div>
      <div className={sans} style={{ ...abs(X0 + lw + 20, TOP - 6, 600), fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: T.deep }}>Where this deck answers it</div>
      {ANSWERS.map((a, i) => (
        <div key={a.part} style={{ ...abs(X0, TOP + 16 + i * (rowH + 8), CW, rowH), display: "flex", alignItems: "center", gap: 20, background: i % 2 ? T.white : T.cream, border: `1px solid ${T.line}`, borderRadius: 10, padding: "0 18px", boxSizing: "border-box" }}>
          <div className={sans} style={{ width: lw - 18, flexShrink: 0, fontSize: 17, fontWeight: 700, lineHeight: 1.25 }}>{a.part}</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, alignItems: "center" }}>
            {a.where.map((w) => (
              <button key={w.id + w.label} type="button" onClick={() => goId(w.id)} className={sans} style={{ all: "unset", cursor: "pointer", boxSizing: "border-box", fontSize: 14, lineHeight: "26px", padding: "0 12px", borderRadius: 999, background: T.peach, color: T.ink, border: "1px solid #FFD2B8", whiteSpace: "nowrap" }}>
                <b style={{ color: T.deep }}>Slide {numOf(w.id)}</b> · {w.label}
              </button>
            ))}
            {a.also && <span className={sans} style={{ fontSize: 13, fontStyle: "italic", color: T.muted }}>and {a.also.charAt(0).toLowerCase() + a.also.slice(1)}</span>}
          </div>
        </div>
      ))}
    </Frame>
  );
}

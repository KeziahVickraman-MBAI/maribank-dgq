"use client";

import { useState } from "react";
import { ArrowDown } from "lucide-react";
import { CRITERIA, DOMAINS, DOMAINS_NOTE, FUNNEL, GROUPS, SELECTION_RULE, SHOPEE_LINE, TIER_LEGEND, type CdeGroup } from "@/data/foundation";
import { Badge, Card, Chip, Frame, Label, Pill, T, X0, CW, abs, type NewProps } from "./ui";

/** new-08b: the six data domains. */
export function DataSources(p: NewProps) {
  const top = 136;
  const colW = (CW - 2 * 16) / 3;
  const rowH = 236;
  return (
    <Frame p={p}>
      {DOMAINS.map((d, i) => {
        const x = X0 + (i % 3) * (colW + 16);
        const y = top + Math.floor(i / 3) * (rowH + 14);
        return (
          <Card key={d.name} dashed={d.conditional} tone={d.conditional ? "cream" : "white"} style={{ ...abs(x, y, colW, rowH), padding: "14px 16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>
              <div className="font-sans" style={{ fontSize: 17, fontWeight: 700, lineHeight: 1.2 }}>{d.name}</div>
              <Pill style={{ marginTop: 1 }}>{d.refresh}</Pill>
            </div>
            <div className="font-sans" style={{ fontSize: 14, color: T.muted, lineHeight: 1.35, marginTop: 10 }}>{d.fields}</div>
            <div className="font-sans" style={{ fontSize: 14, lineHeight: 1.35, marginTop: 10 }}>
              <b style={{ color: T.deep }}>Source </b>
              {d.source}
            </div>
            <div className="font-sans" style={{ fontSize: 14, lineHeight: 1.35, marginTop: 8 }}>
              <b style={{ color: T.deep }}>Used for </b>
              {d.usedFor}
            </div>
            {d.conditional && (
              <div className="font-sans" style={{ position: "absolute", left: 16, right: 16, bottom: 12, fontSize: 14, fontWeight: 700, lineHeight: 1.3, color: T.deep }}>
                {SHOPEE_LINE}
              </div>
            )}
          </Card>
        );
      })}
      <div className="font-sans" style={{ ...abs(X0, top + 2 * rowH + 14 + 12, CW), fontSize: 13, color: T.muted, lineHeight: 1.3 }}>
        {DOMAINS_NOTE}
      </div>
    </Frame>
  );
}

/** new-08: how the 24 CDEs were chosen (left) and the ten groups (right). */
export function WhichData(p: NewProps) {
  const [open, setOpen] = useState<CdeGroup | null>(null);
  const leftW = 450;
  const gx = X0 + leftW + 30;
  const gw = X0 + CW - gx;
  const cardW = (gw - 10) / 2;
  const cardH = 84;
  const gridTop = 162;
  return (
    <Frame p={p}>
      {/* funnel */}
      {FUNNEL.map((f, i) => {
        const y = 162 + i * 52;
        const last = i === FUNNEL.length - 1;
        return (
          <div key={f.big}>
            <Card tone={last ? "peach" : "white"} style={{ ...abs(X0, y, leftW, 46), display: "flex", alignItems: "center", gap: 12, padding: "0 12px", background: last ? T.orange : undefined, borderColor: last ? T.orange : undefined, color: last ? T.white : T.ink }}>
              <span className="font-serif" style={{ fontSize: 28, lineHeight: 1, width: 58, flexShrink: 0, color: last ? T.white : T.deep }}>{f.big}</span>
              <span className="font-sans" style={{ fontSize: 12.5, lineHeight: 1.25 }}>{f.text}</span>
            </Card>
            {!last && <ArrowDown size={14} color={T.muted} style={{ position: "absolute", left: X0 + 22, top: y + 46, zIndex: 1 }} />}
          </div>
        );
      })}
      {/* selection rule */}
      <Card tone="peach" style={{ ...abs(X0, 374, leftW, 68), padding: "8px 14px" }}>
        <Label>Selection rule</Label>
        <div className="font-sans" style={{ fontSize: 14, lineHeight: 1.3, marginTop: 4 }}>{SELECTION_RULE}</div>
      </Card>
      {/* the eight criteria */}
      <Label style={abs(X0, 452)}>The 8 criteria</Label>
      {CRITERIA.map((c, i) => (
        <div key={c.n} className="font-sans" style={{ ...abs(X0 + (i % 2) * (leftW / 2 + 3), 472 + Math.floor(i / 2) * 35, leftW / 2 - 3, 31), display: "flex", alignItems: "center", gap: 7, fontSize: 12.5, lineHeight: 1.15, background: T.cream, borderRadius: 8, padding: "0 8px" }}>
          <Badge n={c.n} fill />
          <span>{c.name}</span>
        </div>
      ))}

      {/* the ten groups */}
      {GROUPS.map((g, i) => {
        const x = gx + (i % 2) * (cardW + 10);
        const y = gridTop + Math.floor(i / 2) * (cardH + 3);
        const t1 = g.tier === 1;
        return (
          <Card
            key={g.key}
            tone={t1 ? "peach" : "cream"}
            onClick={() => setOpen(g)}
            className="cursor-pointer"
            style={{ ...abs(x, y, cardW, cardH), padding: "7px 10px 7px 12px", borderLeft: `4px solid ${t1 ? T.orange : T.sand}`, overflow: "hidden" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 6 }}>
              <span className="font-sans" style={{ fontSize: 14, fontWeight: 700 }}>{g.name}</span>
              <span className="font-sans" style={{ fontSize: 12, fontWeight: 700, color: T.deep, whiteSpace: "nowrap" }}>{g.ids.replace(/-/g, "–")}</span>
            </div>
            <div className="font-sans" style={{ fontSize: 12, color: T.muted, lineHeight: 1.25, marginTop: 1 }}>{g.source} · {g.owner}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 3, marginTop: 4 }}>
              {g.criteria.map((n) => (
                <Badge key={n} n={n} size={17} />
              ))}
              <span className="font-sans" style={{ fontSize: 12, fontWeight: 600, marginLeft: 5, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{g.why}</span>
            </div>
          </Card>
        );
      })}
      {/* tier legend */}
      <div className="font-sans" style={{ ...abs(gx, gridTop + 5 * (cardH + 3) + 2, gw), fontSize: 12, lineHeight: 1.3 }}>
        <div style={{ display: "flex", gap: 8 }}>
          <span style={{ flexShrink: 0, width: 12, height: 12, borderRadius: 3, background: T.peach, borderLeft: `4px solid ${T.orange}`, marginTop: 2 }} />
          <span><b>Tier 1 · 15 CDEs.</b> {TIER_LEGEND[1]}</span>
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 3 }}>
          <span style={{ flexShrink: 0, width: 12, height: 12, borderRadius: 3, background: T.cream, borderLeft: `4px solid ${T.sand}`, marginTop: 2 }} />
          <span><b>Tier 2 · 9 CDEs.</b> {TIER_LEGEND[2]}</span>
        </div>
      </div>

      {/* click to expand: the group’s atomic CDEs */}
      {open && (
        <div onClick={() => setOpen(null)} style={{ position: "absolute", inset: 0, zIndex: 5 }}>
          <Card
            tone="white"
            onClick={() => setOpen(null)}
            style={{ ...abs(gx, gridTop, gw, 300), padding: "16px 20px", boxShadow: "0 12px 32px rgba(43,36,32,0.18)", borderTop: `4px solid ${open.tier === 1 ? T.orange : T.sand}` }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <span className="font-serif" style={{ fontSize: 24 }}>{open.name}</span>
              <span className="font-sans" style={{ fontSize: 12, color: T.muted }}>Tier {open.tier} · click to close</span>
            </div>
            <div className="font-sans" style={{ fontSize: 13, color: T.muted, marginTop: 3 }}>{open.source} · {open.owner}</div>
            <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 7 }}>
              {open.cdes.map((c) => (
                <div key={c.id} style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                  <Chip>{c.id}</Chip>
                  <span className="font-sans" style={{ fontSize: 14 }}><b>{c.name}</b> · {c.def}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 14 }}>
              <Label>Why critical</Label>
              {open.criteria.map((n) => (
                <Badge key={n} n={n} />
              ))}
              <span className="font-sans" style={{ fontSize: 13, fontWeight: 600, marginLeft: 6 }}>{open.why}</span>
            </div>
          </Card>
        </div>
      )}
    </Frame>
  );
}

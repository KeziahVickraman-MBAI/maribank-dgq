"use client";

/**
 * Slides 10-11 (Steps 3-4), visual redesign.
 * 10: the CDE selection funnel (about 40 candidates -> eight criteria -> owner overrides -> 24 proposed CDEs -> two tiers),
 *     with four representative CDEs and two short "also critical" notes (derived C13, reference data RD01).
 * 11: one data element (MCC 4511) documented three ways, then managed across six lifecycle stages.
 * Facts and wording: report Sections 04-05, Table 5, Appendices F-G; owners and golden sources are proposals.
 */
import type { CSSProperties, ReactNode } from "react";
import { Badge, Card, Frame, T, abs, type NewProps } from "./ui";
import { TOP } from "./ReportUI";

const sans = "font-sans";
const serif = "font-serif";
const LINE = "#B3A69B"; // neutral connector colour

/* ------------------------------------------------------------------ slide 10 · Step 3: critical data elements */

/** The eight CDE selection criteria. 1, 2 and 5 are emphasised: a CDE must meet at least one of them. */
const CRIT8 = ["Regulatory data", "Information security / privacy", "Reporting level", "Reputational impact", "Financial impact", "Enterprise performance", "Operational risk", "Risk management"];

/** The ten CDE groups of the proposed register (report Table 5): identifiers, tier, proposed owner and golden source. */
const CDE_GROUPS: { name: string; ids: string; tier: 1 | 2; owner: string; src: string }[] = [
  { name: "Customer identity", ids: "C01–C03", tier: 1, owner: "Consumer Banking; KYC Ops", src: "CIF (MyInfo or KYC documents)" },
  { name: "Income", ids: "C04–C05", tier: 1, owner: "Head of Credit Risk", src: "Credit application system" },
  { name: "Credit standing", ids: "C06", tier: 1, owner: "Head of Credit Risk", src: "Card platform; loan servicing" },
  { name: "Marketing consent", ids: "C07–C10", tier: 1, owner: "Head of Marketing; DPO", src: "Consent management platform" },
  { name: "Product holdings", ids: "C11–C12", tier: 1, owner: "Head of Consumer Banking", src: "CIF product record, reconciled daily" },
  { name: "Offer eligibility", ids: "C13–C14", tier: 1, owner: "NBA product owner", src: "Offer decisioning rules engine" },
  { name: "Prompt dispatch", ids: "C23", tier: 1, owner: "Head of Marketing", src: "Messaging gateway log" },
  { name: "Card transactions", ids: "C15–C18", tier: 2, owner: "Head of Cards", src: "Card platform" },
  { name: "Savings balances", ids: "C19", tier: 2, owner: "Head of Deposits", src: "Core banking deposit ledger" },
  { name: "Offer responses", ids: "C20–C22, C24", tier: 2, owner: "Head of Marketing", src: "App events; campaign platform" },
];

/** The funnel: each band narrows towards the proposed set. */
const FUNNEL: { big: string; text: string }[] = [
  { big: "~40", text: "candidate data elements" },
  { big: "8", text: "selection criteria applied" },
  { big: "≥ 3", text: "criteria, incl. 1, 2 or 5" },
  { big: "22 + 2", text: "with overrides" },
];

export function S10(p: NewProps) {
  const L0 = 58;
  const R0 = 1222;
  const caps = { fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: T.deep, whiteSpace: "nowrap" as const };
  // part 1: which data should we prioritise?
  const lw = 556; // part 1 width
  const hy = TOP + 6;
  const fx = L0; // funnel
  const fw = 300;
  const fy = hy + 34;
  const bh = 50;
  const bgap = 4;
  const inset = 16; // each band narrows by this much on each side
  const band = (i: number) => {
    const y = fy + i * (bh + bgap);
    const x1 = fx + i * inset;
    const x2 = fx + fw - i * inset;
    return { y, top: [x1, x2], bot: [x1 + inset, x2 - inset] };
  };
  const ry = fy + 4 * (bh + bgap); // result
  const rh = 52;
  const rx = fx + 4 * inset + 6;
  const rw = fw - 2 * (4 * inset + 6);
  const ty = ry + rh + 14; // tiers
  const th = 640 - ty; // leaves room for the escalation note beneath
  const ax = fx + fw + 22; // annotations beside the funnel
  const aw = L0 + lw - ax;
  // part 2: accountability and trust
  const dx = L0 + lw + 16;
  const px2 = dx + 16;
  const pw = R0 - px2;
  const cols = "200px 166px 1fr";
  const rowH = 27;
  const tY = hy + 34;
  const tableH = 28 + CDE_GROUPS.length * rowH;
  const refY = tY + tableH + 14;
  const refH = 88;
  const gsY = refY + refH + 14;
  const BOT = 662; // content bottom, clear of the footer row
  return (
    <Frame p={p}>
      {/* ---------- part headings ---------- */}
      <div className={sans} style={{ ...abs(L0, hy, lw, 20), display: "flex", alignItems: "baseline", gap: 10 }}>
        <span style={caps}>1 · Which data should we prioritise?</span>
      </div>
      <div className={sans} style={{ ...abs(px2, hy, pw, 20), display: "flex", alignItems: "baseline", gap: 10 }}>
        <span style={caps}>2 · Proposed CDE register · ownership and golden sources</span>
        <span style={{ marginLeft: "auto", display: "inline-flex", alignItems: "center", gap: 10, fontSize: 11.5, color: T.muted, whiteSpace: "nowrap" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><span style={{ width: 7, height: 7, borderRadius: 99, background: T.orange }} />Tier 1</span>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><span style={{ width: 7, height: 7, borderRadius: 99, background: "#B3A69B" }} />Tier 2</span>
        </span>
      </div>
      <div style={{ ...abs(dx, hy, 1.5, BOT - hy), background: "#FFC7A6" }} />

      {/* ---------- the prioritisation funnel ---------- */}
      <svg aria-hidden style={{ ...abs(0, 0, 1280, 720), pointerEvents: "none" }} viewBox="0 0 1280 720">
        {FUNNEL.map((_, i) => {
          const b = band(i);
          const fill = ["#FFF1E7", "#FFE6D6", "#FFD9C2", "#FFC9A8"][i];
          return <path key={i} d={`M ${b.top[0]} ${b.y} H ${b.top[1]} L ${b.bot[1]} ${b.y + bh} H ${b.bot[0]} Z`} fill={fill} stroke="#FFFFFF" strokeWidth={0} />;
        })}
      </svg>
      {FUNNEL.map((f, i) => {
        const b = band(i);
        return (
          <div key={f.big} className={sans} style={{ ...abs(b.bot[0], b.y, b.bot[1] - b.bot[0], bh), display: "flex", alignItems: "center", justifyContent: "center", gap: 10, color: T.ink }}>
            <span className={serif} style={{ fontSize: 24, lineHeight: 1, color: T.deep, whiteSpace: "nowrap" }}>{f.big}</span>
            <span style={{ fontSize: 13, lineHeight: 1.2, fontWeight: 600, whiteSpace: "nowrap" }}>{f.text}</span>
          </div>
        );
      })}
      {/* the result: the focal point */}
      <div className={sans} style={{ ...abs(rx, ry, rw, rh), borderRadius: 12, background: `linear-gradient(180deg, #FF7A26 0%, ${T.orange} 100%)`, boxShadow: "0 8px 20px rgba(255,97,0,0.25)", color: T.white, display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
        <span className={serif} style={{ fontSize: 34, lineHeight: 1 }}>24</span>
        <span style={{ fontSize: 13.5, lineHeight: 1.2, fontWeight: 700 }}>initial proposed<br />CDEs</span>
      </div>

      {/* beside the funnel: the eight criteria (1, 2 and 5 emphasised) and the overrides */}
      <div className={sans} style={{ ...abs(ax, fy + 2, aw), fontSize: 11.5, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: T.muted }}>Eight CDE selection criteria</div>
      <div className={sans} style={{ ...abs(ax, fy + 22, aw), display: "flex", flexDirection: "column", gap: 5 }}>
        {CRIT8.map((c, i) => {
          const key = i === 0 || i === 1 || i === 4;
          return (
            <div key={c} style={{ display: "flex", alignItems: "center", gap: 7, fontSize: 12.5, lineHeight: "19px", fontWeight: key ? 700 : 500, color: key ? T.deep : T.ink, whiteSpace: "nowrap" }}>
              <Badge n={i + 1} size={19} fill={key} />
              {c}
            </div>
          );
        })}
      </div>
      <div className={sans} style={{ ...abs(rx + rw + 18, ry + 4, L0 + lw - (rx + rw + 18), rh - 8), borderLeft: `2px solid ${T.orange}`, boxSizing: "border-box", paddingLeft: 10, display: "flex", flexDirection: "column", justifyContent: "center", fontSize: 12.5, lineHeight: 1.3, color: T.ink }}>
        <div><b>2 owner overrides:</b> C10 consent effective time, C14 rule version</div>
        <div style={{ color: T.muted }}>Subject to DMO approval</div>
      </div>

      {/* the two tiers: why each is classified as it is, and the control that follows (report Section 05) */}
      {[
        { t: "Tier 1 · 15 CDEs", why: "Customer protection and regulatory risks", what: "Identity, eligibility, consent and decision traceability", ctl: "Heightened controls, blocking affected decisions where necessary; same-day escalation", bg: T.peach, fg: T.deep },
        { t: "Tier 2 · 9 CDEs", why: "Commercial and analytical effectiveness", what: "Feature generation, personalisation and performance measurement", ctl: "Daily monitoring and weekly steward review", bg: "#F6F0EA", fg: T.ink },
      ].map((t, i) => {
        const w = (lw - 12) / 2;
        return (
          <div key={t.t} className={sans} style={{ ...abs(L0 + i * (w + 12), ty, w, th), background: t.bg, borderRadius: 12, boxSizing: "border-box", padding: "9px 14px", display: "flex", flexDirection: "column", gap: 2 }}>
            <div className={serif} style={{ fontSize: 18, lineHeight: 1.1, color: t.fg }}>{t.t}</div>
            <div style={{ fontSize: 12.5, lineHeight: 1.25, fontWeight: 700, color: t.fg, whiteSpace: "nowrap" }}>{t.why}</div>
            <div style={{ fontSize: 12, lineHeight: 1.28, color: T.muted }}>{t.what}</div>
            <div style={{ marginTop: "auto", fontSize: 12, lineHeight: 1.28, color: T.ink }}>{t.ctl}</div>
          </div>
        );
      })}
      <div className={sans} style={{ ...abs(L0, th + ty + 4, lw, 18), display: "flex", alignItems: "center", gap: 7, fontSize: 12.5, color: T.muted }}>
        <span style={{ width: 6, height: 6, borderRadius: 99, background: T.orange }} />
        Material or systematic Tier 2 defects warrant Tier 1 treatment.
      </div>
      {/* the result splits into the two tiers */}
      <svg aria-hidden style={{ ...abs(0, 0, 1280, 720), pointerEvents: "none" }} viewBox="0 0 1280 720">
        <g fill="none" stroke="#FFB98F" strokeWidth={1.5} strokeLinecap="round">
          <path d={`M ${rx + rw / 2} ${ry + rh} V ${ty - 8} M ${L0 + (lw - 12) / 4} ${ty - 8} H ${L0 + (lw - 12) * 0.75 + 12} M ${L0 + (lw - 12) / 4} ${ty - 8} V ${ty} M ${L0 + (lw - 12) * 0.75 + 12} ${ty - 8} V ${ty}`} />
        </g>
      </svg>

      {/* ---------- extract of the proposed CDE register ---------- */}
      <div className={sans} style={{ ...abs(px2, tY, pw, tableH), borderRadius: 12, overflow: "hidden", border: "1px solid #F3E6DC", background: "#FFFBF8", boxSizing: "border-box" }}>
        <div style={{ display: "grid", gridTemplateColumns: cols, height: 28, alignItems: "center", background: "#FFF1E7", fontSize: 11.5, fontWeight: 700, color: T.deep }}>
          <span style={{ paddingLeft: 12 }}>CDE group · identifiers</span>
          <span style={{ paddingLeft: 8 }}>Proposed accountable owner</span>
          <span style={{ paddingLeft: 8 }}>Proposed golden source</span>
        </div>
        {CDE_GROUPS.map((g) => (
          <div key={g.name} style={{ display: "grid", gridTemplateColumns: cols, height: rowH, alignItems: "center", borderTop: "1px solid #F3E6DC", fontSize: 12, lineHeight: 1.2, whiteSpace: "nowrap" }}>
            <div style={{ paddingLeft: 12, display: "flex", alignItems: "center", gap: 6 }}>
              <span style={{ width: 7, height: 7, borderRadius: 99, background: g.tier === 1 ? T.orange : "#B3A69B", flexShrink: 0 }} />
              <span style={{ fontWeight: 700, color: T.ink }}>{g.name}</span>
              <span style={{ fontSize: 11, color: T.muted }}>{g.ids}</span>
            </div>
            <div style={{ paddingLeft: 8, color: T.ink }}>{g.owner}</div>
            <div style={{ paddingLeft: 8, paddingRight: 8, fontSize: 11.5, color: T.muted }}>{g.src}</div>
          </div>
        ))}
      </div>

      {/* critical reference data: one mapping, many transactions, many recommendations */}
      <div className={sans} style={{ ...abs(px2, refY, pw, refH), borderRadius: 12, background: "#F6F0EA", boxSizing: "border-box", padding: "12px 16px", display: "flex", alignItems: "center", gap: 16 }}>
        <svg width={118} height={64} viewBox="0 0 118 64" aria-hidden style={{ flexShrink: 0 }}>
          <rect x={0} y={22} width={30} height={20} rx={5} fill={T.orange} />
          <text x={15} y={36} textAnchor="middle" fontSize={9} fontWeight={700} fill="#FFFFFF" fontFamily="sans-serif">RD01</text>
          {[6, 18, 32, 46, 58].map((y) => (
            <g key={y}>
              <path d={`M 30 32 C 46 32, 50 ${y}, 64 ${y}`} fill="none" stroke="#FFB98F" strokeWidth={1.2} />
              <rect x={64} y={y - 4} width={18} height={8} rx={2} fill="#FFFFFF" stroke="#F2CDB4" />
              <path d={`M 82 ${y} H 96`} stroke="#E7D9CE" strokeWidth={1.2} />
              <circle cx={102} cy={y} r={4} fill="#FFE3CF" stroke="#FFB98F" />
            </g>
          ))}
        </svg>
        <div>
          <div style={{ fontSize: 11.5, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: T.muted }}>Critical reference data</div>
          <div className={serif} style={{ marginTop: 2, fontSize: 16.5, lineHeight: 1.15, color: T.ink }}>RD01 · MCC-to-category mapping</div>
          <div style={{ marginTop: 3, fontSize: 12.5, lineHeight: 1.3, color: T.ink }}>One wrong mapping misclassifies every transaction with that MCC, and the recommendations built on them</div>
        </div>
      </div>

      {/* golden sources are proposed until validated */}
      <div className={sans} style={{ ...abs(px2, gsY, pw, BOT - gsY), borderLeft: `3px solid ${T.orange}`, boxSizing: "border-box", paddingLeft: 12, display: "flex", alignItems: "center", fontSize: 12.5, lineHeight: 1.35, color: T.ink }}>
        <span>
          <b style={{ color: T.deep }}>Golden sources are proposed until validated:</b> business sign-off, integrity checks, maintained source-to-target mappings and reconciliation.
        </span>
      </div>
    </Frame>
  );
}

/* ------------------------------------------------------------------ slide 11 · Step 4: documentation and lifecycle */

const ICONS: Record<string, ReactNode> = {
  db: (<><ellipse cx="12" cy="6" rx="7" ry="3" /><path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6" /><path d="M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" /></>),
  shield: (<><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" /><path d="M8.5 12l2.5 2.5 4.5-5" /></>),
  gates: (<><path d="M4 5h16l-6 7v6l-4 2v-8z" /></>),
  link: (<><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" /><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></>),
  book: (<><path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3z" /><path d="M5 17a3 3 0 0 1 3-3h11" /></>),
  plus: (<><circle cx="12" cy="12" r="9" /><path d="M12 8v8M8 12h8" /></>),
  lock: (<><rect x="5" y="11" width="14" height="9" rx="2" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></>),
  clock: (<><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>),
  bin: (<><path d="M4 7h16" /><path d="M9 7V4h6v3" /><path d="M6 7l1 13h10l1-13" /></>),
};
function Icon({ kind, size = 44, dark = false }: { kind: string; size?: number; dark?: boolean }) {
  return (
    <span style={{ width: size, height: size, borderRadius: "50%", background: dark ? "rgba(255,255,255,0.18)" : T.peach, display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
      <svg width={size * 0.55} height={size * 0.55} viewBox="0 0 24 24" fill="none" stroke={dark ? T.white : T.deep} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        {ICONS[kind]}
      </svg>
    </span>
  );
}

const DICT: [string, ReactNode][] = [
  ["Source", "Card platform"],
  ["Standard", "ISO 18245"],
  ["Refresh", "Near real time"],
  ["Mapping", "Reference table RD01"],
];
const LIFE: [string, string, string, string][] = [
  ["plus", "Create", "Capture at source", "Verified MyInfo; consent via the customer channel"],
  ["lock", "Store", "Protect the record", "Identifiers tokenised, access controlled"],
  ["gates", "Use", "Keep it traceable", "Inputs and rule version kept per recommendation"],
  ["link", "Share", "Authorised teams only", "Shopee sharing only under approved arrangements"],
  ["clock", "Retain", "Keep what is required", "Decision and consent records, for audit"],
  ["bin", "Dispose", "Dispose securely", "When retention obligations end"],
];

/** Daniel's face, drawn in the same style as his illustration on slide 8. */
export function DanielFace({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="60 30 60 60" aria-hidden style={{ display: "block", flexShrink: 0 }}>
      <circle cx={90} cy={60} r={30} fill="#FFE9DA" />
      <ellipse cx={68.5} cy={70} rx={4} ry={6} fill="#F7CFB2" />
      <ellipse cx={90} cy={66} rx={21} ry={24} fill="#FFE0C8" stroke={T.deep} strokeWidth={1.2} />
      <path d="M68.5 66 C66 48 74 37 90 36 C106 35 115 46 111.5 66 C110 58 107 53 103 51 C94 55 82 55 75 53 C72 57 70 61 68.5 66 Z" fill="#2E241F" />
      <path d="M73 52 C78 38 98 34 109 46 C100 43 90 45 82 53 Z" fill="#2E241F" />
      <path d="M80 66 q3 -3.5 6 0" fill="none" stroke="#2E241F" strokeWidth={2} strokeLinecap="round" />
      <path d="M95 66 q3 -3.5 6 0" fill="none" stroke="#2E241F" strokeWidth={2} strokeLinecap="round" />
      <circle cx={79} cy={74} r={3} fill="#FFB98F" opacity={0.7} />
      <circle cx={103} cy={74} r={3} fill="#FFB98F" opacity={0.7} />
      <path d="M84 76 q6 7 12 0 Z" fill="#FFFFFF" stroke={T.deep} strokeWidth={1.5} strokeLinejoin="round" />
    </svg>
  );
}

export function S11(p: NewProps) {
  const ex = 58; // left edge, snapped to a whole pixel
  const R0 = 1222;
  const tw = 244; // the illustrative receipt
  const ag = 40; // connector gap
  const cg = 16;
  const cx = ex + tw + ag;
  const cw = Math.floor((R0 - cx - 2 * cg) / 3);
  const caps = { fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: T.deep, whiteSpace: "nowrap" as const };
  const iy = TOP + 14; // intro callout
  const ih = 32;
  const labY = iy + ih + 20;
  const railY = labY + 22; // the shared connector above the three cards
  const y1 = railY + 10;
  const ch = 250;
  const ly = y1 + ch + 28; // lifecycle heading
  const lg = 6; // even gap between chevrons
  const pt = 14; // chevron point depth, identical for all six
  const lw = Math.floor((R0 - ex - 5 * lg) / 6);
  const lh = 34;
  const chev = (first: boolean) => `polygon(0 0, ${lw - pt}px 0, ${lw}px 50%, ${lw - pt}px 100%, 0 100%${first ? "" : `, ${pt}px 50%`})`;
  const shadow = "0 1px 2px rgba(60,30,10,0.04), 0 8px 20px rgba(60,30,10,0.06)";

  const head = (icon: string, title: string, q: string) => (
    <div style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 54 }}>
      <Icon kind={icon} size={38} />
      <div>
        <div className={serif} style={{ fontSize: 20, lineHeight: 1.1 }}>{title}</div>
        <div className={sans} style={{ fontSize: 13, color: T.muted, marginTop: 2, fontWeight: 600 }}>{q}</div>
      </div>
    </div>
  );
  const foot = (t: string) => <div className={sans} style={{ marginTop: "auto", borderTop: `1px solid ${T.line}`, paddingTop: 7, fontSize: 12.5, color: T.muted }}>{t}</div>;
  const row = (k: string, v: ReactNode) => (
    <div key={k} className={sans} style={{ display: "flex", alignItems: "center", gap: 10, minHeight: 28, borderTop: `1px solid ${T.line}` }}>
      <span style={{ width: 68, flexShrink: 0, fontSize: 13.5, fontWeight: 700, color: T.deep }}>{k}</span>
      <span style={{ fontSize: 13.5, lineHeight: 1.25, fontWeight: 600 }}>{v}</span>
    </div>
  );
  const cardStyle = (i: number): CSSProperties => ({ ...abs(cx + i * (cw + cg), y1, cw, ch), padding: "13px 16px 10px", display: "flex", flexDirection: "column", borderTop: `3px solid ${T.orange}`, borderRadius: 14, boxShadow: shadow });
  const cardMid = (i: number) => cx + i * (cw + cg) + cw / 2;
  const rMid = y1 + ch / 2;

  return (
    <Frame p={p}>
      {/* why this example: the documentation applies to every CDE; MCC is the representative case */}
      <div className={sans} style={{ ...abs(ex, iy, R0 - ex, ih), borderRadius: 999, background: "#FFF3EB", boxSizing: "border-box", padding: "0 6px 0 16px", display: "flex", alignItems: "center", gap: 12, fontSize: 14.5, color: T.ink }}>
        <span>
          <b style={{ color: T.deep }}>Each CDE requires consistent documentation.</b> We illustrate this using Daniel’s Merchant Category Code (C18).
        </span>
      </div>

      <div className={sans} style={{ ...abs(ex, labY, tw, 16), ...caps }}>Illustrative transaction</div>
      <div className={sans} style={{ ...abs(cx, labY, R0 - cx, 16), ...caps }}>Three complementary documentation artefacts</div>

      {/* the illustrative receipt: Daniel's airline payment in JPY */}
      <div className={sans} style={{ ...abs(ex, y1, tw, ch), filter: "drop-shadow(0 6px 14px rgba(60,30,10,0.10))" }}>
        <div style={{ position: "absolute", inset: "0 0 10px 0", background: T.white, borderRadius: "12px 12px 0 0", padding: "12px 16px", boxSizing: "border-box", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <DanielFace size={34} />
            <div>
              <div style={{ fontSize: 13.5, fontWeight: 700, color: T.ink }}>Daniel</div>
              <div style={{ fontSize: 11.5, color: T.muted }}>Mari Debit Card</div>
            </div>
            <span style={{ marginLeft: "auto", fontSize: 10.5, fontWeight: 700, letterSpacing: "0.08em", color: T.muted }}>RECEIPT</span>
          </div>
          <div style={{ marginTop: 10, borderTop: "1.5px dashed #EADDD2" }} />
          {[
            ["Merchant", "Airline"],
            ["Currency", "JPY"],
          ].map(([k, v]) => (
            <div key={k} style={{ marginTop: 8, display: "flex", justifyContent: "space-between", fontSize: 13, color: T.ink }}>
              <span style={{ color: T.muted }}>{k}</span>
              <b>{v}</b>
            </div>
          ))}
          <div style={{ marginTop: 12, borderRadius: 10, background: "#FFF3EB", border: `1.5px solid #FFB98F`, padding: "8px 10px", display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: T.deep, letterSpacing: "0.06em" }}>MCC</span>
            <span style={{ display: "inline-flex", gap: 5 }}>
              {"4511".split("").map((d, i) => (
                <span key={i} className={serif} style={{ width: 28, height: 34, borderRadius: 6, background: T.white, border: "1px solid #FFD2B8", color: T.deep, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 22, lineHeight: 1 }}>{d}</span>
              ))}
            </span>
          </div>
          <div style={{ marginTop: "auto" }}>
            <div className={serif} style={{ fontSize: 16.5, lineHeight: 1.15, color: T.ink }}>Merchant Category Code</div>
            <div style={{ marginTop: 2, fontSize: 12.5, color: T.muted }}>
              <b style={{ color: T.deep }}>CDE C18</b> · classifies spending
            </div>
          </div>
        </div>
        {/* torn receipt edge */}
        <svg width={tw} height={10} viewBox={`0 0 ${tw} 10`} style={{ position: "absolute", left: 0, bottom: 0, display: "block" }} aria-hidden>
          <path d={`M0 0 H${tw} V2 ${Array.from({ length: Math.ceil(tw / 12) }, (_, k) => `L${tw - k * 12 - 6} 10 L${Math.max(0, tw - (k + 1) * 12)} 2`).join(" ")} V0 Z`} fill={T.white} />
        </svg>
      </div>

      {/* one element, three artefacts: a single rail feeding each card */}
      <svg aria-hidden style={{ ...abs(0, 0, 1280, 720), pointerEvents: "none" }} viewBox="0 0 1280 720">
        <g fill="none" stroke="#FFB98F" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
          <path d={`M ${ex + tw + 4} ${rMid} H ${cx - 20} Q ${cx - 12} ${rMid} ${cx - 12} ${rMid - 8} V ${railY + 8} Q ${cx - 12} ${railY} ${cx - 4} ${railY} H ${cardMid(2)}`} />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${cardMid(i)} ${railY} V ${y1 - 1}`} />
          ))}
        </g>
        <circle cx={ex + tw + 4} cy={rMid} r={3.5} fill={T.white} stroke={T.orange} strokeWidth={1.6} />
      </svg>

      {/* 1 · business glossary */}
      <Card tone="white" style={cardStyle(0)}>
        {head("book", "Business glossary", "What it means")}
        <div style={{ display: "flex", alignItems: "flex-start", gap: 0, marginTop: 12 }}>
          {(
            [
              ["4511", "MCC", T.peach, T.deep],
              ["Airlines", "Merchant activity", T.cream, T.ink],
              ["Travel", "Mapped spending category", "#FFE3CF", T.deep],
            ] as [string, string, string, string][]
          ).map(([v, cap, bgc, fg], i) => (
            <div key={v} style={{ display: "contents" }}>
              {i > 0 && (
                <svg width={18} height={34} viewBox="0 0 18 34" style={{ flexShrink: 0, display: "block" }} aria-hidden>
                  <path d="M2 17 H14 M10 12.5 L15 17 L10 21.5" fill="none" stroke={LINE} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
              <div style={{ flex: `${[0.8, 1, 1.35][i]} 1 0`, minWidth: 0, textAlign: "center" }}>
                <div className={serif} style={{ background: bgc, color: fg, borderRadius: 8, fontSize: 15.5, lineHeight: "34px", padding: "0 6px", whiteSpace: "nowrap" }}>{v}</div>
                <div className={sans} style={{ fontSize: 11.5, lineHeight: 1.15, color: T.muted, marginTop: 3 }}>{cap}</div>
              </div>
            </div>
          ))}
        </div>
        <div className={sans} style={{ fontSize: 13.5, lineHeight: 1.3, marginTop: 8 }}>Card-scheme code for a merchant’s business, used to classify spending</div>
        {foot("Proposed approval: Head of Cards")}
      </Card>

      {/* 2 · data dictionary */}
      <Card tone="white" style={cardStyle(1)}>
        {head("db", "Data dictionary", "How it is technically specified")}
        <div style={{ marginTop: 12, borderBottom: `1px solid ${T.line}` }}>
          {DICT.map(([k, v]) => row(k, k === "Standard" ? <span>{v} · four digits</span> : v))}
        </div>
        {foot("Proposed: steward, reference data team")}
      </Card>

      {/* 3 · CDE register */}
      <Card tone="white" style={cardStyle(2)}>
        {head("shield", "CDE register", "Why it is critical and how it is governed")}
        <div style={{ marginTop: 12, borderBottom: `1px solid ${T.line}` }}>
          {row("CDE", <span><span className={serif} style={{ fontSize: 16.5, color: T.deep, fontWeight: 400 }}>C18</span> · Tier 2</span>)}
          {row("Criteria", <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>{[4, 5, 6, 7, 8].map((n) => <Badge key={n} n={n} size={19} fill />)}<span style={{ color: T.muted, marginLeft: 4 }}>5 of 8</span></span>)}
          {row("DQ rules", <span>R18 conformity<br />R19 mapping coverage</span>)}
          {row("On file", "Thresholds, lineage")}
        </div>
        {foot("Proposed approval: Head of Cards")}
      </Card>

      {/* lifecycle: applies to all data supporting hyperpersonalisation, not only the MCC */}
      <div className={sans} style={{ ...abs(ex, ly, R0 - ex, 18), display: "flex", alignItems: "baseline", gap: 14 }}>
        <span style={caps}>Proposed lifecycle controls</span>
      </div>
      {LIFE.map(([ic, h, k, t], i) => (
        <div key={h} style={abs(ex + i * (lw + lg), ly + 28, lw)}>
          <div className={sans} style={{ background: i % 2 ? "#FFE9DA" : "#FFF1E7", color: T.deep, fontWeight: 700, fontSize: 15, height: lh, display: "flex", alignItems: "center", gap: 8, paddingLeft: pt + (i ? 4 : 0), boxSizing: "border-box", clipPath: chev(i === 0) }}>
            <Icon kind={ic} size={24} />
            {h}
          </div>
          <div className={serif} style={{ fontSize: 16, lineHeight: 1.15, marginTop: 8, color: T.ink }}>{k}</div>
          <div className={sans} style={{ fontSize: 13, lineHeight: 1.28, marginTop: 2, paddingRight: 12 }}>{t}</div>
        </div>
      ))}
    </Frame>
  );
}

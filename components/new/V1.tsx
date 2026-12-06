"use client";

/**
 * Slides 7-9, visual redesign: the seven-step approach on a governance foundation (7), the requirements chain from
 * business decisions to the data inventory (8), and the gap assessment from assumed current state to target state (9).
 * Facts are the report's (Sections 03-04, Tables 1-4); availability is assumed and labelled as such.
 */
import type { ReactNode } from "react";
import { ArrowLeftRight, Building2, CreditCard, Database, Lock, PieChart, PiggyBank, Plane, Share2, ShoppingCart, Sparkles, Target, TrendingUp, Users, Wrench, type LucideIcon } from "lucide-react";
import { useDeckNav } from "@/components/deck/Journey";
import { Frame, Label, T, X0, CW, abs, type NewProps } from "./ui";
import { TOP } from "./ReportUI";

const sans = "font-sans";
const serif = "font-serif";
const RIGHT = X0 + CW;
const FLOW = "#B3A69B"; // ordinary connector colour
const px = Math.round;

/** A column heading with an orange rule underneath. */
function Head({ x, y, w, children, right }: { x: number; y: number; w: number; children: ReactNode; right?: ReactNode }) {
  return (
    <div className={sans} style={{ ...abs(x, y, w, 26), borderBottom: `2px solid ${T.orange}`, display: "flex", alignItems: "center", gap: 10, boxSizing: "border-box" }}>
      <span style={{ fontSize: 16, fontWeight: 700, color: T.ink, whiteSpace: "nowrap" }}>{children}</span>
      {right ? <span style={{ marginLeft: "auto" }}>{right}</span> : null}
    </div>
  );
}

/**
 * Straight horizontal connectors drawn in slide coordinates (1280 x 720), snapped to whole pixels. Each line starts
 * exactly at one box edge and its open arrowhead ends exactly at the next box edge.
 */
function Arrows({ items, color = FLOW }: { items: { x1: number; x2: number; y: number }[]; color?: string }) {
  return (
    <svg style={{ ...abs(0, 0, 1280, 720), pointerEvents: "none" }} viewBox="0 0 1280 720" aria-hidden>
      {items.map((a, i) => {
        const x1 = px(a.x1);
        const x2 = px(a.x2);
        const y = px(a.y);
        return (
          <g key={i} fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
            <line x1={x1} y1={y} x2={x2 - 1} y2={y} />
            <path d={`M ${x2 - 6} ${y - 5} L ${x2 - 1} ${y} L ${x2 - 6} ${y + 5}`} />
          </g>
        );
      })}
    </svg>
  );
}

/* ------------------------------------------------------------------ slide 7: seven steps on a governance foundation */

const STEPS: { n: number; name: string; out: string; id: string }[] = [
  { n: 1, name: "Identify data requirements", out: "Data inventory", id: "new-reqdom" },
  { n: 2, name: "Assess existing data and capabilities", out: "Gap assessment", id: "new-gaps" },
  { n: 3, name: "Identify critical data elements", out: "CDE register", id: "new-cde" },
  { n: 4, name: "Define and document data", out: "Data catalogue (business glossary and data dictionary)", id: "new-docs" },
  { n: 5, name: "Establish architecture and lineage", out: "Data flow, lineage and control points", id: "new-arch" },
  { n: 6, name: "Assess and control data quality", out: "DQ rules, thresholds, controls and dashboard", id: "new-test" },
  { n: 7, name: "Investigate and remediate issues", out: "Remediation and control verification plan", id: "new-rootcause" },
];

/** Question 3, beneath every step: the report's control framework (Section 08) and its governance (Section 09). */
const CONTROLS: { name: string; id: string }[] = [
  { name: "Preventive", id: "new-fix" },
  { name: "Detective", id: "new-fix" },
  { name: "Corrective", id: "new-fix" },
];
const GOVERN: { name: string; id: string }[] = [
  { name: "Operating model", id: "new-gov-lead" },
  { name: "Ownership and responsibilities", id: "new-owners-lines" },
  { name: "Three lines of defence", id: "new-owners-lines" },
  { name: "Policies and culture", id: "new-policy-culture" },
];

export function S07(p: NewProps) {
  const { goId } = useDeckNav();
  const L0 = 58; // whole-pixel content edges
  const R0 = 1222;
  const g = 16; // gutter between step cards
  /* steps 6-7 are a little wider so key question 2 fits on one line, level with key question 1 */
  const w2 = 188;
  const w1 = Math.floor((R0 - L0 - 6 * g - 2 * w2) / 5);
  const colW = (i: number) => (i >= 5 ? w2 : w1);
  const qy = TOP + 10; // question headers: labels share one top line
  const qh = 52; // label plus one-line question
  const cy = qy + qh + 18 + 15; // number track centre: an 18 px gap under the heading rule, then the 15 px marker radius
  const ny = cy + 36; // step names
  const oy = ny + 80; // deliverables: step names are at most three lines
  const oh = 76;
  const fy = oy + oh + 20; // question 3: the foundation beneath every step
  const qh3 = 52; // question 3 header
  const ly = fy + qh3 + 10; // first foundation layer
  const lh = 46; // layer height
  const lg = 6; // gap between the two layers
  const colX = (i: number) => L0 + Math.min(i, 5) * (w1 + g) + Math.max(0, i - 5) * (w2 + g); // every column element shares this left edge
  const q1w = 5 * w1 + 4 * g;
  const R = 15; // step marker radius: smaller than the key questions, as the steps sit beneath them
  /* each key question spans exactly the steps that answer it: a small "Key question" label, the question in the
     headline serif, and a rule that fades out across its steps */
  const head = (x: number, y: number, wd: number, h: number, n: number, q: string) => (
    <div style={{ ...abs(x, y, wd, h), display: "flex", flexDirection: "column", justifyContent: "flex-start", boxSizing: "border-box" }}>
      <div className={sans} style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: T.orange, whiteSpace: "nowrap" }}>Key question {n}</div>
      <div className={serif} style={{ marginTop: 5, fontSize: 18.5, color: T.ink, lineHeight: 1.12, whiteSpace: "nowrap" }}>{q}</div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 2, borderRadius: 1, background: `linear-gradient(90deg, ${T.orange} 0%, ${T.orange} 35%, rgba(255,97,0,0.18) 100%)` }} />
    </div>
  );
  return (
    <Frame p={p}>
      {/* the two questions the steps answer */}
      {head(L0, qy, q1w, qh, 1, "What data do we need, and how do we prepare it?")}
      {head(colX(5), qy, R0 - colX(5), qh, 2, "How do we ensure the data is fit for purpose?")}

      {/* each step is one column: the marker sits on its card, the activity above, the deliverable at its foot */}
      {STEPS.map((s, i) => {
        const x = colX(i);
        const w = colW(i);
        const dq = s.n >= 6;
        const c = x + Math.round(w / 2);
        const top = px(cy);
        const bottom = oy + oh;
        return (
          <div key={s.n} onClick={() => goId(s.id)} style={{ cursor: "pointer" }}>
            <div className={sans} style={{ ...abs(x, top, w, bottom - top), borderRadius: 12, background: T.white, border: `1px solid ${dq ? "#FFD2B8" : T.line}`, boxSizing: "border-box", overflow: "hidden" }}>
              <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: oh, background: dq ? T.peach : T.cream, borderTop: `1px solid ${dq ? "#FFD2B8" : T.line}` }} />
            </div>
            <span className={serif} style={{ ...abs(c - R, top - R, 2 * R, 2 * R), borderRadius: 999, background: T.orange, color: T.white, fontSize: 16, lineHeight: 1, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 0 3px #FFFFFF, 0 3px 8px rgba(255,97,0,0.22)" }}>{s.n}</span>
            <div className={serif} style={{ ...abs(x + 8, top + R + 12, w - 16, oy - (top + R + 12)), fontSize: 16.5, lineHeight: 1.18, color: T.ink, textAlign: "center" }}>{s.name}</div>
            <div className={sans} style={{ ...abs(x + 10, oy, w - 20, oh), display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", fontSize: 14, fontWeight: 700, color: T.deep, lineHeight: 1.2 }}>{s.out}</div>
          </div>
        );
      })}

      {/* question 3: same heading treatment, spanning all seven steps */}
      {head(L0, fy, R0 - L0, qh3, 3, "How do we control the data, and who is responsible?")}

      {/* two foundation layers beneath every step: the label sits in step 1's column, the items share the rest */}
      {[
        { label: "Data controls throughout", bg: "#FFF3EA", items: CONTROLS.map((c) => ({ key: c.name, name: c.name, id: c.id })) },
        { label: "Data governance throughout", bg: T.cream, items: GOVERN.map((gv) => ({ key: gv.name, name: gv.name, id: gv.id })) },
      ].map((layer, r) => {
        const y = ly + r * (lh + lg);
        const ix = colX(1); // items start on step 2's column edge
        // cell widths follow the length of each label, so nothing wraps
        const wts = layer.items.map((it) => 8 + it.name.length);
        const tot = wts.reduce((a, b) => a + b, 0);
        const xs = wts.reduce<number[]>((acc, wt) => [...acc, acc[acc.length - 1] + ((R0 - ix) * wt) / tot], [ix]);
        return (
          <div key={layer.label}>
            <div className={sans} style={{ ...abs(L0, y, R0 - L0, lh), background: layer.bg, borderRadius: 10 }} />
            <div className={sans} style={{ ...abs(L0 + 16, y, w1 + g - 16, lh), display: "flex", alignItems: "center", fontSize: 12, fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", lineHeight: 1.3, color: T.deep }}>{layer.label}</div>
            {layer.items.map((it, j) => (
              <div
                key={it.key}
                className={sans}
                onClick={() => goId(it.id)}
                style={{ ...abs(Math.round(xs[j]), y, Math.round(xs[j + 1] - xs[j]), lh), cursor: "pointer", borderLeft: `1px solid ${r ? T.line : "#FFD9C4"}`, boxSizing: "border-box", padding: "0 14px", display: "flex", alignItems: "center", gap: 9, fontSize: 15, fontWeight: 600, color: T.ink, lineHeight: 1.25 }}
              >
                <span style={{ width: 7, height: 7, borderRadius: 999, background: T.orange, flexShrink: 0 }} />
                {it.name}
              </div>
            ))}
          </div>
        );
      })}
    </Frame>
  );
}

/* ------------------------------------------------------------------ slide 8 · Step 1: data requirements */

/** Report Table 1: the six business questions, the data each needs, and where Daniel makes it concrete. */
const QUESTIONS: { q: string; d: string; dan?: string }[] = [
  { q: "Who is the customer?", d: "Customer ID, NRIC/FIN token, linked accounts" },
  { q: "Can we contact them?", d: "Marketing consent by channel and purpose", dan: "may we prompt him at all?" },
  { q: "Are they eligible?", d: "Age, income, products held, credit standing", dan: "no credit card; invitation to apply" },
  { q: "What are their needs?", d: "Amount, currency, MCC; balances; in‑app views", dan: "JPY airline spend (MCC 4511)" },
  { q: "Which offer, on what terms?", d: "Eligibility flag, offer and campaign ID", dan: "no-FX-fee Mari Credit Card" },
  { q: "How effective was it?", d: "Campaign ID, treatment/holdout, response outcome, timestamps" },
];

const DOMAINS5 = ["Customer profile and products", "Card transactions and accounts", "Savings balances", "In-app behaviour", "Responses and consent"];

const OBJECTIVES: { o: string; u: string; icon: LucideIcon }[] = [
  { o: "Increase product uptake", u: "Cross-selling", icon: TrendingUp },
  { o: "Improve marketing effectiveness", u: "Consumer targeting", icon: Target },
  { o: "Strengthen customer engagement and loyalty", u: "Customer experience", icon: Users },
];

const DANIEL: { t: string; icon: LucideIcon }[] = [
  { t: "Existing Mari Savings customer", icon: PiggyBank },
  { t: "Pays for an overseas flight in JPY using his Mari Debit Card", icon: Plane },
  { t: "Does not hold a Mari Credit Card", icon: CreditCard },
];

/** A friendly illustration of Daniel, the illustrative customer, about to fly to Japan. Drawn in the deck's colours. */
function DanielSketch({ w, h }: { w: number; h: number }) {
  return (
    <svg width={w} height={h} viewBox="0 0 200 140" preserveAspectRatio="xMidYMid slice" aria-hidden style={{ display: "block" }}>
      <defs>
        <linearGradient id="dan-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFE7D6" />
          <stop offset="1" stopColor="#FFF6EF" />
        </linearGradient>
      </defs>
      <rect width={200} height={140} fill="url(#dan-sky)" />
      {/* sun, airport tower and a departing plane */}
      <circle cx={168} cy={30} r={13} fill="#FFD3B5" />
      <path d="M160 140 L162 98 L156 98 L156 90 L176 90 L176 98 L170 98 L172 140 Z" fill="#F6D9C6" />
      <rect x={154} y={84} width={24} height={6} rx={2} fill="#F2CDB4" />
      <g transform="translate(132 46) rotate(-14)" fill={T.orange}>
        <path d="M0 6 L30 4 C34 4 36 6 34 8 L4 10 Z" />
        <path d="M14 5 L22 -6 L26 -6 L22 5 Z" />
        <path d="M14 9 L20 17 L24 17 L21 8 Z" />
        <path d="M2 6 L-2 0 L2 0 L7 6 Z" />
      </g>
      {/* excitement marks */}
      <g stroke={T.orange} strokeWidth={2.4} strokeLinecap="round">
        <path d="M44 40 L52 46" />
        <path d="M40 56 L50 57" />
        <path d="M52 28 L57 37" />
      </g>
      {/* body: jacket, tee and backpack strap */}
      <path d="M44 140 C46 116 62 104 90 102 C118 104 134 116 136 140 Z" fill="#F3E6DA" />
      <path d="M78 103 L90 122 L102 103 Z" fill="#FFFFFF" />
      <path d="M58 112 C64 108 70 106 74 105 L66 140 L54 140 Z" fill="#3B302A" />
      {/* neck */}
      <rect x={83} y={88} width={14} height={16} rx={5} fill="#F7CFB2" />
      {/* head */}
      <ellipse cx={68} cy={70} rx={4} ry={6} fill="#F7CFB2" />
      <ellipse cx={90} cy={66} rx={21} ry={24} fill="#FFE0C8" stroke={T.deep} strokeWidth={1.2} />
      {/* hair */}
      <path d="M68.5 66 C66 48 74 37 90 36 C106 35 115 46 111.5 66 C110 58 107 53 103 51 C94 55 82 55 75 53 C72 57 70 61 68.5 66 Z" fill="#2E241F" />
      <path d="M73 52 C78 38 98 34 109 46 C100 43 90 45 82 53 Z" fill="#2E241F" />
      {/* happy face */}
      <path d="M80 66 q3 -3.5 6 0" fill="none" stroke="#2E241F" strokeWidth={2} strokeLinecap="round" />
      <path d="M95 66 q3 -3.5 6 0" fill="none" stroke="#2E241F" strokeWidth={2} strokeLinecap="round" />
      <circle cx={79} cy={74} r={3} fill="#FFB98F" opacity={0.7} />
      <circle cx={103} cy={74} r={3} fill="#FFB98F" opacity={0.7} />
      <path d="M84 76 q6 7 12 0 Z" fill="#FFFFFF" stroke={T.deep} strokeWidth={1.5} strokeLinejoin="round" />
      {/* arm raised, phone in hand */}
      <path d="M124 140 C126 122 126 108 122 96" fill="none" stroke="#F3E6DA" strokeWidth={13} strokeLinecap="round" />
      <rect x={113} y={70} width={13} height={22} rx={3} fill="#2E241F" transform="rotate(12 119 81)" />
      <rect x={115} y={73} width={9} height={14} rx={1.5} fill="#FFB98F" transform="rotate(12 119 81)" />
      <ellipse cx={121} cy={92} rx={7} ry={6} fill="#F7CFB2" />
    </svg>
  );
}

export function S08(p: NewProps) {
  const gut = 22; // connector gutters
  const ow = 212; // objectives
  const dw = 210; // Daniel
  const iw = 240; // inventory
  const xd = X0 + ow + gut;
  const xq = xd + dw + gut;
  const xi = px(RIGHT - iw);
  const rw = xi - gut - xq; // the questions table
  const qw = 166; // question column of the table
  const hy = TOP + 6; // column headings
  const ry = hy + 40; // cards
  const bodyH = 636 - ry;
  const rh = bodyH / 6;
  const mid = ry + bodyH / 2;
  const card = { borderRadius: 14, boxSizing: "border-box" as const, boxShadow: "0 1px 2px rgba(60,30,10,0.04), 0 8px 22px rgba(60,30,10,0.06)" };
  return (
    <Frame p={p}>
      <Head x={X0} y={hy} w={ow}>Business objectives</Head>
      <Head x={xd} y={hy} w={dw}>Meet Daniel</Head>
      <Head x={xq} y={hy} w={rw}>Six business questions → the data each needs</Head>
      <Head x={xi} y={hy} w={iw} right={<Label color={T.muted}>Deliverable</Label>}>Data inventory</Head>

      {/* one path, left to right: objectives → Daniel → questions → inventory */}
      <Arrows color={T.orange} items={[{ x1: X0 + ow + 6, x2: xd - 6, y: mid }, { x1: xd + dw + 6, x2: xq - 6, y: mid }, { x1: xq + rw + 6, x2: xi - 6, y: mid }]} />

      {/* objectives: the overarching objective and the three business objectives it is pursued through (Slides 3–5) */}
      <div className={sans} style={{ ...abs(X0, ry, ow, bodyH), ...card, background: "linear-gradient(180deg, #FFEBDD 0%, #FFF6F0 100%)", border: "1px solid #FFDCC7", padding: "16px 16px", display: "flex", flexDirection: "column" }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: T.deep, whiteSpace: "nowrap" }}>Overarching objective</div>
        <div className={serif} style={{ marginTop: 4, fontSize: 23, lineHeight: 1.1 }}>Sustainable profitability</div>
        <div style={{ marginTop: 14, display: "flex", flexDirection: "column", gap: 16 }}>
          {OBJECTIVES.map(({ o, u, icon: Icon }) => (
            <div key={o} style={{ display: "flex", gap: 9, alignItems: "flex-start" }}>
              <span style={{ width: 28, height: 28, borderRadius: 8, background: T.white, color: T.orange, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon size={18} strokeWidth={2} />
              </span>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, lineHeight: 1.2 }}>{o}</div>
                <div style={{ marginTop: 2, fontSize: 13.5, lineHeight: 1.25, color: T.deep }}>{u}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: "auto", paddingTop: 10, borderTop: "1px solid #FFD2B8", fontSize: 13, lineHeight: 1.3, color: T.muted }}>Within regulatory and risk requirements; data needs are worked backwards from these objectives</div>
      </div>

      {/* Daniel: the illustrative customer the questions refer to */}
      <div className={sans} style={{ ...abs(xd, ry, dw, bodyH), ...card, background: T.white, border: "1px solid #FFDCC7", overflow: "hidden", display: "flex", flexDirection: "column" }}>
        <DanielSketch w={dw} h={146} />
        <div style={{ padding: "12px 14px 0", display: "flex", flexDirection: "column", gap: 9 }}>
          {DANIEL.map(({ t, icon: Icon }) => (
            <div key={t} style={{ display: "flex", gap: 9, alignItems: "flex-start", fontSize: 13.5, lineHeight: 1.25 }}>
              <Icon size={17} strokeWidth={2} color={T.orange} style={{ flexShrink: 0, marginTop: 1 }} />
              {t}
            </div>
          ))}
        </div>
        <div style={{ margin: "auto 10px 10px", borderRadius: 10, background: "#FFF1E7", padding: "9px 11px", display: "flex", gap: 7, fontSize: 13, lineHeight: 1.3 }}>
          <Sparkles size={16} strokeWidth={2} color={T.orange} style={{ flexShrink: 0, marginTop: 1 }} />
          <span>
            <b style={{ color: T.deep }}>Opportunity:</b> identify his travel needs and recommend the no-FX-fee Mari Credit Card, subject to eligibility and consent
          </span>
        </div>
      </div>

      {/* the six questions, each with the data it needs: one table, so each connector meets a single edge */}
      <div className={sans} style={{ ...abs(xq, ry, rw, bodyH), ...card, background: T.white, border: "1px solid #EEE3DA", overflow: "hidden" }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: qw, height: "100%", background: "#FBF7F3" }} />
        {QUESTIONS.map((r, i) => (
          <div key={r.q} style={{ position: "absolute", left: 0, top: i * rh, width: "100%", height: rh, borderTop: i === 0 ? "none" : "1px solid #EEE3DA", boxSizing: "border-box", display: "flex", alignItems: "stretch" }}>
            <div style={{ width: qw, flexShrink: 0, padding: "0 10px 0 14px", display: "flex", alignItems: "center", gap: 9, boxSizing: "border-box" }}>
              <span className={serif} style={{ fontSize: 20, color: T.orange, width: 14, flexShrink: 0, lineHeight: 1 }}>{i + 1}</span>
              <span className={serif} style={{ fontSize: 15.5, lineHeight: 1.15 }}>{r.q}</span>
            </div>
            <div style={{ flex: 1, padding: "0 14px", display: "flex", flexDirection: "column", justifyContent: "center", gap: 3 }}>
              <div style={{ fontSize: 14, lineHeight: 1.25 }}>{r.d}</div>
              {r.dan ? (
                <div style={{ fontSize: 13, lineHeight: 1.2, color: T.deep }}>
                  <b>Daniel:</b> {r.dan}
                </div>
              ) : null}
            </div>
          </div>
        ))}
      </div>

      {/* the inventory: the deliverable that feeds Step 2 */}
      <div className={sans} style={{ ...abs(xi, ry, iw, bodyH), ...card, background: T.white, border: "1px solid #FFDCC7", padding: "16px 14px", display: "flex", flexDirection: "column", color: T.ink }}>
        <div className={serif} style={{ fontSize: 19, lineHeight: 1.1, whiteSpace: "nowrap" }}>Five internal domains</div>
        <div style={{ marginTop: 12, display: "flex", flexDirection: "column", gap: 10 }}>
          {DOMAINS5.map((d) => (
            <div key={d} style={{ display: "flex", alignItems: "center", gap: 9, fontSize: 14, lineHeight: 1.25 }}>
              <span style={{ width: 7, height: 7, borderRadius: 999, background: T.orange, flexShrink: 0 }} />
              {d}
            </div>
          ))}
        </div>
        <div style={{ marginTop: "auto", paddingTop: 12, borderTop: "1px solid #EEE3DA", display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ fontSize: 14, lineHeight: 1.3, display: "flex", gap: 9 }}>
            <span style={{ width: 7, height: 7, marginTop: 6, borderRadius: 999, border: `1.5px solid ${T.amber.edge}`, flexShrink: 0, boxSizing: "border-box" }} />
            <span><b style={{ color: T.amber.text }}>Shopee, conditional:</b> not needed for the initial use case</span>
          </div>
          <div style={{ fontSize: 14, lineHeight: 1.3, display: "flex", gap: 9 }}>
            <span style={{ width: 7, height: 7, marginTop: 6, borderRadius: 2, background: "#B3A69B", flexShrink: 0 }} />
            <span><b>Reference and external:</b> MCC and currency lists, product catalogue, Credit Bureau report</span>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ------------------------------------------------------------------ slide 9 · Step 2: gap assessment and acquisition */

/** Report Table 3, assumed current state: four availability categories, each with a status colour and an icon. */
const GAPS: { av: string; c: { text: string; bg: string; edge: string }; icon: LucideIcon; what: string; note: string }[] = [
  { av: "Available", c: T.green, icon: Database, what: "Customer, transaction and behavioural data", note: "Potentially fragmented across systems" },
  { av: "Partially available", c: T.amber, icon: PieChart, what: "Marketing consent, income and credit standing, reference data", note: "Potential coverage and control gaps" },
  { av: "Potential capability gaps", c: T.red, icon: Wrench, what: "Decision traceability, campaign measurement and DQ monitoring", note: "Capabilities to validate and build" },
  { av: "Conditional", c: { text: T.muted, bg: "#EFE9E4", edge: "#9A8F86" }, icon: Lock, what: "Shopee behavioural data", note: "Subject to permitted usage and sharing arrangements; not required initially" },
];

/** Report Table 4: the four acquisition methods, who fixes source defects, and the key control. */
const ACQ: { m: string; eg: string; who: string; how: string; logo: string; icon: LucideIcon; cond?: boolean }[] = [
  { m: "Collected", eg: "by MariBank", who: "Data owner, at source", how: "Entry validation, mandatory fields, maker-checker where needed", logo: "/slides/maribank-logo.png", icon: Building2 },
  { m: "Received", eg: "e.g. MyInfo, card schemes", who: "Provider, once escalated", how: "Validated on receipt; scheme releases monitored", logo: "/logos/myinfo.png", icon: ArrowLeftRight },
  { m: "Purchased", eg: "Credit Bureau Singapore", who: "Bureau, to contracted levels", how: "Quality requirements in the contract; Head of Credit Risk accountable", logo: "/logos/cbs.png", icon: ShoppingCart },
  { m: "Shared", eg: "Shopee, conditional", who: "Shopee, under the agreement", how: "Consent, sharing agreement and impact assessment; DPO confirms scope", logo: "/slides/shopee-logo.png", icon: Share2, cond: true },
];

export function S09(p: NewProps) {
  const gap = 18;
  const cw = (CW - 3 * gap) / 4;
  const colX = (i: number) => X0 + i * (cw + gap);
  const caps = { fontSize: 12, fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" as const, color: T.deep, whiteSpace: "nowrap" as const };
  const shadow = "0 1px 2px rgba(60,30,10,0.04), 0 8px 20px rgba(60,30,10,0.06)";
  const hy = TOP + 14; // section A heading
  const gy = hy + 30; // gap cards
  const gh = 164;
  const ky = gy + gh + 16; // the one connector
  const py = ky + 18; // its statement
  const ph = 30;
  const h2 = py + ph + 22; // section B heading
  const ay = h2 + 30; // acquisition cards
  const ah = 136;
  const mid = X0 + CW / 2;
  return (
    <Frame p={p}>
      {/* ---------- data and capability gap assessment ---------- */}
      <div className={sans} style={{ ...abs(X0, hy, CW, 20), display: "flex", alignItems: "baseline", gap: 14 }}>
        <span style={caps}>Data and capability gap assessment</span>
        <span style={{ fontSize: 13, fontStyle: "italic", color: T.muted }}>Indicative: based on assumptions to be validated with MariBank</span>
      </div>
      {GAPS.map((g, i) => {
        const Icon = g.icon;
        return (
          <div key={g.av} className={sans} style={{ ...abs(colX(i), gy, cw, gh), background: T.white, borderRadius: 14, border: "1px solid #EFE6DE", borderTop: `3px solid ${g.c.edge}`, boxShadow: shadow, boxSizing: "border-box", padding: "16px 18px", display: "flex", flexDirection: "column" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 34, height: 34, borderRadius: 10, background: g.c.bg, color: g.c.edge, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon size={18} strokeWidth={2} />
              </span>
              <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: g.c.text, lineHeight: 1.2 }}>{g.av}</span>
            </div>
            <div style={{ marginTop: 12, minHeight: 39, fontSize: 15, fontWeight: 700, lineHeight: 1.28, color: T.ink }}>{g.what}</div>
            <div style={{ marginTop: 10, fontSize: 13.5, lineHeight: 1.3, color: T.muted }}>{g.note}</div>
          </div>
        );
      })}

      {/* ---------- one connector: availability informs sourcing (no one-to-one arrows) ---------- */}
      <svg aria-hidden style={{ ...abs(0, 0, 1280, 720), pointerEvents: "none" }} viewBox="0 0 1280 720">
        <g fill="none" stroke="#FFB98F" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
          <path d={`M ${X0 + 24} ${ky - 6} Q ${X0 + 24} ${ky} ${X0 + 32} ${ky} H ${mid - 8} Q ${mid} ${ky} ${mid} ${ky + 7} Q ${mid} ${ky} ${mid + 8} ${ky} H ${X0 + CW - 32} Q ${X0 + CW - 24} ${ky} ${X0 + CW - 24} ${ky - 6}`} />
          <path d={`M ${mid} ${ky + 7} V ${py}`} />
          <path d={`M ${mid} ${py + ph} V ${h2 - 4}`} />
          <path d={`M ${mid - 4} ${h2 - 8} L ${mid} ${h2 - 4} L ${mid + 4} ${h2 - 8}`} />
        </g>
      </svg>
      <div className={sans} style={{ ...abs(mid - 330, py, 660, ph), borderRadius: 999, background: T.peach, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14.5, color: T.deep, whiteSpace: "nowrap" }}>
        <span className={serif} style={{ fontSize: 16.5, fontStyle: "italic" }}>Understanding data availability informs how the required data is sourced and managed</span>
      </div>

      {/* ---------- data acquisition methods and source accountability ---------- */}
      <div className={sans} style={{ ...abs(X0, h2, CW, 20), ...caps, textAlign: "center" }}>Data acquisition methods and source accountability</div>
      {ACQ.map((a, i) => {
        const Icon = a.icon;
        return (
          <div key={a.m} className={sans} style={{ ...abs(colX(i), ay, cw, ah), background: T.white, borderRadius: 14, border: `1px solid ${a.cond ? "#F2DDB0" : "#EFE6DE"}`, boxShadow: shadow, boxSizing: "border-box", overflow: "hidden", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "12px 16px 10px", display: "flex", alignItems: "center", gap: 10 }}>
              <Icon size={20} strokeWidth={1.9} color={T.orange} style={{ flexShrink: 0 }} />
              <div style={{ minWidth: 0 }}>
                <div className={serif} style={{ fontSize: 19, lineHeight: 1.05, color: T.ink }}>{a.m}</div>
                <div style={{ marginTop: 2, fontSize: 12, lineHeight: 1.2, color: a.cond ? T.amber.text : T.muted }}>{a.eg}</div>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.logo} alt="" style={{ marginLeft: "auto", height: 20, width: 56, objectFit: "contain", objectPosition: "right center", flexShrink: 0 }} />
            </div>
            <div style={{ flex: 1, background: "#FFF6F0", borderTop: "1px solid #F8E6DA", padding: "12px 16px", display: "flex", flexDirection: "column", justifyContent: "flex-start" }}>
              <div style={{ fontSize: 14.5, fontWeight: 700, lineHeight: 1.2, color: T.deep }}>{a.who}</div>
              <div style={{ marginTop: 3, fontSize: 13.5, lineHeight: 1.3, color: T.ink }}>{a.how}</div>
            </div>
          </div>
        );
      })}
    </Frame>
  );
}


"use client";

import type { CSSProperties, ReactNode } from "react";
import { UserRound } from "lucide-react";
import { At, Caps, SceneSlide, pt } from "./frame";
import { SCENE_META } from "./meta";
import { ECOSYSTEM_SCENE as E } from "@/data/scenarios";

/**
 * 01 Context: MariBank inside the Sea ecosystem. Left, the diagram (px on the 1280 x 720 slide);
 * right, what ecosystem banking means; bottom, peers across Asia and the takeaway.
 * Nodes come in one by one, then the links. `run` remounts it so R replays.
 */

// diagram geometry, px
const SEA = { x: 289, y: 176, w: 170, h: 38 };
const BUS_Y = 231;
const SHOPEE = { x: 58, y: 248, w: 170, h: 62 };
const MONEE = { x: 289, y: 248, w: 170, h: 62 };
const BANK = { x: 505, y: 242, w: 186, h: 74 };
const CUST = { cx: 374, cy: 474, r: 24 };
const ARROW_Y = 352; // Shopee → MariBank
const BOUNDARY_Y = 398; // dashed line
const CUST_Y = CUST.cy; // the two arrows into the customer

const delay = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });

export function EcosystemScene() {
  const m = SCENE_META.ecosystem;
  const shopeeB = SHOPEE.y + SHOPEE.h;
  const bankB = BANK.y + BANK.h;
  return (
    <SceneSlide num={m.num} label={m.label} title={m.title} page={m.page}>
      {/* --- links (drawn first, under the nodes) --- */}
      <svg className="pointer-events-none absolute left-0 top-0" width={1280} height={720}>
        <defs>
          <marker id="eco-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#FF6100" />
          </marker>
          <marker id="eco-arrow-ink" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#2B2420" />
          </marker>
        </defs>
        {/* ownership: Sea → the three companies */}
        <g className="fade-in" style={delay(150)} stroke="#B9ADA4" strokeWidth={1.2} fill="none">
          <path d={`M ${SEA.x + SEA.w / 2} ${SEA.y + SEA.h} V ${BUS_Y}`} />
          <path d={`M ${SHOPEE.x + SHOPEE.w / 2} ${BUS_Y} H ${BANK.x + BANK.w / 2}`} />
          <path d={`M ${SHOPEE.x + SHOPEE.w / 2} ${BUS_Y} V ${SHOPEE.y}`} />
          <path d={`M ${MONEE.x + MONEE.w / 2} ${BUS_Y} V ${MONEE.y}`} />
          <path d={`M ${BANK.x + BANK.w / 2} ${BUS_Y} V ${BANK.y}`} />
        </g>
        {/* Shopee → MariBank: discovery */}
        <path
          className="fade-in"
          style={delay(1400)}
          d={`M 190 ${shopeeB} V ${ARROW_Y} H 560 V ${bankB + 2}`}
          fill="none"
          stroke="#FF6100"
          strokeWidth={1.8}
          markerEnd="url(#eco-arrow)"
        />
        {/* the boundary between the two companies */}
        <path
          className="fade-in"
          style={delay(1800)}
          d={`M 125 ${shopeeB} V ${BOUNDARY_Y} H 630 V ${bankB}`}
          fill="none"
          stroke="#FF6100"
          strokeWidth={1.5}
          strokeDasharray="6 5"
        />
        {/* Shopee → Customer, MariBank → Customer */}
        <path
          className="fade-in"
          style={delay(1600)}
          d={`M 82 ${shopeeB} V ${CUST_Y} H ${CUST.cx - CUST.r - 4}`}
          fill="none"
          stroke="#2B2420"
          strokeWidth={1.5}
          markerEnd="url(#eco-arrow-ink)"
        />
        <path
          className="fade-in"
          style={delay(1600)}
          d={`M 668 ${bankB} V ${CUST_Y} H ${CUST.cx + CUST.r + 4}`}
          fill="none"
          stroke="#FF6100"
          strokeWidth={1.8}
          markerEnd="url(#eco-arrow)"
        />
      </svg>

      {/* --- link labels --- */}
      <Label x={200} y={ARROW_Y - 22} w={348} ms={1400} className="text-center font-bold text-orange">
        {E.links.shopeeToBank}
      </Label>
      <Label x={150} y={BOUNDARY_Y + 6} w={448} ms={1800} className="text-center italic text-orange">
        {E.links.boundary}
      </Label>
      <Label x={92} y={CUST_Y - 22} w={226} ms={1600} className="text-center text-ink">
        {E.links.shopeeToCustomer}
      </Label>
      <Label x={428} y={CUST_Y - 22} w={236} ms={1600} className="text-center font-bold text-orange">
        {E.links.bankToCustomer}
      </Label>

      {/* --- nodes --- */}
      <Node box={SEA} ms={0} className="bg-ink text-white">
        <b style={{ fontSize: pt(12) }}>{E.parent}</b>
      </Node>
      <Node box={SHOPEE} ms={350} className="bg-peach text-ink">
        <b style={{ fontSize: pt(12.5) }}>{E.nodes.shopee.name}</b>
        <span style={{ fontSize: pt(10) }}>{E.nodes.shopee.role}</span>
      </Node>
      <Node box={MONEE} ms={600} className="bg-peach text-ink">
        <b style={{ fontSize: pt(12.5) }}>{E.nodes.monee.name}</b>
        <span style={{ fontSize: pt(10) }}>{E.nodes.monee.role}</span>
      </Node>
      <Node box={BANK} ms={850} className="bg-orange text-white" style={{ boxShadow: "0 6px 16px rgba(255,97,0,0.25)" }}>
        <b style={{ fontSize: pt(15) }}>{E.nodes.maribank.name}</b>
        <span style={{ fontSize: pt(10.5) }}>{E.nodes.maribank.role}</span>
      </Node>
      <div
        className="rise-in absolute flex flex-col items-center font-sans"
        style={{ left: CUST.cx - 50, top: CUST.cy - CUST.r, width: 100, ...delay(1100) }}
      >
        <div className="flex items-center justify-center rounded-full border-[1.5px] border-ink bg-white" style={{ width: CUST.r * 2, height: CUST.r * 2 }}>
          <UserRound size={24} strokeWidth={1.75} className="text-ink" />
        </div>
        <b className="mt-[3px] text-ink" style={{ fontSize: pt(11) }}>
          {E.nodes.customer.name}
        </b>
      </div>

      {/* --- right: what ecosystem banking means --- */}
      <At x={7.45} y={1.86} w={5.25}>
        <Caps className="fade-in" >{E.meaningLabel}</Caps>
      </At>
      <At x={7.45} y={2.2} w={5.25} h={3.27} className="flex flex-col gap-[9px]">
        {E.meaning.map((c, i) => (
          <div key={c.title} className="rise-in flex flex-1 items-center gap-[16px] rounded-[8px] bg-cream px-[18px]" style={delay(500 + i * 250)}>
            <span className="w-[24px] shrink-0 font-serif leading-[1.15] text-orange" style={{ fontSize: pt(28) }}>
              {i + 1}
            </span>
            <div className="font-sans">
              <div className="font-bold text-ink" style={{ fontSize: pt(13.5) }}>
                {c.title}
              </div>
              <div className="mt-[2px] text-pretty leading-snug text-ink" style={{ fontSize: pt(12) }}>
                {c.text}
              </div>
            </div>
          </div>
        ))}
      </At>

      {/* --- bottom: peers, then the takeaway --- */}
      <At x={0.6} y={5.64} w={12.1} h={0.48} className="fade-in flex items-center gap-[10px] rounded-[8px] bg-cream px-[16px]" style={delay(2100)}>
        <Caps className="shrink-0 whitespace-nowrap !text-[12px]">{E.peersLabel}</Caps>
        <div className="flex flex-1 items-center gap-[10px]">
          {E.peers.map((p) => (
            <span key={p} className="whitespace-nowrap rounded-full border border-line bg-white px-[9px] py-[2px] font-sans text-ink" style={{ fontSize: pt(10) }}>
              {p}
            </span>
          ))}
        </div>
      </At>
      <At x={0.6} y={6.22} w={12.1} h={0.6} className="fade-in flex items-center rounded-[8px] bg-orange px-[19px]" style={delay(2300)}>
        <span className="font-serif italic text-white" style={{ fontSize: pt(16) }}>
          {E.takeaway}
        </span>
      </At>
    </SceneSlide>
  );
}

function Node({ box, ms, className, style, children }: { box: { x: number; y: number; w: number; h: number }; ms: number; className: string; style?: CSSProperties; children: ReactNode }) {
  return (
    <div
      className={`rise-in absolute flex flex-col items-center justify-center rounded-[8px] px-[10px] text-center font-sans leading-tight ${className}`}
      style={{ left: box.x, top: box.y, width: box.w, height: box.h, ...delay(ms), ...style }}
    >
      {children}
    </div>
  );
}

function Label({ x, y, w, ms, className, children }: { x: number; y: number; w: number; ms: number; className: string; children: ReactNode }) {
  return (
    <div className={`fade-in absolute font-sans leading-tight ${className}`} style={{ left: x, top: y, width: w, fontSize: pt(9.5), ...delay(ms) }}>
      {children}
    </div>
  );
}

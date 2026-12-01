/**
 * Slide primitives. The canvas is 1280 x 720 CSS px = 13.333" x 7.5" (the deck's size),
 * so 1 inch = 96 px and 1 pt = 4/3 px. Positions are written in inches, copied from the .pptx XML.
 */
import type { CSSProperties, ReactNode } from "react";

export const SLIDE_W = 1280;
export const SLIDE_H = 720;
export const inch = (n: number) => n * 96;
export const pt = (n: number) => (n * 4) / 3;
/** Corner radius used on every card in the deck (0.08"). */
export const RADIUS = inch(0.08);

export function Box({
  x,
  y,
  w,
  h,
  children,
  className = "",
  style,
  anchor = "t",
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  anchor?: "t" | "ctr";
}) {
  return (
    <div
      className={`absolute ${anchor === "ctr" ? "flex flex-col justify-center" : ""} ${className}`}
      style={{ left: inch(x), top: inch(y), width: inch(w), height: inch(h), lineHeight: 1.2, ...style }}
    >
      {children}
    </div>
  );
}

/** Text in points, line height close to PowerPoint's single spacing. */
export function T({
  size,
  serif,
  bold,
  italic,
  color = "#2B2420",
  spc,
  className = "",
  children,
  style,
}: {
  size: number;
  serif?: boolean;
  bold?: boolean;
  italic?: boolean;
  color?: string;
  spc?: number; // PowerPoint character spacing in hundredths of a point
  className?: string;
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <span
      className={`${serif ? "font-serif" : "font-sans"} ${className}`}
      style={{
        fontSize: pt(size),
        fontWeight: bold ? 700 : 400,
        fontStyle: italic ? "italic" : "normal",
        color,
        letterSpacing: spc ? pt(spc / 100) : undefined,
        lineHeight: 1.2,
        ...style,
      }}
    >
      {children}
    </span>
  );
}

export function Slide({ children, page }: { children: ReactNode; page: number }) {
  return (
    <div className="relative overflow-hidden bg-white text-ink" style={{ width: SLIDE_W, height: SLIDE_H, lineHeight: 1.2 }}>
      {children}
      <Box x={0.6} y={7.05} w={7.0} h={0.3} anchor="ctr">
        <T size={10} color="#6F665F" className="whitespace-pre">
          {"Banking on good data  ·  Group G  ·  ACCT673"}
        </T>
      </Box>
      <Box x={12.2} y={7.05} w={0.6} h={0.3} anchor="ctr" className="text-right">
        <T size={10} color="#6F665F">
          {page}
        </T>
      </Box>
    </div>
  );
}

/** "02  Our innovation" + one-line takeaway title. */
export function Header({ num, label, title }: { num: string; label: string; title: string }) {
  return (
    <>
      <Box x={0.6} y={0.32} w={9.0} h={0.36}>
        <T size={18} serif color="#FF6100" className="whitespace-pre">
          {`${num}  `}
        </T>
        <T size={12} bold color="#FF6100">
          {label}
        </T>
      </Box>
      <Box x={0.6} y={0.72} w={12.1} h={1.05}>
        <T size={28} serif style={{ lineHeight: 1.17, display: "block" }}>
          {title}
        </T>
      </Box>
    </>
  );
}

export function Label({ children, spc = 100, center }: { children: ReactNode; spc?: number; center?: boolean }) {
  return (
    <T size={11} bold color="#FF6100" spc={spc} className={`block uppercase ${center ? "text-center" : ""}`}>
      {children}
    </T>
  );
}

/** Bullet list matching the deck: hanging bullet at 0.1667", spacing after in points. */
export function Bullets({ items, size = 11.5, after = 2, color = "#2B2420" }: { items: ReactNode[]; size?: number; after?: number; color?: string }) {
  return (
    <ul>
      {items.map((it, i) => (
        <li key={i} className="relative" style={{ paddingLeft: inch(0.1667), marginBottom: pt(after) }}>
          <span className="absolute left-0" style={{ fontSize: pt(size), lineHeight: 1.2, color }}>
            •
          </span>
          <T size={size} color={color}>
            {it}
          </T>
        </li>
      ))}
    </ul>
  );
}

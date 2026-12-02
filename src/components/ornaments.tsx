import Image from "next/image";
import appIcon from "@/assets/brand/app-icon.png";
type Point = [number, number];
const LEAF = "M0 0 C 5 -6.5, 15 -7.5, 22 0 C 15 7, 5 6, 0 0 Z";
const GREENS = ["#6f8d4e", "#7f9c5c", "#8fab6a", "#5f7e44", "#9cb777"];
function seeded(seed: number) { let s = seed; return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
function point(p0: Point, p1: Point, p2: Point, p3: Point, t: number) {
  const u = 1 - t;
  const x = u ** 3 * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t ** 3 * p3[0];
  const y = u ** 3 * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t ** 3 * p3[1];
  const dx = 3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]);
  const dy = 3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1]);
  return { x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100, angle: Math.atan2(dy, dx) * 180 / Math.PI };
}
export function HangingVines({ flip = false, className = "" }: { flip?: boolean; className?: string }) {
  const rand = seeded(7);
  const strands = [
    { pts: [[-4, -6], [70, 20], [118, 110], [150, 232]] as [Point, Point, Point, Point], leaves: 14, size: 1.55 },
    { pts: [[-6, 26], [34, 70], [52, 190], [44, 330]] as [Point, Point, Point, Point], leaves: 15, size: 1.45 },
    { pts: [[30, -8], [110, 4], [184, 40], [228, 112]] as [Point, Point, Point, Point], leaves: 11, size: 1.3 },
  ];
  return <svg aria-hidden="true" viewBox="0 0 260 360" className={className} fill="none"><g transform={flip ? "translate(260 0) scale(-1 1)" : undefined}>{strands.map((strand, index) => <g key={index}><path d={`M${strand.pts[0].join(" ")} C${strand.pts[1].join(" ")} ${strand.pts[2].join(" ")} ${strand.pts[3].join(" ")}`} stroke="#6a8548" strokeWidth="1.6" strokeLinecap="round" opacity=".9" />{Array.from({ length: strand.leaves }, (_, i) => { const t = .06 + i / (strand.leaves - 1) * .94; const p = point(...strand.pts, t); const side = i % 2 ? 1 : -1; const angle = p.angle + side * (48 + rand() * 18); const scale = strand.size * (1 - t * .35) * (.9 + rand() * .35); const color = GREENS[Math.floor(rand() * GREENS.length)]; const opacity = .82 + rand() * .18; return <g key={i} transform={`translate(${p.x} ${p.y}) rotate(${angle}) scale(${scale})`} opacity={opacity}><path d={LEAF} fill={color} /><path d="M1.5 0 Q 11 -0.8, 20 0" stroke="#f4efdc" strokeOpacity=".45" strokeWidth=".6" /></g>; })}</g>)}</g></svg>;
}
export function Dunes({ className = "" }: { className?: string }) {
  const layers = [[62, 20, 170, .5, "#f0dfc6", .75], [100, 22, 210, 2.1, "#ead2b2", .85], [136, 14, 260, 4, "#e3c6a0", .85]] as const;
  return <svg aria-hidden="true" viewBox="0 0 1440 160" preserveAspectRatio="none" className={className}>{layers.map(([base, amp, freq, phase, fill, opacity]) => { const path = Array.from({ length: 61 }, (_, i) => { const x = i * 24; const y = base - amp * (.6 * Math.sin(x / freq + phase) + .4 * Math.sin(x / (freq * .43) + phase * 1.7)); return `${i ? "L" : "M"}${x} ${y.toFixed(2)}`; }).join(" "); return <path key={base} d={`${path} L1440 160 L0 160 Z`} fill={fill} opacity={opacity} />; })}</svg>;
}
export function DesertPalm({ className = "" }: { className?: string }) {
  const fronds: [number, number][] = [[-200, 36], [-165, 42], [-135, 46], [-105, 38], [-70, 42], [-35, 44], [-5, 36]];
  return <svg aria-hidden="true" viewBox="-50 -100 110 104" fill="currentColor" className={className}><path d="M-2.5 2 Q 1 -40 5.5 -78 L 8.5 -78 Q 5 -40 2.5 2 Z" />{fronds.map(([deg, len]) => { const a = deg * Math.PI / 180; const ex = 7 + Math.cos(a) * len; const ey = -78 + Math.sin(a) * len + 14; const mx = 7 + Math.cos(a) * len * .5; const my = -78 + Math.sin(a) * len * .5; return <path key={deg} d={`M7 -78 Q ${mx} ${my - 8} ${ex} ${ey} Q ${mx} ${my - 1} 7 -75.5 Z`} />; })}</svg>;
}
export function AppMark({ className = "" }: { className?: string }) { return <span aria-hidden="true" className={`relative grid place-items-center overflow-hidden rounded-[22%] bg-forest-600 shadow-[0_18px_40px_-18px_rgba(74,46,28,0.4)] ${className}`}><Image src={appIcon} alt="" fill sizes="(max-width: 768px) 96px, 112px" className="object-cover" /></span>; }
export function Star({ className = "", style }: { className?: string; style?: React.CSSProperties }) { return <svg aria-hidden="true" viewBox="0 0 24 24" className={className} style={style} fill="currentColor"><path d="M12 0C13 8 16 11 24 12 16 13 13 16 12 24 11 16 8 13 0 12 8 11 11 8 12 0Z" /></svg>; }

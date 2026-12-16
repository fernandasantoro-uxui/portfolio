import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Ilustrações do portfólio: composições de linhas e formas chapadas.
 * Paleta em contraste: laranja, rosa e verde.
 * As cores vêm das variáveis de src/styles.css.
 */

const INK = "var(--ink)";

/* ----------------------------------------------------------
   Peças básicas
   ---------------------------------------------------------- */

/** Linha vertical levemente irregular, como traçada à mão. */
function handLineV(x: number, y1: number, y2: number, seed: number, amp = 3) {
  const seg = 4;
  const step = (y2 - y1) / seg;
  let d = `M${x} ${y1}`;
  for (let i = 0; i < seg; i++) {
    const a = Math.sin(seed * 1.7 + i * 2.3) * amp;
    const b = Math.cos(seed * 2.1 + i * 1.9) * amp;
    d += ` C${(x + a).toFixed(1)} ${(y1 + step * i + step / 3).toFixed(1)} ${(x + b).toFixed(1)} ${(y1 + step * i + (2 * step) / 3).toFixed(1)} ${x} ${(y1 + step * (i + 1)).toFixed(1)}`;
  }
  return d;
}

/** Linha ondulada horizontal. */
function waveH(x1: number, x2: number, y: number, amp: number, len: number) {
  let d = `M${x1} ${y}`;
  for (let x = x1, i = 0; x < x2; x += len, i++) {
    const dir = i % 2 ? 1 : -1;
    d += ` q${len / 2} ${amp * dir} ${len} 0`;
  }
  return d;
}

type Props = { className?: string };

function Art({
  className,
  viewBox,
  bg,
  children,
}: Props & { viewBox: string; bg?: string; children: ReactNode }) {
  return (
    <svg viewBox={viewBox} preserveAspectRatio="xMidYMid slice" className={cn("shape", className)} aria-hidden="true">
      {bg && <rect width="100%" height="100%" fill={bg} />}
      {children}
    </svg>
  );
}

const line = { stroke: INK, fill: "none", strokeLinecap: "round" as const };

/* ----------------------------------------------------------
   Composições
   ---------------------------------------------------------- */

/** Hero: listras traçadas à mão, um sol laranja e ondas. */
export function HeroArt({ className }: Props) {
  return (
    <Art className={className} viewBox="0 0 400 480" bg="var(--pink)">
      <g {...line} stroke="var(--green)" strokeWidth="8">
        {Array.from({ length: 9 }).map((_, i) => (
          <path key={i} d={handLineV(44 + i * 22, 40, 440, i)} />
        ))}
      </g>
      <circle cx="262" cy="190" r="104" fill="var(--orange)" className="drift" />
      <g {...line} stroke="var(--green)" strokeWidth="5">
        <path d={waveH(196, 372, 352, 14, 22)} />
        <path d={waveH(196, 372, 378, 14, 22)} />
        <path d={waveH(196, 372, 404, 14, 22)} />
      </g>
      <circle cx="334" cy="446" r="18" fill="var(--orange)" />
    </Art>
  );
}

/** Sobre: pequena composição de ondas com um círculo rosa. */
export function AboutArt({ className }: Props) {
  return (
    <Art className={className} viewBox="0 0 200 120">
      <circle cx="56" cy="60" r="44" fill="var(--pink)" />
      <circle cx="36" cy="92" r="10" fill="var(--orange)" />
      <g {...line} stroke="var(--green)" strokeWidth="4">
        <path d={waveH(70, 192, 36, 10, 16)} />
        <path d={waveH(70, 192, 60, 10, 16)} />
        <path d={waveH(70, 192, 84, 10, 16)} />
      </g>
    </Art>
  );
}

/** Contato: arcos concêntricos em linha clara com um ponto amarelo. */
export function ContactArt({ className }: Props) {
  return (
    <Art className={className} viewBox="0 0 300 300">
      <g stroke="var(--pink)" strokeWidth="6" fill="none">
        {[60, 90, 120, 150, 180, 210, 240].map((r) => (
          <path key={r} d={`M${300 - r} 300 A${r} ${r} 0 0 1 300 ${300 - r}`} />
        ))}
      </g>
      <circle cx="300" cy="300" r="34" fill="var(--orange)" />
      <circle cx="92" cy="74" r="18" fill="var(--orange)" />
    </Art>
  );
}

/** Experiência: degraus em linha com um ponto amarelo no topo. */
export function ExperienceArt({ className }: Props) {
  return (
    <Art className={className} viewBox="0 0 320 220" bg="var(--pink)">
      <path d="M40 190 H100 V150 H160 V110 H220 V70 H280" {...line} stroke="var(--green)" strokeWidth="7" strokeLinejoin="round" />
      <circle cx="268" cy="40" r="20" fill="var(--orange)" />
      <g fill="var(--green)">
        <circle cx="100" cy="150" r="5" />
        <circle cx="160" cy="110" r="5" />
        <circle cx="220" cy="70" r="5" />
      </g>
    </Art>
  );
}

/* ---------- Capas de projeto ---------- */

function StripesCover({ className }: Props) {
  return (
    <Art className={className} viewBox="0 0 320 220" bg="var(--pink)">
      <g {...line} stroke="var(--green)" strokeWidth="6">
        {Array.from({ length: 10 }).map((_, i) => (
          <path key={i} d={handLineV(28 + i * 20, 24, 196, i + 3)} />
        ))}
      </g>
      <circle cx="232" cy="110" r="62" fill="var(--orange)" />
    </Art>
  );
}

function WavesCover({ className }: Props) {
  return (
    <Art className={className} viewBox="0 0 320 220" bg="var(--green)">
      <g {...line} stroke="var(--pink)" strokeWidth="4">
        {[36, 60, 84, 108, 132].map((y) => (
          <path key={y} d={waveH(20, 300, y, 12, 20)} />
        ))}
      </g>
      <path d="M90 220 a70 70 0 0 1 140 0 Z" fill="var(--orange)" />
    </Art>
  );
}

function DotsCover({ className }: Props) {
  const dots = [];
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 7; c++) {
      const hl = r === 1 && c === 4;
      dots.push(
        <circle
          key={`${r}-${c}`}
          cx={46 + c * 38}
          cy={44 + r * 44}
          r={hl ? 17 : 11}
          fill={hl ? "var(--green)" : "var(--pink)"}
        />,
      );
    }
  }
  return (
    <Art className={className} viewBox="0 0 320 220" bg="var(--orange)">
      {dots}
    </Art>
  );
}

function ArcsCover({ className }: Props) {
  return (
    <Art className={className} viewBox="0 0 320 220" bg="var(--pink)">
      <g {...line} stroke="var(--green)" strokeWidth="6">
        {[30, 54, 78, 102, 126, 150].map((r) => (
          <path key={r} d={`M${120 - r} 220 A${r} ${r} 0 0 1 ${120 + r} 220`} />
        ))}
      </g>
      <circle cx="252" cy="66" r="30" fill="var(--orange)" />
    </Art>
  );
}

export type SceneName = "stripes" | "waves" | "dots" | "arcs";

export function ProjectScene({ name, className }: { name: SceneName; className?: string }) {
  switch (name) {
    case "stripes":
      return <StripesCover className={className} />;
    case "waves":
      return <WavesCover className={className} />;
    case "dots":
      return <DotsCover className={className} />;
    case "arcs":
      return <ArcsCover className={className} />;
  }
}

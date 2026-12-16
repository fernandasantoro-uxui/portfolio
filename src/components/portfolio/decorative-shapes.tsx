import { cn } from "@/lib/utils";

/**
 * Ilustrações em formas chapadas, inspiradas na estampa escandinava:
 * flores grandes, listras feitas à mão e círculos irregulares.
 * Todas usam as variáveis de cor de src/styles.css.
 */

type ShapeProps = { className?: string };

/** Pétalas formadas por círculos ao redor de um miolo — dá o contorno ondulado. */
function petals(cx: number, cy: number, r: number, count: number, petalR: number, jitter = 0) {
  return Array.from({ length: count }).map((_, i) => {
    const a = (i / count) * Math.PI * 2 + 0.3;
    const wobble = jitter ? Math.sin(i * 2.7) * jitter : 0;
    return (
      <circle
        key={i}
        cx={cx + Math.cos(a) * r}
        cy={cy + Math.sin(a) * r}
        r={petalR + wobble}
      />
    );
  });
}

/** Flor grande — elemento principal da identidade. */
export function Bloom({ className }: ShapeProps) {
  return (
    <svg viewBox="0 0 200 200" className={cn("shape", className)} aria-hidden="true">
      <g fill="var(--bloom-petal, var(--paper))">
        {petals(100, 100, 52, 7, 40, 4)}
        <circle cx="100" cy="100" r="56" />
      </g>
      <g fill="var(--bloom-core, var(--orange))">
        {petals(100, 100, 20, 9, 11)}
        <circle cx="100" cy="100" r="22" />
      </g>
      <ellipse cx="100" cy="100" rx="8" ry="11" fill="var(--bloom-dot, var(--stone))" transform="rotate(-20 100 100)" />
    </svg>
  );
}

/** Listras verticais com contorno levemente irregular, como pintadas à mão. */
export function Stripes({ className }: ShapeProps) {
  const stripes = Array.from({ length: 11 }).map((_, i) => {
    const x = i * 20 + 3;
    const w = 11 + Math.sin(i * 1.9) * 1.5;
    const d = `M${x} -5 C${x + 2} 60 ${x - 2} 140 ${x + 1} 205 L${x + w} 205 C${x + w - 2} 130 ${x + w + 2} 70 ${x + w - 1} -5 Z`;
    return <path key={i} d={d} />;
  });
  return (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" className={cn("shape", className)} aria-hidden="true">
      <rect width="200" height="200" fill="var(--pink)" />
      <g fill="var(--teal)">{stripes}</g>
    </svg>
  );
}

/** Círculos grandes e levemente facetados. */
export function Dots({ className }: ShapeProps) {
  const dots = [];
  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 3; col++) {
      const cx = col * 76 + (row % 2 ? 38 : 0) + 10;
      const cy = row * 72 + 30;
      const pts = Array.from({ length: 11 })
        .map((_, k) => {
          const a = (k / 11) * Math.PI * 2;
          const r = 32 + Math.sin(k * 3 + row + col) * 1.8;
          return `${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`;
        })
        .join(" ");
      dots.push(<polygon key={`${row}-${col}`} points={pts} />);
    }
  }
  return (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" className={cn("shape", className)} aria-hidden="true">
      <rect width="200" height="200" fill="var(--orange)" />
      <g fill="var(--pink)">{dots}</g>
    </svg>
  );
}

/** Campo de flores pequenas. */
export function Meadow({ className }: ShapeProps) {
  const flowers = [
    [30, 28, 1], [110, 18, 0.9], [175, 52, 1.05], [62, 96, 1.1], [145, 118, 0.95],
    [18, 160, 0.9], [96, 175, 1], [185, 190, 0.85],
  ] as const;
  return (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" className={cn("shape", className)} aria-hidden="true">
      <rect width="200" height="200" fill="var(--paper)" />
      <g stroke="var(--coral)" strokeWidth="4" fill="none" strokeLinecap="round">
        <path d="M62 120 C70 150 64 170 72 200" />
        <path d="M145 140 C150 165 140 180 150 205" />
        <path d="M30 50 C24 80 34 100 26 130" />
      </g>
      {flowers.map(([x, y, s], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
          <g fill="var(--yellow)">{petals(0, 0, 17, 6, 14)}<circle r="18" /></g>
          <circle r="9" fill="var(--paper)" />
          <ellipse rx="4" ry="5.5" fill="var(--coral)" />
        </g>
      ))}
    </svg>
  );
}

/** Flor grande sobre fundo verde, com caule. */
export function BloomTile({ className }: ShapeProps) {
  return (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice" className={cn("shape", className)} aria-hidden="true">
      <rect width="200" height="200" fill="var(--green)" />
      <path d="M92 120 C80 160 96 180 88 210" stroke="var(--stone)" strokeWidth="9" fill="none" strokeLinecap="round" />
      <g transform="translate(-6 -8) scale(1.05)">
        <g fill="var(--paper)">{petals(100, 90, 52, 7, 40, 4)}<circle cx="100" cy="90" r="56" /></g>
        <g fill="var(--orange)">{petals(100, 90, 20, 9, 11)}<circle cx="100" cy="90" r="22" /></g>
        <ellipse cx="100" cy="90" rx="8" ry="11" fill="var(--stone)" transform="rotate(-20 100 90)" />
      </g>
    </svg>
  );
}

export type PatternName = "bloom" | "stripes" | "dots" | "meadow";

export function Pattern({ name, className }: { name: PatternName; className?: string }) {
  switch (name) {
    case "bloom":
      return <BloomTile className={className} />;
    case "stripes":
      return <Stripes className={className} />;
    case "dots":
      return <Dots className={className} />;
    case "meadow":
      return <Meadow className={className} />;
  }
}

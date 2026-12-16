import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Ilustrações do portfólio, todas com a mesma personagem: a "Semente",
 * uma figura laranja com um broto na cabeça, em formas chapadas.
 * As cores vêm das variáveis de src/styles.css.
 */

export type BuddyPose = "wave" | "point" | "lift" | "magnify";

type BuddyProps = {
  pose?: BuddyPose;
  /** Posição dos pés da personagem dentro do SVG pai */
  x?: number;
  y?: number;
  scale?: number;
  flip?: boolean;
};

const INK = "var(--ink)";
const arm = { stroke: INK, strokeWidth: 5, fill: "none", strokeLinecap: "round" as const };

/** A personagem. Desenhada com os pés em (0,0); altura ≈ 170. */
export function Buddy({ pose = "wave", x = 0, y = 0, scale = 1, flip = false }: BuddyProps) {
  const arms: Record<BuddyPose, ReactNode> = {
    wave: (
      <>
        <path d="M-46 -70 Q-62 -54 -64 -36" {...arm} />
        <circle cx="-64" cy="-34" r="6" fill={INK} />
        <g className="buddy-wave">
          <path d="M46 -72 Q66 -90 70 -116" {...arm} />
          <circle cx="70" cy="-118" r="6" fill={INK} />
        </g>
        <g stroke={INK} strokeWidth="3" strokeLinecap="round">
          <path d="M84 -126 l8 -6" />
          <path d="M86 -112 l10 0" />
        </g>
      </>
    ),
    point: (
      <>
        <path d="M-46 -70 Q-62 -54 -64 -36" {...arm} />
        <circle cx="-64" cy="-34" r="6" fill={INK} />
        <path d="M46 -72 Q70 -78 92 -92" {...arm} />
        <circle cx="94" cy="-93" r="6" fill={INK} />
      </>
    ),
    lift: (
      <>
        <path d="M-46 -74 Q-64 -100 -50 -126" {...arm} />
        <circle cx="-50" cy="-128" r="6" fill={INK} />
        <path d="M46 -74 Q64 -100 50 -126" {...arm} />
        <circle cx="50" cy="-128" r="6" fill={INK} />
      </>
    ),
    magnify: (
      <>
        <path d="M-46 -70 Q-62 -54 -64 -36" {...arm} />
        <circle cx="-64" cy="-34" r="6" fill={INK} />
        <path d="M46 -70 Q68 -66 78 -86" {...arm} />
        <path d="M79 -88 L90 -104" stroke={INK} strokeWidth="7" strokeLinecap="round" />
        <circle cx="99" cy="-117" r="16" fill="var(--paper)" fillOpacity="0.55" stroke={INK} strokeWidth="5" />
        <circle cx="78" cy="-88" r="6" fill={INK} />
      </>
    ),
  };

  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`} className="buddy">
      {/* pernas e pés */}
      <g stroke={INK} strokeWidth="5" strokeLinecap="round">
        <path d="M-16 -34 L-18 -6" />
        <path d="M16 -34 L18 -6" />
      </g>
      <ellipse cx="-23" cy="-3" rx="11" ry="5" fill={INK} />
      <ellipse cx="23" cy="-3" rx="11" ry="5" fill={INK} />

      {/* broto */}
      <path d="M0 -138 Q2 -152 6 -160" stroke="var(--leaf, var(--green))" strokeWidth="4" fill="none" strokeLinecap="round" />
      <ellipse cx="17" cy="-163" rx="13" ry="6.5" fill="var(--leaf, var(--green))" transform="rotate(-28 17 -163)" />
      <ellipse cx="-6" cy="-160" rx="10" ry="5" fill="var(--teal)" transform="rotate(32 -6 -160)" />

      {/* corpo */}
      <path
        d="M0 -140 C34 -140 48 -112 48 -80 C48 -46 30 -30 0 -30 C-30 -30 -48 -46 -48 -80 C-48 -114 -32 -140 0 -140 Z"
        fill="var(--orange)"
      />

      {arms[pose]}

      {/* rosto */}
      <g className="buddy-eyes">
        <circle cx="-14" cy="-96" r="5" fill={INK} />
        <circle cx="14" cy="-96" r="5" fill={INK} />
        <circle cx="-12.5" cy="-97.5" r="1.5" fill="var(--paper)" />
        <circle cx="15.5" cy="-97.5" r="1.5" fill="var(--paper)" />
      </g>
      <ellipse cx="-27" cy="-84" rx="6.5" ry="4" fill="var(--pink)" />
      <ellipse cx="27" cy="-84" rx="6.5" ry="4" fill="var(--pink)" />
      <path d="M-8 -83 Q0 -75 8 -83" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
    </g>
  );
}

type SceneProps = { className?: string };

function Scene({
  className,
  viewBox = "0 0 320 220",
  bg,
  children,
}: SceneProps & { viewBox?: string; bg?: string; children: ReactNode }) {
  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      className={cn("shape", className)}
      aria-hidden="true"
    >
      {bg && <rect width="100%" height="100%" fill={bg} />}
      {children}
    </svg>
  );
}

/** Hero: transforma um rabisco confuso em uma interface organizada. */
export function HeroScene({ className }: SceneProps) {
  return (
    <Scene className={className} viewBox="0 0 400 480" bg="var(--yellow)">
      {/* nuvem do "complexo" */}
      <g className="float-slow">
        <circle cx="105" cy="120" r="78" fill="var(--pink)" />
        <path
          d="M62 108 C80 60 150 80 128 120 C110 152 60 130 84 96 C104 70 160 110 140 150 C124 178 70 160 82 128 C92 100 146 96 150 132"
          stroke={INK}
          strokeWidth="4"
          fill="none"
          strokeLinecap="round"
        />
      </g>

      {/* seta tracejada */}
      <path
        d="M170 86 C220 40 270 50 300 92"
        stroke={INK}
        strokeWidth="3"
        strokeDasharray="2 9"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M290 80 L302 95 L284 98" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />

      {/* interface "simples" */}
      <g className="float">
        <rect x="236" y="108" width="136" height="150" rx="10" fill="var(--paper)" />
        <rect x="236" y="108" width="136" height="26" rx="10" fill={INK} />
        <rect x="236" y="124" width="136" height="10" fill={INK} />
        <circle cx="252" cy="121" r="4" fill="var(--orange)" />
        <circle cx="265" cy="121" r="4" fill="var(--paper)" />
        <rect x="252" y="150" width="78" height="12" rx="6" fill={INK} />
        <rect x="252" y="172" width="104" height="8" rx="4" fill="var(--stone)" />
        <rect x="252" y="188" width="88" height="8" rx="4" fill="var(--stone)" />
        <rect x="252" y="218" width="58" height="22" rx="11" fill="var(--green)" />
      </g>

      {/* chão */}
      <ellipse cx="190" cy="432" rx="120" ry="14" fill={INK} opacity="0.12" />

      {/* detalhes */}
      <circle cx="54" cy="300" r="14" fill="var(--teal)" />
      <rect x="320" y="320" width="34" height="34" rx="4" fill="var(--green)" transform="rotate(12 337 337)" />
      <circle cx="350" cy="400" r="8" fill="var(--orange)" />

      <Buddy pose="wave" x={190} y={430} scale={1.35} />
    </Scene>
  );
}

/** Sobre: a personagem investigando com uma lupa. */
export function ResearchScene({ className }: SceneProps) {
  return (
    <Scene className={className} viewBox="0 0 240 200">
      <circle cx="120" cy="108" r="88" fill="var(--pink)" />
      <g fill="var(--paper)">
        <rect x="150" y="40" width="44" height="30" rx="4" transform="rotate(8 172 55)" />
      </g>
      <rect x="160" y="50" width="22" height="5" rx="2.5" fill={INK} transform="rotate(8 172 55)" />
      <Buddy pose="magnify" x={100} y={192} scale={0.95} />
    </Scene>
  );
}

/** Capa: personagem apontando para um gráfico. */
export function ChartScene({ className }: SceneProps) {
  const bars = [
    { x: 168, h: 52, c: "var(--paper)" },
    { x: 200, h: 92, c: "var(--teal)" },
    { x: 232, h: 70, c: "var(--paper)" },
    { x: 264, h: 128, c: INK },
  ];
  return (
    <Scene className={className} bg="var(--pink)">
      {bars.map((b) => (
        <rect key={b.x} x={b.x} y={192 - b.h} width="24" height={b.h} rx="3" fill={b.c} />
      ))}
      <path d="M164 124 L204 88 L236 104 L282 46" stroke="var(--green)" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="282" cy="46" r="7" fill="var(--green)" />
      <rect x="150" y="192" width="150" height="4" rx="2" fill={INK} />
      <Buddy pose="point" x={92} y={198} scale={0.82} />
    </Scene>
  );
}

/** Capa: personagem subindo uma escada até a bandeira. */
export function StepsScene({ className }: SceneProps) {
  const steps = [0, 1, 2, 3];
  return (
    <Scene className={className} bg="var(--teal)">
      {steps.map((i) => (
        <rect key={i} x={110 + i * 46} y={190 - (i + 1) * 30} width="46" height={(i + 1) * 30 + 30} fill="var(--paper)" />
      ))}
      <path d="M268 70 L268 22" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M270 22 L300 31 L270 41 Z" fill="var(--yellow)" />
      <circle cx="60" cy="52" r="20" fill="var(--yellow)" />
      <Buddy pose="wave" x={179} y={130} scale={0.62} />
    </Scene>
  );
}

/** Capa: personagem mostrando um app de agenda. */
export function PhoneScene({ className }: SceneProps) {
  const dots = Array.from({ length: 12 }).map((_, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const fill = i === 5 ? "var(--orange)" : i === 10 ? "var(--yellow)" : i === 2 ? "var(--pink)" : "var(--stone)";
    return <circle key={i} cx={196 + col * 20} cy={100 + row * 22} r="6.5" fill={fill} />;
  });
  return (
    <Scene className={className} bg="var(--green)">
      <rect x="176" y="34" width="100" height="186" rx="16" fill="var(--paper)" />
      <rect x="208" y="44" width="36" height="6" rx="3" fill={INK} />
      <rect x="190" y="66" width="56" height="10" rx="5" fill={INK} />
      {dots}
      <rect x="190" y="176" width="72" height="22" rx="11" fill="var(--orange)" />
      <Buddy pose="point" x={96} y={204} scale={0.8} />
    </Scene>
  );
}

/** Capa: personagem montando um sistema de peças. */
export function BlocksScene({ className }: SceneProps) {
  return (
    <Scene className={className} bg="var(--yellow)">
      <rect x="196" y="140" width="56" height="56" rx="4" fill="var(--teal)" />
      <rect x="252" y="160" width="36" height="36" rx="4" fill={INK} />
      <circle cx="224" cy="112" r="28" fill="var(--pink)" />
      <path d="M200 84 a24 24 0 0 1 48 0 Z" fill="var(--green)" />
      <rect x="40" y="196" width="260" height="4" rx="2" fill={INK} />
      <g className="float">
        <path d="M68 66 L120 66 L94 24 Z" fill="var(--paper)" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      </g>
      <Buddy pose="lift" x={94} y={198} scale={0.72} />
    </Scene>
  );
}

/** Rodapé: personagem acenando com balão de fala. */
export function HelloScene({ className }: SceneProps) {
  return (
    <Scene className={className} viewBox="0 0 300 300">
      <g className="float">
        <path d="M120 30 h150 a16 16 0 0 1 16 16 v54 a16 16 0 0 1 -16 16 h-96 l-22 22 v-22 h-32 a16 16 0 0 1 -16 -16 v-54 a16 16 0 0 1 16 -16 Z" fill="var(--paper)" />
        <text x="196" y="82" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="32" letterSpacing="-1" fill={INK}>
          e se…?
        </text>
      </g>
      <Buddy pose="wave" x={104} y={290} scale={1} />
    </Scene>
  );
}

export type SceneName = "chart" | "steps" | "phone" | "blocks";

export function ProjectScene({ name, className }: { name: SceneName; className?: string }) {
  switch (name) {
    case "chart":
      return <ChartScene className={className} />;
    case "steps":
      return <StepsScene className={className} />;
    case "phone":
      return <PhoneScene className={className} />;
    case "blocks":
      return <BlocksScene className={className} />;
  }
}

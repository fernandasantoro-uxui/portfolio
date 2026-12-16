import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/**
 * Ilustrações do portfólio: a Fê (versão desenhada da Fernanda, traço simples de
 * quadrinho com toque street) sobre flores grandes em formas chapadas.
 * As cores vêm das variáveis de src/styles.css.
 */

const INK = "var(--ink)";

/* ----------------------------------------------------------
   Flor grande
   ---------------------------------------------------------- */

function petals(cx: number, cy: number, r: number, count: number, petalR: number, jitter = 0) {
  return Array.from({ length: count }).map((_, i) => {
    const a = (i / count) * Math.PI * 2 + 0.3;
    const wobble = jitter ? Math.sin(i * 2.7) * jitter : 0;
    return <circle key={i} cx={cx + Math.cos(a) * r} cy={cy + Math.sin(a) * r} r={petalR + wobble} />;
  });
}

type FlowerProps = {
  x: number;
  y: number;
  size: number;
  petal?: string;
  core?: string;
  dot?: string;
  rotate?: number;
};

/** Flor de pétalas arredondadas, centrada em (x, y). */
export function Flower({
  x,
  y,
  size,
  petal = "var(--paper)",
  core = "var(--orange)",
  dot = "var(--stone)",
  rotate = 0,
}: FlowerProps) {
  const s = size / 200;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s}) translate(-100 -100)`}>
      <g fill={petal}>
        {petals(100, 100, 52, 7, 40, 4)}
        <circle cx="100" cy="100" r="56" />
      </g>
      <g fill={core}>
        {petals(100, 100, 20, 9, 11)}
        <circle cx="100" cy="100" r="22" />
      </g>
      <ellipse cx="100" cy="100" rx="8" ry="11" fill={dot} transform="rotate(-20 100 100)" />
    </g>
  );
}

/** Flor isolada em SVG próprio (para usar fora das cenas). */
export function Bloom({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" className={cn("shape", className)} aria-hidden="true">
      <Flower x={100} y={100} size={200} />
    </svg>
  );
}

/* ----------------------------------------------------------
   A personagem
   ---------------------------------------------------------- */

export type BuddyPose = "wave" | "point" | "lift" | "magnify";

type BuddyProps = {
  pose?: BuddyPose;
  /** Posição dos pés dentro do SVG pai */
  x?: number;
  y?: number;
  scale?: number;
  flip?: boolean;
};

/** Braço com manga branca e contorno. */
function Arm({ d, hand, className }: { d: string; hand: [number, number]; className?: string }) {
  return (
    <g className={className}>
      <path d={d} stroke={INK} strokeWidth="15" fill="none" strokeLinecap="round" />
      <path d={d} stroke="var(--shirt)" strokeWidth="9" fill="none" strokeLinecap="round" />
      <circle cx={hand[0]} cy={hand[1]} r="6.5" fill="var(--skin)" stroke={INK} strokeWidth="3" />
    </g>
  );
}

const restingLeft = <Arm d="M-28 -114 Q-40 -96 -38 -76" hand={[-38, -72]} />;

/**
 * A personagem, com os pés em (0,0) e altura ≈ 170 (scale 1).
 * Cabelo curto escuro com franjinha, argolas, camisa branca de gola,
 * bolsa de crochê, calça larga e tênis.
 */
export function Buddy({ pose = "wave", x = 0, y = 0, scale = 1, flip = false }: BuddyProps) {
  const arms: Record<BuddyPose, ReactNode> = {
    wave: (
      <>
        {restingLeft}
        <Arm d="M28 -114 Q58 -124 64 -160" hand={[65, -164]} className="buddy-wave" />
        <g stroke={INK} strokeWidth="3" strokeLinecap="round">
          <path d="M78 -178 l8 -6" />
          <path d="M82 -164 l10 0" />
        </g>
      </>
    ),
    point: (
      <>
        {restingLeft}
        <Arm d="M28 -114 Q52 -118 70 -132" hand={[73, -134]} />
      </>
    ),
    lift: (
      <>
        <Arm d="M-28 -114 Q-50 -138 -44 -166" hand={[-44, -170]} />
        <Arm d="M28 -114 Q50 -138 44 -166" hand={[44, -170]} />
      </>
    ),
    magnify: (
      <>
        {restingLeft}
        <path d="M61 -138 L68 -148" stroke={INK} strokeWidth="6" strokeLinecap="round" />
        <circle cx="77" cy="-160" r="14" fill="var(--paper)" fillOpacity="0.6" stroke={INK} strokeWidth="4.5" />
        <Arm d="M28 -114 Q52 -110 58 -132" hand={[59, -135]} />
      </>
    ),
  };

  const s = scale * 0.74;

  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} className="buddy">
      {/* tênis */}
      <path d="M-34 -12 h22 q6 0 6 6 v4 h-34 q-2 -10 6 -10 Z" fill="var(--paper)" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M8 -12 h22 q8 0 8 10 h-34 v-4 q0 -6 4 -6 Z" fill="var(--paper)" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M-40 -3 h34 M6 -3 h32" stroke={INK} strokeWidth="2" />

      {/* calça larga */}
      <path
        d="M-30 -64 L30 -64 L34 -12 L6 -12 L1 -44 L-1 -44 L-6 -12 L-34 -12 Z"
        fill="var(--pants)"
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M-18 -40 h10 v10 h-10 Z M14 -40 h10 v10 h-10 Z" fill="none" stroke="var(--paper)" strokeOpacity="0.35" strokeWidth="2" />

      {/* camisa branca */}
      <path
        d="M-28 -118 Q0 -126 28 -118 L33 -62 Q0 -56 -33 -62 Z"
        fill="var(--shirt)"
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M0 -112 V-64" stroke={INK} strokeWidth="1.5" strokeOpacity="0.5" />
      <circle cx="0" cy="-102" r="1.8" fill={INK} />
      <circle cx="0" cy="-88" r="1.8" fill={INK} />
      <circle cx="0" cy="-74" r="1.8" fill={INK} />

      {/* pescoço e gola */}
      <rect x="-7" y="-132" width="14" height="14" fill="var(--skin)" stroke={INK} strokeWidth="3" />
      <path d="M-14 -124 L0 -114 L-4 -128 Z M14 -124 L0 -114 L4 -128 Z" fill="var(--shirt)" stroke={INK} strokeWidth="3" strokeLinejoin="round" />

      {/* bolsa de crochê */}
      <path d="M22 -120 L-34 -70" stroke={INK} strokeWidth="10" strokeLinecap="round" />
      <path d="M22 -120 L-34 -70" stroke="var(--crochet)" strokeWidth="6" strokeLinecap="round" />
      <path d="M22 -120 L-34 -70" stroke={INK} strokeOpacity="0.35" strokeWidth="2" strokeDasharray="2 3" />
      <rect x="-50" y="-80" width="28" height="26" rx="8" fill="var(--crochet)" stroke={INK} strokeWidth="3" />
      <path d="M-46 -70 h20 M-46 -63 h20" stroke={INK} strokeOpacity="0.35" strokeWidth="2" strokeDasharray="2 3" />

      {arms[pose]}

      {/* orelhas e argolas */}
      <ellipse cx="-34" cy="-164" rx="5" ry="8" fill="var(--skin)" stroke={INK} strokeWidth="3" />
      <ellipse cx="34" cy="-164" rx="5" ry="8" fill="var(--skin)" stroke={INK} strokeWidth="3" />
      <circle cx="-36" cy="-146" r="10" fill="none" stroke="var(--gold)" strokeWidth="3" />
      <circle cx="36" cy="-146" r="10" fill="none" stroke="var(--gold)" strokeWidth="3" />

      {/* rosto */}
      <path
        d="M-32 -190 C-32 -214 32 -214 32 -190 L32 -166 C32 -142 14 -130 0 -130 C-14 -130 -32 -142 -32 -166 Z"
        fill="var(--skin)"
        stroke={INK}
        strokeWidth="3.5"
      />

      {/* cabelo curto com franjinha reta */}
      <path
        d="M-37 -168 C-42 -204 -28 -230 0 -231 C28 -230 42 -204 37 -168 L33 -176 C33 -186 30 -192 26 -194
           L20 -191 L14 -195 L8 -191 L2 -195 L-4 -191 L-10 -195 L-16 -191 L-22 -195 L-26 -193
           C-30 -190 -33 -186 -33 -176 Z"
        fill="var(--hair)"
        stroke={INK}
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path d="M2 -230 q6 -10 16 -8 q-6 2 -8 9" fill="var(--hair)" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      <path d="M-14 -222 q10 -4 22 -2" stroke="var(--paper)" strokeOpacity="0.25" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* sobrancelhas, olhos, nariz, boca */}
      <path d="M-19 -183 h10 M9 -183 h10" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <g className="buddy-eyes">
        <ellipse cx="-13" cy="-170" rx="3.6" ry="5.2" fill={INK} />
        <ellipse cx="13" cy="-170" rx="3.6" ry="5.2" fill={INK} />
        <circle cx="-12" cy="-172" r="1.3" fill="var(--paper)" />
        <circle cx="14" cy="-172" r="1.3" fill="var(--paper)" />
      </g>
      <path d="M0 -164 l-2.5 7 h4" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-8 -149 Q0 -143 8 -149" stroke={INK} strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <g stroke="var(--blush)" strokeWidth="2" strokeLinecap="round">
        <path d="M-25 -158 l4 -3 M-20 -158 l4 -3" />
        <path d="M17 -158 l4 -3 M22 -158 l4 -3" />
      </g>
    </g>
  );
}

/* ----------------------------------------------------------
   Cenas
   ---------------------------------------------------------- */

type SceneProps = { className?: string };

function Scene({
  className,
  viewBox = "0 0 320 220",
  bg,
  children,
}: SceneProps & { viewBox?: string; bg?: string; children: ReactNode }) {
  return (
    <svg viewBox={viewBox} preserveAspectRatio="xMidYMid slice" className={cn("shape", className)} aria-hidden="true">
      {bg && <rect width="100%" height="100%" fill={bg} />}
      {children}
    </svg>
  );
}

/** Hero: a Fê acenando entre flores grandes. */
export function HeroScene({ className }: SceneProps) {
  return (
    <Scene className={className} viewBox="0 0 400 480" bg="var(--green)">
      <path d="M300 170 C292 260 320 330 300 480" stroke="var(--stone)" strokeWidth="14" fill="none" strokeLinecap="round" />
      <g className="sway-slow">
        <Flower x={300} y={130} size={300} />
      </g>
      <Flower x={40} y={430} size={240} petal="var(--pink)" core="var(--orange)" dot="var(--ink)" rotate={20} />
      <Flower x={70} y={80} size={110} petal="var(--yellow)" core="var(--paper)" dot="var(--coral)" />
      <ellipse cx="200" cy="452" rx="92" ry="12" fill={INK} opacity="0.25" />
      <Buddy pose="wave" x={200} y={450} scale={1.55} />
    </Scene>
  );
}

/** Sobre: a Fê investigando com uma lupa. */
export function ResearchScene({ className }: SceneProps) {
  return (
    <Scene className={className} viewBox="0 0 240 200">
      <Flower x={120} y={104} size={196} petal="var(--pink)" core="var(--orange)" dot="var(--ink)" />
      <Buddy pose="magnify" x={104} y={194} scale={0.98} />
    </Scene>
  );
}

/** Capa: apontando para um gráfico. */
export function ChartScene({ className }: SceneProps) {
  const bars = [
    { x: 168, h: 52, c: "var(--paper)" },
    { x: 200, h: 92, c: "var(--teal)" },
    { x: 232, h: 70, c: "var(--paper)" },
    { x: 264, h: 128, c: INK },
  ];
  return (
    <Scene className={className} bg="var(--pink)">
      <Flower x={40} y={42} size={150} />
      {bars.map((b) => (
        <rect key={b.x} x={b.x} y={192 - b.h} width="24" height={b.h} rx="3" fill={b.c} />
      ))}
      <path d="M164 124 L204 88 L236 104 L282 46" stroke="var(--green)" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="282" cy="46" r="7" fill="var(--green)" />
      <rect x="150" y="192" width="150" height="4" rx="2" fill={INK} />
      <Buddy pose="point" x={104} y={200} scale={0.9} />
    </Scene>
  );
}

/** Capa: subindo uma escada até a bandeira. */
export function StepsScene({ className }: SceneProps) {
  const steps = [0, 1, 2, 3];
  return (
    <Scene className={className} bg="var(--teal)">
      <Flower x={56} y={56} size={96} petal="var(--yellow)" core="var(--paper)" dot="var(--coral)" />
      {steps.map((i) => (
        <rect key={i} x={110 + i * 46} y={190 - (i + 1) * 30} width="46" height={(i + 1) * 30 + 30} fill="var(--paper)" />
      ))}
      <path d="M268 70 L268 22" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <path d="M270 22 L300 31 L270 41 Z" fill="var(--yellow)" />
      <Buddy pose="wave" x={179} y={130} scale={0.66} />
    </Scene>
  );
}

/** Capa: mostrando um app de agenda. */
export function PhoneScene({ className }: SceneProps) {
  const dots = Array.from({ length: 12 }).map((_, i) => {
    const col = i % 4;
    const row = Math.floor(i / 4);
    const fill = i === 5 ? "var(--orange)" : i === 10 ? "var(--yellow)" : i === 2 ? "var(--pink)" : "var(--stone)";
    return <circle key={i} cx={196 + col * 20} cy={100 + row * 22} r="6.5" fill={fill} />;
  });
  return (
    <Scene className={className} bg="var(--green)">
      <Flower x={30} y={40} size={170} />
      <rect x="176" y="34" width="100" height="186" rx="16" fill="var(--paper)" />
      <rect x="208" y="44" width="36" height="6" rx="3" fill={INK} />
      <rect x="190" y="66" width="56" height="10" rx="5" fill={INK} />
      {dots}
      <rect x="190" y="176" width="72" height="22" rx="11" fill="var(--orange)" />
      <Buddy pose="point" x={106} y={206} scale={0.88} />
    </Scene>
  );
}

/** Capa: montando um sistema de peças. */
export function BlocksScene({ className }: SceneProps) {
  return (
    <Scene className={className} bg="var(--yellow)">
      <Flower x={292} y={34} size={150} />
      <rect x="196" y="140" width="56" height="56" rx="4" fill="var(--teal)" />
      <rect x="252" y="160" width="36" height="36" rx="4" fill={INK} />
      <circle cx="224" cy="112" r="28" fill="var(--pink)" />
      <path d="M200 84 a24 24 0 0 1 48 0 Z" fill="var(--green)" />
      <rect x="40" y="196" width="260" height="4" rx="2" fill={INK} />
      <g className="float">
        <path d="M70 66 L122 66 L96 26 Z" fill="var(--paper)" stroke={INK} strokeWidth="3" strokeLinejoin="round" />
      </g>
      <Buddy pose="lift" x={96} y={198} scale={0.74} />
    </Scene>
  );
}

/** Rodapé: acenando com balão de fala. */
export function HelloScene({ className }: SceneProps) {
  return (
    <Scene className={className} viewBox="0 0 300 300">
      <Flower x={80} y={140} size={156} />
      <g className="float">
        <path d="M120 30 h150 a16 16 0 0 1 16 16 v54 a16 16 0 0 1 -16 16 h-96 l-22 22 v-22 h-32 a16 16 0 0 1 -16 -16 v-54 a16 16 0 0 1 16 -16 Z" fill="var(--paper)" stroke={INK} strokeWidth="3" />
        <text x="196" y="83" textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700" fontSize="32" letterSpacing="-1" fill={INK}>
          e se…?
        </text>
      </g>
      <Buddy pose="wave" x={110} y={292} scale={1.05} />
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

import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type EaselProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Cavalete expositivo: a obra presa numa lâmina de vidro
 * que nasce de um bloco de concreto.
 */
export function Easel({ children, className }: EaselProps) {
  return (
    <div className={cn("easel", className)}>
      <div className="easel-glass">
        <div className="easel-work">{children}</div>
      </div>
      <div className="easel-base" aria-hidden="true" />
    </div>
  );
}

type LabelProps = {
  number?: string;
  title: string;
  year?: string;
  lines?: ReactNode[];
  className?: string;
};

/** Etiqueta de obra, como as fixadas ao lado das peças num museu. */
export function MuseumLabel({ number, title, year, lines = [], className }: LabelProps) {
  return (
    <div className={cn("museum-label", className)}>
      {number && <span className="label-number">{number}</span>}
      <p className="label-title">
        {title}
        {year && <span>, {year}</span>}
      </p>
      {lines.map((line, i) => (
        <p key={i} className="label-line">
          {line}
        </p>
      ))}
    </div>
  );
}

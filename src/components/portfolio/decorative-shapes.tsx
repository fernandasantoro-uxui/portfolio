import { cn } from "@/lib/utils";

type ShapeProps = { className?: string };

/** Flor de 8 pétalas — elemento gráfico da identidade. */
export function FlowerMark({ className }: ShapeProps) {
  return (
    <svg viewBox="0 0 200 200" className={cn("flower-mark", className)} aria-hidden="true">
      <g fill="currentColor">
        {Array.from({ length: 8 }).map((_, i) => (
          <ellipse key={i} cx="100" cy="52" rx="26" ry="48" transform={`rotate(${i * 45} 100 100)`} />
        ))}
      </g>
      <circle cx="100" cy="100" r="22" className="flower-core" />
    </svg>
  );
}

/** Brilho de 4 pontas. */
export function SparkMark({ className }: ShapeProps) {
  return (
    <svg viewBox="0 0 100 100" className={cn("spark-mark", className)} aria-hidden="true">
      <path
        fill="currentColor"
        d="M50 0C53 30 70 47 100 50 70 53 53 70 50 100 47 70 30 53 0 50 30 47 47 30 50 0Z"
      />
    </svg>
  );
}

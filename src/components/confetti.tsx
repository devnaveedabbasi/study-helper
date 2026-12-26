import type { CSSProperties } from "react";

const COLORS = ["var(--brand)", "#e0a32e", "#d9634c", "#4a7fc1"];

/** A short celebration. Hidden for people who prefer less motion. */
export function Confetti() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-50 overflow-hidden motion-reduce:hidden">
      {Array.from({ length: 28 }, (_, i) => (
        <span
          key={i}
          className="absolute top-12 h-3 w-1.5 rounded-sm"
          style={{
            left: `${(i * 37) % 100}%`,
            background: COLORS[i % COLORS.length],
            "--dx": `${((i * 53) % 120) - 60}px`,
            "--turn": `${360 + ((i * 97) % 360)}deg`,
            animation: `confetti ${1.6 + (i % 5) * 0.25}s ease-in ${(i % 7) * 0.06}s both`,
          } as CSSProperties}
        />
      ))}
    </div>
  );
}

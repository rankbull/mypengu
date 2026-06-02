"use client";

import type { CSSProperties } from "react";

const flakes = Array.from({ length: 95 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  size: index % 9 === 0 ? 9 : 2 + (index % 6),
  delay: `${-(index % 22)}s`,
  duration: `${10 + (index % 17)}s`,
  drift: `${(index % 2 === 0 ? 1 : -1) * (26 + (index % 58))}px`,
  opacity: 0.34 + (index % 6) * 0.08,
  blur: index % 7 === 0 ? "1.5px" : "0px"
}));

export function Snowfall() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white/80 via-ice-100/30 to-transparent" />
      {flakes.map((flake) => (
        <span
          className="snowflake absolute rounded-full bg-white shadow-[0_0_14px_rgba(188,232,255,0.95)]"
          key={flake.id}
          style={
            {
              "--snow-x": flake.left,
              "--snow-drift": flake.drift,
              width: flake.size,
              height: flake.size,
              left: 0,
              animationDelay: flake.delay,
              animationDuration: flake.duration,
              opacity: flake.opacity,
              filter: `blur(${flake.blur})`
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

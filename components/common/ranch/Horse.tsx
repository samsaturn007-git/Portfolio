"use client";

import { useEffect, useRef } from "react";
import { mountHorse } from "./horseRenderer";

export function HorseCanvas({ blue = false, compact = false }: { blue?: boolean; compact?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (canvas.current) return mountHorse(canvas.current, blue, compact);
  }, [blue, compact]);
  return <canvas ref={canvas} aria-hidden="true" className={blue ? "blue-horse" : undefined} />;
}

export function Horse() {
  return (
    <div className="contact-horse" role="img" aria-label="Mirrored horses of blue and red flame facing each other above a dark sea">
      <HorseCanvas blue />
      <HorseCanvas />
    </div>
  );
}

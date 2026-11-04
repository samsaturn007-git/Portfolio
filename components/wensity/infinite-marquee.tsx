"use client";

// Adapted from Wensity UI: https://ui.wensity.com/components/infinite-marquee
import type { ReactNode } from "react";

export function InfiniteMarquee({
  items,
  speed = 30,
  paused = false,
}: {
  items: readonly ReactNode[];
  speed?: number;
  paused?: boolean;
}) {
  return (
    <div className="marquee-window" data-paused={paused}>
      <div className="marquee-track" style={{ animationDuration: `${speed}s` }}>
        <ul className="marquee-strip" role="list">
          {items.map((node, index) => <li key={index}>{node}</li>)}
        </ul>
        <ul className="marquee-strip" aria-hidden="true">
          {items.map((node, index) => <li key={index}>{node}</li>)}
        </ul>
      </div>
    </div>
  );
}

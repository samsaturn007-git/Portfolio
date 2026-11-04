"use client";

import { useState } from "react";
import { Asterisk, Pause, Play } from "lucide-react";
import { InfiniteMarquee } from "@/components/wensity/infinite-marquee";

const tools = [
  "React", "Next.js", "TypeScript", "React Native", "Flutter",
  "Node.js", "Express", "PostgreSQL", "Docker", "Playwright",
];

export function ToolMarquee() {
  const [paused, setPaused] = useState(false);
  return (
    <div className="tool-marquee" aria-label="Selected tools">
      <span className="mono marquee-label">ON THE BENCH</span>
      <InfiniteMarquee
        items={tools.map((tool) => (
          <span className="marquee-item" key={tool}>
            <Asterisk size={17} aria-hidden="true" /> {tool}
          </span>
        ))}
        speed={34}
        paused={paused}
      />
      <button
        className="marquee-toggle"
        type="button"
        aria-label={paused ? "Play tool marquee" : "Pause tool marquee"}
        onClick={() => setPaused(!paused)}
      >
        {paused ? <Play size={15} /> : <Pause size={15} />}
      </button>
    </div>
  );
}

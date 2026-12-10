"use client";
import { useEffect, useState, type RefObject } from "react";
import { Pause, Play } from "lucide-react";

export function RonaldoFilm({
  video,
}: {
  video: RefObject<HTMLVideoElement | null>;
}) {
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (motion.matches) el.pause();
      else void el.play().catch(() => {});
    };
    sync();
    motion.addEventListener("change", sync);
    return () => motion.removeEventListener("change", sync);
  }, [video]);
  return (
    <>
      <video
        ref={video}
        className="h-full w-full object-cover"
        src="/assets/madrid-goal.mp4"
        poster="/assets/madrid-goal.jpg"
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Cristiano Ronaldo scoring for Real Madrid and performing his Siuu celebration"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <span className="stadium-credit">
        <a href="https://commons.wikimedia.org/wiki/File:THANK_YOU,_CRISTIANO_RONALDO_-_Real_Madrid_Official_Video.webm">
          Real Madrid · 2018 tribute edit
        </a>{" "}
        · <a href="https://creativecommons.org/licenses/by/3.0/">CC BY 3.0</a>
      </span>
      <button
        className="absolute top-3 left-3 rounded-full bg-black/65 p-2 text-white"
        aria-label={playing ? "Pause header clip" : "Play header clip"}
        onClick={() => {
          const el = video.current;
          if (!el) return;
          if (el.paused) void el.play().catch(() => {});
          else el.pause();
        }}
      >
        {playing ? <Pause size={14} /> : <Play size={14} />}
      </button>
    </>
  );
}

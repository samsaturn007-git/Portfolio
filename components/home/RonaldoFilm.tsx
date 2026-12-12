"use client";
import { useEffect, useRef, useState, type RefObject } from "react";
import { Pause, Play } from "lucide-react";

export function RonaldoFilm({
  video,
}: {
  video: RefObject<HTMLVideoElement | null>;
}) {
  const button = useRef<HTMLButtonElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const el = video.current;
    if (!el) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;
    let wantsPlayback = !motion.matches;
    const sync = () => {
      if (!visible || document.hidden || !wantsPlayback) el.pause();
      else void el.play().catch(() => {});
    };
    const preference = () => {
      wantsPlayback = !motion.matches;
      sync();
    };
    const toggle = () => {
      wantsPlayback = el.paused;
      sync();
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(el);
    const control = button.current;
    control?.addEventListener("click", toggle);
    motion.addEventListener("change", preference);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      control?.removeEventListener("click", toggle);
      motion.removeEventListener("change", preference);
      document.removeEventListener("visibilitychange", sync);
      el.pause();
    };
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
        className="absolute top-2 left-2 grid size-11 place-items-center rounded-full bg-black/65 p-2 text-white"
        aria-label={playing ? "Pause header clip" : "Play header clip"}
        ref={button}
      >
        {playing ? <Pause size={14} /> : <Play size={14} />}
      </button>
    </>
  );
}

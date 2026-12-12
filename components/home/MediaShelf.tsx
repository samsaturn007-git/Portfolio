"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Disc3, ArrowUpRight } from "lucide-react";
import { GlassButton } from "../liquid-glass/glass-button";
import { Heading } from "../common/Heading";
import shelves from "@/lib/shelves.json";
export type Shelf = keyof typeof shelves;
type Item = {
  title: string;
  subtitle: string;
  image: string;
  url: string;
  detail?: string;
  preview?: string;
};
const names: Record<Shelf, string> = {
  music: "Music",
  books: "Books",
  movies: "Movies",
  games: "Games",
};
export function MediaShelf({
  initial = "music",
  standalone = false,
}: {
  initial?: Shelf;
  standalone?: boolean;
}) {
  const [section, setSection] = useState<Shelf>(initial),
    [track, setTrack] = useState<Item | null>(null),
    [failed, setFailed] = useState(false);
  const entries: Item[] = shelves[section];
  const viewport = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const el = viewport.current;
    if (!el) return;
    el.scrollLeft = 0;
  }, [section]);
  useEffect(() => {
    const el = viewport.current;
    if (!el || paused) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce), (hover: none), (max-width: 640px)");
    const run = el.firstElementChild;
    if (!run) return;
    let period = run.getBoundingClientRect().width;
    let visible = false, frame = 0, last = 0, position = el.scrollLeft;
    let touching = false, hovered = false, resumeAt = 0;
    const measure = new ResizeObserver(() => { period = run.getBoundingClientRect().width; });
    measure.observe(run);
    function tick(now: number) {
      if (now >= resumeAt && period > 0) {
        position = (position + Math.min(now - (last || now), 50) * 0.026) % period;
        el!.scrollLeft = position;
      } else {
        position = el!.scrollLeft;
      }
      last = now;
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      last = 0;
      position = el!.scrollLeft;
      if (visible && !document.hidden && !motion.matches && !touching && !hovered && !el!.contains(document.activeElement))
        frame = requestAnimationFrame(tick);
    }
    const events = new AbortController();
    const options = { signal: events.signal, passive: true };
    el.addEventListener("pointerenter", e => { hovered = e.pointerType === "mouse"; sync(); }, options);
    el.addEventListener("pointerleave", () => { hovered = false; sync(); }, options);
    el.addEventListener("focusin", sync, options);
    el.addEventListener("focusout", () => queueMicrotask(() => { if (!events.signal.aborted) sync(); }), options);
    el.addEventListener("touchstart", () => { touching = true; sync(); }, options);
    const afterTouch = (e: TouchEvent) => {
      touching = e.touches.length > 0;
      resumeAt = performance.now() + 900;
      sync();
    };
    el.addEventListener("touchend", afterTouch, options);
    el.addEventListener("touchcancel", afterTouch, options);
    el.addEventListener("scroll", () => {
      if (performance.now() < resumeAt) resumeAt = performance.now() + 300;
    }, options);
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(el);
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      events.abort();
      measure.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, [paused, section]);
  return (
    <section className="media-shelf">
      <Heading as={standalone ? "h1" : "h2"} Icon={<Disc3 />}>
        {standalone ? names[section] : "After hours"}
      </Heading>
      <div className="shelf-bar">
        <div>
          {(Object.keys(names) as Shelf[]).map((key) =>
            standalone ? (
              <GlassButton key={key} asChild size="sm" pull={false}><Link
                href={"/" + key}
                key={key}
                aria-current={key === section ? "page" : undefined}
              >
                {names[key]}
              </Link></GlassButton>
            ) : (
              <GlassButton size="sm" pull={false}
                key={key}
                aria-pressed={section === key}
                onClick={() => {
                  setSection(key);
                  setTrack(null);
                }}
              >
                {names[key]}
              </GlassButton>
            ),
          )}
        </div>
        <GlassButton className="carousel-motion" size="sm" pull={false} aria-pressed={paused} onClick={() => setPaused(!paused)}>
          {paused ? "Resume sliding" : "Pause sliding"}
        </GlassButton>
        {!standalone && (
          <Link
            href={"/" + section}
            aria-label={"Open " + names[section] + " shelf"}
          >
            <ArrowUpRight size={16} />
          </Link>
        )}
      </div>
      <div ref={viewport} className={"shelf-carousel shelf-" + section} role="region" aria-label={names[section] + " carousel"} tabIndex={0}>
        {[false, true].map((copy) => (
        <div key={String(copy)} className="shelf-items shelf-run" aria-hidden={copy || undefined}>
        {entries.map((item) => (
          <article key={item.title}>
            <a
              href={item.url}
              tabIndex={copy ? -1 : undefined}
              className="shelf-art"
              aria-label={"View " + item.title}
            >
              <Image
                src={item.image}
                alt={
                  item.title +
                  (section === "music"
                    ? " album artwork"
                    : section === "movies"
                      ? " film poster"
                      : section === "games" ? " game cover" : " book cover")
                }
                fill
                sizes="(max-width:768px) 30vw, 240px"
              />
            </a>
            <h3>
              <a tabIndex={copy ? -1 : undefined} href={item.url}>{item.title}</a>
            </h3>
            <p>{item.subtitle}</p>
            {item.preview && (
              <button
                tabIndex={copy ? -1 : undefined}
                className="preview-button"
                onClick={() => {
                  setTrack(item);
                  setFailed(false);
                }}
              >
                ▷ Preview
              </button>
            )}
          </article>
        ))}
        </div>))}
      </div>
      {track && (
        <div className="shelf-player">
          <strong>{track.title}</strong>
          <span>{track.detail}</span>
          {failed ? (
            <a href={track.url}>Listen on Apple Music ↗</a>
          ) : (
            <audio
              key={track.preview}
              controls
              autoPlay
              src={track.preview}
              onError={() => setFailed(true)}
            />
          )}
        </div>
      )}
    </section>
  );
}

"use client";

import { useEffect, useRef, type RefObject } from "react";
import { useSound } from "@/context/SoundContext";

// Times in the edited header MP4: the camera cuts to the jump at 4.36s.
const START = 4.08;
const LENGTH = 2.32;
const LANDING = 1.82;

// A full page load starts a new visit; client-side navigation shares this flag.
let startupChantPlayed = false;

export function TouchlineSeven({
  video,
}: {
  video: RefObject<HTMLVideoElement | null>;
}) {
  const stage = useRef<HTMLSpanElement>(null);
  const trigger = useRef<() => void>(() => {});
  const { soundEnabled } = useSound();
  const enabled = useRef(soundEnabled);
  const voice = useRef<AudioBufferSourceNode | null>(null);
  useEffect(() => {
    enabled.current = soundEnabled;
    if (!soundEnabled) voice.current?.stop();
  }, [soundEnabled]);

  useEffect(() => {
    const el = video.current,
      sprite = stage.current;
    if (!el || !sprite) return;
    let audio: AudioContext | undefined, chant: AudioBuffer | undefined;
    let closed = false;
    // Browsers require a user gesture before a loop can make sound.
    function prepareAudio() {
      if (startupChantPlayed) return;
      try {
        if (!audio) {
          audio = new AudioContext();
          const ctx = audio;
          // Pitch-side recording: https://www.youtube.com/watch?v=0acgpCo6HFc
          void fetch("/assets/stadium-siuu.wav")
            .then((r) => r.arrayBuffer())
            .then((bytes) => ctx.decodeAudioData(bytes))
            .then((decoded) => {
              if (!closed) chant = decoded;
            })
            .catch(() => {});
        }

      } catch {
        /* The animation also works without Web Audio. */
      }
    }
    function unlock() {
      prepareAudio();
      if (audio?.state === "suspended") void audio.resume().catch(() => {});
    }
    if (enabled.current) prepareAudio();
    function cheer() {
      if (
        startupChantPlayed ||
        !enabled.current ||
        !audio ||
        audio.state !== "running" ||
        !chant ||
        document.hidden
      )
        return;
      voice.current?.stop();
      const source = audio.createBufferSource();
      source.buffer = chant;
      source.connect(audio.destination);
      voice.current = source;
      source.onended = () => {
        source.disconnect();
        if (voice.current === source) voice.current = null;
      };
      source.start();
      startupChantPlayed = true;
    }
    function render(time: number) {
      const active = time >= 0 && time < LENGTH;
      sprite!.classList.toggle("celebrating", active);
      if (active)
        sprite!.style.setProperty("--seven-offset", (-time).toFixed(3) + "s");
    }

    let manualFrame = 0,
      manual = false,
      lastFilm = el.currentTime;
    let headerVisible = false;
    const observer = new IntersectionObserver(([entry]) => {
      headerVisible = entry.intersectionRatio >= 0.5;
      if (!headerVisible) {
        cancelAnimationFrame(manualFrame);
        manual = false;
        render(-1);
        voice.current?.stop();
      }
    }, { threshold: [0, 0.5] });
    observer.observe(el);

    function replay() {
      if (!headerVisible || document.hidden) return;
      cancelAnimationFrame(manualFrame);
      manual = true;
      const start = performance.now();
      function tick(now: number) {
        const time = (now - start) / 1000;
        if (time < LENGTH) {
          render(time);
          manualFrame = requestAnimationFrame(tick);
        } else {
          manual = false;
          render(-1);
        }
      }
      tick(start);
    }
    trigger.current = replay;
    function sync(time: number, allowSound: boolean) {
      if (!manual) {
        const automaticActive = headerVisible && !document.hidden && time >= START && time < START + LENGTH;
        render(automaticActive ? time - START : -1);
        if (
          automaticActive && allowSound &&
          lastFilm < START + LANDING &&
          time >= START + LANDING &&
          time < START + LENGTH
        )
          cheer();
      }
      lastFilm = time;
    }
    let videoFrame = 0,
      fallback = 0;
    if (typeof el.requestVideoFrameCallback === "function") {
      const frame: VideoFrameRequestCallback = (_, meta) => {
        sync(meta.mediaTime, !el.paused && !el.seeking);
        videoFrame = el.requestVideoFrameCallback(frame);
      };
      videoFrame = el.requestVideoFrameCallback(frame);
    } else {
      const frame = () => {
        if (!el.paused && !el.seeking) sync(el.currentTime, true);
        fallback = requestAnimationFrame(frame);
      };
      fallback = requestAnimationFrame(frame);
    }
    const seek = () => sync(el.currentTime, false);
    let keys = "";
    function onKey(event: KeyboardEvent) {
      if (
        event.ctrlKey ||
        event.metaKey ||
        event.altKey ||
        event.key.length !== 1 ||
        (event.target instanceof HTMLElement &&
          (event.target.isContentEditable ||
            event.target.closest("input,textarea,select")))
      )
        return;
      keys = (keys + event.key.toLowerCase()).slice(-4);
      if (keys === "siuu" || keys === "suii") replay();
    }
    el.addEventListener("seeked", seek);
    window.addEventListener("click", unlock, true);
    window.addEventListener("keydown", unlock, true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("seven-celebration", replay);
    return () => {
      observer.disconnect();
      closed = true;
      trigger.current = () => {};
      if (videoFrame) el.cancelVideoFrameCallback(videoFrame);
      cancelAnimationFrame(fallback);
      cancelAnimationFrame(manualFrame);
      el.removeEventListener("seeked", seek);
      window.removeEventListener("click", unlock, true);
      window.removeEventListener("keydown", unlock, true);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("seven-celebration", replay);
      voice.current?.stop();
      if (audio) void audio.close().catch(() => {});
    };
  }, [video]);

  return (
    <button
      type="button"
      className="touchline-seven"
      onClick={() => trigger.current()}
      title="Play Ronaldo’s Siuu celebration"
      aria-label="Play Ronaldo’s Siuu celebration"
    >
      <span ref={stage} className="seven-stage" aria-hidden="true">
        <span className="seven-shadow" />
        <span className="seven-player" />
        <span className="seven-impact" />
        <span className="seven-shout">SIUU!</span>
      </span>
    </button>
  );
}

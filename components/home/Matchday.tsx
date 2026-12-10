"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Crosshair, Flag } from "lucide-react";
import { projects } from "@/lib/portfolio";

const units = [
  [25, 28],
  [71, 45],
  [41, 73],
] as const;
export function Tactics() {
  const [pick, setPick] = useState(0);
  const project = projects[pick];
  return (
    <section className="tactic-panel">
      <div className="board-top">
        <span>
          <Flag size={13} /> Technical area
        </span>
        <b>4–3–3</b>
      </div>
      <h2>
        The tactics board<span>.</span>
      </h2>
      <div className="mini-field">
        <div className="field-lines" />
        <div className="field-ring" />
        <i className="box-left" />
        <i className="box-right" />
        {[
          [11, 50],
          [22, 61],
          [33, 44],
          [45, 21],
          [54, 58],
          [60, 85],
          [80, 21],
          [84, 74],
        ].map(([x, y], i) => (
          <i
            key={i}
            className="field-dot"
            style={{ left: x + "%", top: y + "%" }}
          />
        ))}
        {units.map(([x, y], i) => (
          <button
            key={i}
            type="button"
            aria-label={"Select " + projects[i].name}
            aria-pressed={pick === i}
            onClick={() => setPick(i)}
            className="field-player"
            style={{ left: x + "%", top: y + "%" }}
          >
            {projects[i].number}
          </button>
        ))}
      </div>
      <div className="board-bottom" aria-live="polite">
        <div>
          <small>{project.type}</small>
          <Link href={"/work/" + project.slug}>
            {project.name} <ArrowUpRight size={16} />
          </Link>
        </div>
        <span>{project.number} / 03</span>
      </div>
    </section>
  );
}
export function Shootout() {
  const [shots, setShots] = useState<number[]>([]);
  const [result, setResult] = useState("Pick a corner to shoot.");
  const [target, setTarget] = useState(1);
  const score = shots.reduce((a, b) => a + b, 0);
  function kick(zone: number) {
    if (shots.length === 5) return;
    setTarget(zone);
    const goal = Math.floor(Math.random() * 3) !== zone;
    const next = [...shots, Number(goal)];
    setShots(next);
    const count = next.reduce((a, b) => a + b, 0);
    if (next.length === 5 && count >= 3)
      window.dispatchEvent(new Event("seven-celebration"));
    setResult(
      next.length === 5
        ? count >= 3
          ? "¡Siuuu! Hat-trick celebration unlocked."
          : "Full time. Try another shootout."
        : goal
          ? "Goal! Pick your next shot."
          : "Saved! Try the other corner.",
    );
  }
  return (
    <section className="shootout">
      <small>
        <Crosshair size={12} /> Training ground
      </small>
      <h3>Penalty practice</h3>
      <div className="net">
        {shots.length > 0 && (
          <span
            key={shots.length}
            aria-hidden="true"
            className="shot-ball"
            style={{ left: target * 33.333 + 16.67 + "%" }}
          >
            ⚽
          </span>
        )}
        {["Left", "Centre", "Right"].map((label, i) => (
          <button
            aria-label={"Shoot " + label.toLowerCase()}
            key={label}
            disabled={shots.length === 5}
            onClick={() => kick(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="shot-score">
        <span>
          {Array.from({ length: 5 }, (_, i) => (
            <i key={i} data-result={shots[i]} />
          ))}
        </span>
        <b>{score} / 5</b>
      </div>
      <p aria-live="polite">{result}</p>
      {shots.length === 5 && (
        <button
          className="replay"
          onClick={() => {
            setShots([]);
            setResult("Pick a corner to shoot.");
          }}
        >
          Play again ↻
        </button>
      )}
    </section>
  );
}

"use client";

import { useEffect, useRef } from "react";

export function FlowerSpray() {
  return <span className="flower-spray" aria-hidden="true" />;
}

export function FlowerRails() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const rails = root.current?.querySelectorAll<HTMLElement>(".flower-rail");
    if (!rails) return;
    const fine = matchMedia("(any-hover: hover) and (any-pointer: fine)");
    let frame = 0;
    let x = 0;
    let y = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      rails.forEach(rail => {
        rail.style.removeProperty("--pull");
        rail.removeAttribute("data-near");
      });
    };
    const update = () => {
      frame = 0;
      rails.forEach((rail, index) => {
        const center = index === 0 ? rail.offsetWidth / 2 : innerWidth - rail.offsetWidth / 2;
        const distance = x - center;
        const strength = Math.max(0, 1 - Math.abs(distance) / (rail.offsetWidth + 80));
        rail.style.setProperty("--pull", Math.max(-30, Math.min(30, distance * .62)) * strength + "px");
        if (strength > .2) rail.style.setProperty("--bloom-y", y + "px");
        rail.toggleAttribute("data-near", strength > .2);
      });
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse" || !fine.matches) return;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(update);
    };
    window.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    window.addEventListener("blur", reset);
    return () => {
      reset();
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
      window.removeEventListener("blur", reset);
    };
  }, []);
  return (
    <div ref={root} className="flower-rails" aria-hidden="true">
      {["left", "right"].map(side => (
        <div key={side} className={`flower-rail rail-${side}`}>
          <div className="flower-ribbon" />
          <div className="flower-highlight"><div className="flower-ribbon" /></div>
          <div className="flower-pollen"><i>·</i><i>✧</i><i>·</i></div>
        </div>
      ))}
    </div>
  );
}

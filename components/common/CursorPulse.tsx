"use client";

import { useEffect, useRef } from "react";

export function CursorPulse() {
  const ring = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let pulse: Animation | undefined;
    function click(event: PointerEvent) {
      const dot = ring.current;
      if (!dot || event.pointerType !== "mouse" || event.button !== 0 || motion.matches) return;
      dot.style.left = event.clientX + "px";
      dot.style.top = event.clientY + "px";
      pulse?.cancel();
      pulse = dot.animate([
        { opacity: 0.38, transform: "translate(-50%, -50%) scale(.55)" },
        { opacity: 0, transform: "translate(-50%, -50%) scale(1.15)" },
      ], { duration: 260, easing: "ease-out" });
    }
    window.addEventListener("pointerdown", click, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", click);
      pulse?.cancel();
    };
  }, []);
  return <span ref={ring} aria-hidden="true" className="pointer-events-none fixed z-[1000] size-3 rounded-full border border-current opacity-0" />;
}

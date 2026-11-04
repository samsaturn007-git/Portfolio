"use client";

// Adapted from Wensity UI: https://ui.wensity.com/components/text-blur-reveal
import { useEffect, useRef } from "react";

export function TextBlurReveal({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      node.dataset.revealed = "true";
      observer.disconnect();
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const words = text.split(" ");
  return (
    <span ref={ref} className={["blur-reveal", className].filter(Boolean).join(" ")}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, index) => (
          <span key={index} style={{ animationDelay: `${index * 65}ms` }}>
            {word}{index < words.length - 1 ? "\u00a0" : ""}
          </span>
        ))}
      </span>
    </span>
  );
}

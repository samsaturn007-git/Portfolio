"use client";

import { useEffect, useRef, useState } from "react";
import { Box, Grid2X2 } from "lucide-react";

type Point = [number, number, number];

const rings = 144;
const sides = 14;
const geometry: Point[][] = Array.from({ length: rings }, (_, i) => {
  const a = (i / rings) * Math.PI * 2;
  return Array.from({ length: sides }, (_, j) => {
    const b = (j / sides) * Math.PI * 2;
    const spread = 1.36 + 0.31 * Math.cos(3 * a) + 0.23 * Math.cos(b);
    return [
      spread * Math.cos(2 * a),
      spread * Math.sin(2 * a),
      0.38 * Math.sin(3 * a) + 0.23 * Math.sin(b),
    ];
  });
});

export function KineticMark() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<"mesh" | "points">("mesh");

  useEffect(() => {
    const canvas = canvasRef.current;
    const field = fieldRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !field || !context) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let targetX = 0;
    let targetY = 0;
    let yaw = 0;
    let pitch = 0;
    let inView = true;

    function paint() {
      if (!context) return;
      const scale = Math.min(width, height) * 0.201;
      const angle = -0.24 + yaw;
      const tilt = 0.67 + pitch;
      const ca = Math.cos(angle),
        sa = Math.sin(angle);
      const ct = Math.cos(tilt),
        st = Math.sin(tilt);
      const mesh = geometry.map((ring) =>
        ring.map(([x, y, z]) => {
          const u = x * ca - y * sa;
          const v = x * sa + y * ca;
          const depth = v * st + z * ct;
          const perspective = 6 / (6 - depth);
          return [
            width * 0.5 + u * scale * perspective,
            height * 0.49 + (v * ct - z * st) * scale * perspective,
            depth,
          ];
        }),
      );
      context.clearRect(0, 0, width, height);
      if (mode === "points") {
        mesh.forEach((ring, i) =>
          ring.forEach(([x, y, z], j) => {
            if (i % 2 || j % 2) return;
            context.fillStyle = `rgba(217,253,128,${0.4 + z * 0.21})`;
            context.beginPath();
            context.arc(x, y, 1.25 + z * 0.28, 0, 2 * Math.PI);
            context.fill();
          }),
        );
        return;
      }

      // Draw the back first so the closer wire intersections retain their contrast.
      const ordered = mesh
        .map((ring, i) => ({ ring, i, depth: ring[0][2] }))
        .sort((a, b) => a.depth - b.depth);
      context.lineWidth = 0.85;
      ordered.forEach(({ ring, i, depth }) => {
        context.strokeStyle = `rgba(213,248,118,${0.42 + depth * 0.245})`;
        context.beginPath();
        ring.forEach(([x, y], j) => {
          if (j === 0) context.moveTo(x, y);
          else context.lineTo(x, y);
          if (j % 2 === 0) {
            const next = mesh[(i + 1) % rings][j];
            context.lineTo(next[0], next[1]);
            context.moveTo(x, y);
          }
        });
        context.lineTo(ring[0][0], ring[0][1]);
        context.stroke();
      });
    }

    function tick() {
      frame = 0;
      const easing = preference.matches ? 1 : 0.14;
      yaw += (targetX - yaw) * easing;
      pitch += (targetY - pitch) * easing;
      paint();
      if (
        inView &&
        Math.abs(targetX - yaw) + Math.abs(targetY - pitch) > 0.001
      ) {
        frame = requestAnimationFrame(tick);
      }
    }

    function requestPaint() {
      if (!frame && inView) frame = requestAnimationFrame(tick);
    }

    function resize() {
      if (!canvas || !context) return;
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      const ratio = Math.min(window.devicePixelRatio, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      paint();
    }

    function move(event: PointerEvent) {
      if (!field || event.pointerType === "touch" || preference.matches) return;
      const bounds = field.getBoundingClientRect();
      targetX = ((event.clientX - bounds.left) / bounds.width - 0.5) * 1.5;
      targetY = ((event.clientY - bounds.top) / bounds.height - 0.5) * 0.8;
      requestPaint();
    }

    function reset() {
      targetX = 0;
      targetY = 0;
      requestPaint();
    }

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const visibilityObserver = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) requestPaint();
    });
    visibilityObserver.observe(field);
    field.addEventListener("pointermove", move);
    field.addEventListener("pointerleave", reset);
    preference.addEventListener("change", reset);
    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      field.removeEventListener("pointermove", move);
      field.removeEventListener("pointerleave", reset);
      preference.removeEventListener("change", reset);
    };
  }, [mode]);

  return (
    <div className="kinetic-frame" ref={fieldRef}>
      <div className="kinetic-label mono">
        <span className="signal-dot" /> INTERACTION STUDY <span>001</span>
      </div>
      <div className="kinetic-grid" aria-hidden="true">
        <i className="crosshair cross-top-left" />
        <i className="crosshair cross-top-right" />
        <i className="crosshair cross-bottom-left" />
        <i className="crosshair cross-bottom-right" />
        <div className="kinetic-orbit" />
        <div className="kinetic-orbit orbit-inner" />
      </div>
      <canvas ref={canvasRef} aria-hidden="true" />
      <div className="kinetic-controls">
        <span className="mono">FORM / 01</span>
        <div role="group" aria-label="Sculpture render mode">
          <button
            type="button"
            title="Wireframe"
            aria-label="Wireframe"
            aria-pressed={mode === "mesh"}
            onClick={() => setMode("mesh")}
          >
            <Box size={15} />
          </button>
          <button
            type="button"
            title="Point cloud"
            aria-label="Point cloud"
            aria-pressed={mode === "points"}
            onClick={() => setMode("points")}
          >
            <Grid2X2 size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}

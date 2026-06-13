"use client";

import * as React from "react";
import { Pause, Play, Shuffle, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

/**
 * Background creator — generate brand gradient backgrounds on a canvas.
 * Orbs drift live; pause anytime and export the exact frame on screen
 * as a JPG.
 *
 * Matches the Figma orb spec exactly:
 * - Radial gradient #FA7000 -> #CE0F2E, rotated so the orange core sits
 *   toward one edge of the orb (ref: rotation -56.3°), body stays a solid
 *   saturated crimson.
 * - Drop shadow #FF2F2F with a large blur — the red halo around each orb.
 * - Layer blur softening the shape edges.
 * Bases: near-black #0D0D0D or the deep-red wash #5E101A -> #CE0F2E.
 */

type Base = "dark" | "deep-red";

type Orb = {
  x: number; // 0..1 relative position
  y: number;
  r: number; // radius relative to canvas width
  dx: number; // drift speed
  dy: number;
  phase: number;
  angle: number; // direction of the offset gradient core
};

function makeOrbs(count: number): Orb[] {
  return Array.from({ length: count }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.18 + Math.random() * 0.3,
    dx: (Math.random() - 0.5) * 0.06,
    dy: (Math.random() - 0.5) * 0.06,
    phase: Math.random() * Math.PI * 2,
    angle: Math.random() * Math.PI * 2,
  }));
}

export function BackgroundCreator() {
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const orbsRef = React.useRef<Orb[]>(makeOrbs(5));
  const rafRef = React.useRef<number>(0);
  const timeRef = React.useRef<number>(0);
  const lastRef = React.useRef<number>(0);
  const pausedRef = React.useRef(false);
  const baseRef = React.useRef<Base>("dark");

  const [paused, setPaused] = React.useState(false);
  const [base, setBase] = React.useState<Base>("dark");

  const draw = React.useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const { width: w, height: h } = canvas;
    const t = timeRef.current;

    ctx.globalCompositeOperation = "source-over";
    if (baseRef.current === "deep-red") {
      // bg-square-2.jpg: deep-red diagonal wash, #5E101A -> #CE0F2E
      const bg = ctx.createLinearGradient(0, 0, w, h);
      bg.addColorStop(0, "#5e101a");
      bg.addColorStop(0.55, "#8c1023");
      bg.addColorStop(1, "#ce0f2e");
      ctx.fillStyle = bg;
    } else {
      ctx.fillStyle = "#0d0d0d";
    }
    ctx.fillRect(0, 0, w, h);

    // Normal layering (no additive blend) — overlapping orbs stay in the
    // brand red/orange range instead of brightening toward pink/yellow.
    for (const orb of orbsRef.current) {
      const x = (orb.x + Math.sin(t * orb.dx + orb.phase) * 0.22) * w;
      const y = (orb.y + Math.cos(t * orb.dy + orb.phase) * 0.18) * h;
      const r = orb.r * w * (1 + 0.12 * Math.sin(t * 0.05 + orb.phase));

      // Offset radial gradient (Figma: rotated radial, orange core toward
      // one edge): #FA7000 hot spot melting into a solid #CE0F2E body.
      const ga = orb.angle + t * 0.04;
      const gx = x + Math.cos(ga) * r * 0.45;
      const gy = y + Math.sin(ga) * r * 0.45;
      const g = ctx.createRadialGradient(gx, gy, 0, x, y, r);
      g.addColorStop(0, "#fa7000");
      g.addColorStop(0.65, "#ce0f2e");
      g.addColorStop(1, "#ce0f2e");

      ctx.save();
      // Figma layer blur, softening the shape
      ctx.filter = `blur(${Math.round(r * 0.12)}px)`;
      // Figma drop shadow: #FF2F2F, large blur — the red halo
      ctx.shadowColor = "rgba(255, 47, 47, 0.25)";
      ctx.shadowBlur = r * 0.3;
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }, []);

  // Animation loop
  React.useEffect(() => {
    const loop = (now: number) => {
      if (!lastRef.current) lastRef.current = now;
      const dt = (now - lastRef.current) / 1000;
      lastRef.current = now;
      if (!pausedRef.current) {
        timeRef.current += dt;
        draw();
      }
      rafRef.current = requestAnimationFrame(loop);
    };
    rafRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(rafRef.current);
  }, [draw]);

  // Size canvas to its element, redraw on resize
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      draw();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    return () => ro.disconnect();
  }, [draw]);

  const togglePause = () => {
    pausedRef.current = !pausedRef.current;
    setPaused(pausedRef.current);
  };

  const shuffle = () => {
    orbsRef.current = makeOrbs(3 + Math.floor(Math.random() * 4));
    draw();
  };

  const onBase = (b: Base) => {
    baseRef.current = b;
    setBase(b);
    draw();
  };

  const saveJpg = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "techbbq-background.jpg";
        a.click();
        URL.revokeObjectURL(url);
      },
      "image/jpeg",
      0.92
    );
  };

  return (
    <div>
      <div className="relative h-[60svh] w-full overflow-hidden rounded-2xl">
        <canvas ref={canvasRef} className="block h-full w-full" />
        <div className="absolute bottom-0 left-0 p-7">
          <p className="font-mono text-xs text-surface/70">
            your background · radial #FA7000 → #CE0F2E
          </p>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        <Button variant="outline" size="sm" onClick={shuffle}>
          <Shuffle className="size-4" /> New background
        </Button>
        <div className="flex items-center gap-1 rounded-lg bg-card p-1">
          {(
            [
              ["dark", "Dark", "#0d0d0d"],
              ["deep-red", "Deep red", "#5e101a"],
            ] as const
          ).map(([key, label, swatch]) => (
            <button
              key={key}
              onClick={() => onBase(key)}
              aria-pressed={base === key}
              className={`flex items-center gap-2 rounded-md px-3 py-1.5 text-sm transition-colors ${
                base === key
                  ? "bg-card-2 text-foreground"
                  : "text-muted hover:text-foreground"
              }`}
            >
              <span
                className="size-3 rounded-full border border-border"
                style={{ background: swatch }}
              />
              {label}
            </button>
          ))}
        </div>
        <Button variant="outline" size="sm" onClick={togglePause}>
          {paused ? (
            <>
              <Play className="size-4" /> Play
            </>
          ) : (
            <>
              <Pause className="size-4" /> Pause
            </>
          )}
        </Button>
        <Button size="sm" onClick={saveJpg}>
          <Download className="size-4" /> Save as JPG
        </Button>
      </div>
    </div>
  );
}

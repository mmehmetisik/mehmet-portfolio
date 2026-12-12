// ============================================================
// Intro — opening animation (about 3.7 s, skippable)
// Scattered points drift in and settle into the name, the title
// appears under it, then the curtain lifts onto the hero.
// Canvas 2D, no dependencies. The parent does not mount it when the
// visitor prefers reduced motion.
// ============================================================

import { useCallback, useEffect, useRef, useState } from "react";
import { person } from "../../data/site";

type Particle = {
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  r: number;
  delay: number;
  accent: boolean;
  seed: number;
};

type Drifter = { x: number; y: number; vx: number; vy: number; r: number; a: number };

// seconds
const T_SETTLE = 1.35;
const T_TITLE = 1.85;
const T_OUT = 3.0;
const T_DONE = 3.75;

const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

export function Intro({ onDone }: { onDone: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const doneRef = useRef(false);
  const [phase, setPhase] = useState<"draw" | "title" | "out">("draw");

  const finish = useCallback(() => {
    if (doneRef.current) return;
    doneRef.current = true;
    onDone();
  }, [onDone]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let raf = 0;
    let cancelled = false;
    const timers: number[] = [];

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = window.innerWidth;
    const H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);

    const narrow = W < 700;
    const fs = narrow ? Math.min(W * 0.2, 140) : Math.min(W * 0.11, 170);
    const font = `600 ${fs}px Geist, ui-sans-serif, system-ui, sans-serif`;
    const lines = narrow ? ["Mehmet", "Işık"] : [person.name];
    const lineYs = narrow ? [H / 2 - fs * 0.62, H / 2 + fs * 0.42] : [H / 2 - fs * 0.12];

    const particles: Particle[] = [];
    const drifters: Drifter[] = [];

    // Trace the name on a hidden canvas and keep a sample of its pixels.
    const build = () => {
      const off = document.createElement("canvas");
      off.width = W;
      off.height = H;
      const o = off.getContext("2d");
      if (!o) return;
      o.fillStyle = "#fff";
      o.font = font;
      o.textAlign = "center";
      o.textBaseline = "middle";
      o.letterSpacing = `${-fs * 0.035}px`;
      lines.forEach((line, i) => o.fillText(line, W / 2, lineYs[i]));

      const data = o.getImageData(0, 0, W, H).data;
      const gap = Math.max(3, Math.round(fs / 34));
      const pts: [number, number][] = [];
      for (let y = 0; y < H; y += gap) {
        for (let x = 0; x < W; x += gap) {
          if (data[(y * W + x) * 4 + 3] > 140) pts.push([x, y]);
        }
      }

      const max = narrow ? 1400 : 2600;
      const stride = Math.max(1, pts.length / max);
      const cx = W / 2;
      const cy = H / 2;
      const reach = Math.hypot(W, H) * 0.55;
      for (let i = 0; i < pts.length; i += stride) {
        const [x, y] = pts[Math.floor(i)];
        const angle = Math.random() * Math.PI * 2;
        const dist = reach * (0.35 + Math.random() * 0.75);
        particles.push({
          sx: cx + Math.cos(angle) * dist,
          sy: cy + Math.sin(angle) * dist,
          tx: x,
          ty: y,
          r: 0.55 + Math.random() * 0.9,
          delay: (x / W) * 0.38 + Math.random() * 0.18,
          accent: Math.random() < 0.14,
          seed: Math.random() * 1000,
        });
      }

      const count = narrow ? 70 : 160;
      for (let i = 0; i < count; i++) {
        drifters.push({
          x: Math.random() * W,
          y: Math.random() * H,
          vx: (Math.random() - 0.5) * 0.2,
          vy: (Math.random() - 0.5) * 0.2,
          r: 0.4 + Math.random() * 0.8,
          a: 0.1 + Math.random() * 0.25,
        });
      }
    };

    let t0 = 0;
    const frame = (now: number) => {
      if (cancelled) return;
      if (!t0) t0 = now;
      const t = (now - t0) / 1000;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      const fadeIn = clamp01(t / 0.5);
      const out = clamp01((t - T_OUT) / 0.7);

      ctx.fillStyle = "#ededf0";
      for (const d of drifters) {
        d.x = (d.x + d.vx + W) % W;
        d.y = (d.y + d.vy + H) % H;
        ctx.globalAlpha = d.a * fadeIn * (1 - out);
        ctx.fillRect(d.x, d.y, d.r * 2, d.r * 2);
      }

      for (const p of particles) {
        const u = easeInOutCubic(clamp01((t - 0.2 - p.delay) / T_SETTLE));
        const wobble = (1 - u) * 10;
        let x = p.sx + (p.tx - p.sx) * u + Math.sin(t * 2.2 + p.seed) * wobble;
        let y = p.sy + (p.ty - p.sy) * u + Math.cos(t * 1.9 + p.seed) * wobble;
        if (u >= 1) {
          x += Math.sin(t * 3 + p.seed) * 0.35;
          y += Math.cos(t * 2.6 + p.seed) * 0.35;
        }
        if (out > 0) {
          x += (x - W / 2) * out * 0.16;
          y += (y - H / 2) * out * 0.16 - out * 14;
        }
        ctx.globalAlpha = (0.35 + 0.65 * u) * fadeIn * (1 - out);
        ctx.fillStyle = p.accent ? "#8ea4ff" : "#ededf0";
        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };

    const begin = () => {
      if (cancelled) return;
      build();
      raf = requestAnimationFrame(frame);
      timers.push(window.setTimeout(() => setPhase("title"), T_TITLE * 1000));
      timers.push(window.setTimeout(() => setPhase("out"), T_OUT * 1000));
      timers.push(window.setTimeout(finish, T_DONE * 1000));
    };

    // Wait (briefly) for the display font so the points trace the real letters.
    const fontReady = document.fonts ? document.fonts.load(font) : Promise.resolve();
    const timeout = new Promise((resolve) => window.setTimeout(resolve, 1200));
    Promise.race([fontReady, timeout]).then(begin, begin);

    const root = document.documentElement;
    const previousOverflow = root.style.overflow;
    root.style.overflow = "hidden";

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      timers.forEach((id) => window.clearTimeout(id));
      root.style.overflow = previousOverflow;
    };
  }, [finish]);

  const skip = () => {
    setPhase("out");
    window.setTimeout(finish, 650);
  };

  return (
    <div
      className={`fixed inset-0 z-[100] bg-ink transition-opacity duration-700 ease-out ${
        phase === "out" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />

      <p
        className={`absolute inset-x-0 top-[calc(50%_+_min(20vw,140px)*0.98)] text-center font-mono text-[11px] uppercase tracking-[0.32em] text-mute transition-all duration-1000 ease-out-expo min-[700px]:top-[calc(50%_+_min(11vw,170px)*0.52)] sm:text-sm ${
          phase === "draw" ? "translate-y-3 opacity-0 blur-sm" : "translate-y-0 opacity-100 blur-0"
        }`}
      >
        {person.title}
      </p>

      <button
        type="button"
        onClick={skip}
        className="absolute bottom-6 right-6 rounded-full border border-line-2 px-4 py-2.5 font-mono text-xs text-mute transition-colors hover:border-accent/70 hover:text-fg"
      >
        Skip intro
      </button>

      <span
        aria-hidden="true"
        className="loop absolute bottom-0 left-0 h-px w-full origin-left bg-accent/60"
        style={{ animation: `grow ${T_OUT}s linear both` }}
      />
    </div>
  );
}

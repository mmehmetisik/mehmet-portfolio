// ============================================================
// FieldCanvas — quiet background for the hero
// Slowly drifting points with a little depth; near the cursor they
// link up into a faint network. Pauses when off screen, draws one
// still frame under prefers-reduced-motion.
// ============================================================

import { useEffect, useRef } from "react";

type Dot = { x: number; y: number; vx: number; vy: number; r: number; z: number };

const LINK = 120; // px between two points that may link
const REACH = 190; // px around the cursor where links appear

export function FieldCanvas({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0;
    let H = 0;
    let raf = 0;
    let onScreen = true;
    let dots: Dot[] = [];
    const mouse = { x: -1e4, y: -1e4 };
    const tilt = { x: 0, y: 0 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      W = rect.width;
      H = rect.height;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      const count = Math.min(150, Math.round((W * H) / 12000));
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        r: 0.5 + Math.random() * 1.1,
        z: 0.3 + Math.random() * 0.7,
      }));
    };

    const draw = (move: boolean) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);

      // ease the parallax toward the cursor
      const targetX = mouse.x > -1e3 ? (mouse.x / W - 0.5) * 2 : 0;
      const targetY = mouse.y > -1e3 ? (mouse.y / H - 0.5) * 2 : 0;
      tilt.x += (targetX - tilt.x) * 0.05;
      tilt.y += (targetY - tilt.y) * 0.05;

      const pos = dots.map((d) => {
        if (move) {
          d.x = (d.x + d.vx + W) % W;
          d.y = (d.y + d.vy + H) % H;
        }
        return { x: d.x - tilt.x * d.z * 16, y: d.y - tilt.y * d.z * 16, d };
      });

      // links, only around the cursor
      const near = pos.filter((p) => Math.hypot(p.x - mouse.x, p.y - mouse.y) < REACH);
      ctx.lineWidth = 1;
      for (const a of near) {
        const fade = 1 - Math.hypot(a.x - mouse.x, a.y - mouse.y) / REACH;
        for (const b of pos) {
          if (a === b) continue;
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist > LINK) continue;
          ctx.globalAlpha = (1 - dist / LINK) * fade * 0.35;
          ctx.strokeStyle = "#8ea4ff";
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      ctx.fillStyle = "#ededf0";
      for (const p of pos) {
        const glow = Math.max(0, 1 - Math.hypot(p.x - mouse.x, p.y - mouse.y) / REACH);
        ctx.globalAlpha = 0.14 + 0.3 * p.d.z + glow * 0.4;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      raf = 0;
      if (!onScreen || document.hidden) return;
      draw(true);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!raf && !reduce) raf = requestAnimationFrame(loop);
    };

    const onPointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    const onLeave = () => {
      mouse.x = -1e4;
      mouse.y = -1e4;
    };
    const onResize = () => {
      resize();
      if (reduce) draw(false);
    };
    const onVisibility = () => {
      if (!document.hidden) start();
    };

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) start();
    });

    resize();
    draw(false);
    observer.observe(canvas);
    start();
    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}

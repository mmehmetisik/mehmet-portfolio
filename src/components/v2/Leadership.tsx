// ============================================================
// Leadership — the three current roles as cards that stack while
// the page scrolls (desktop); the covered card dims and shrinks a
// little, like a cut in a video. On phones they simply follow.
// ============================================================

import { useEffect, useRef } from "react";
import { leadership, type Role, type RoleVisual } from "../../data/site";
import { MaskHeading, Reveal, SectionLabel } from "./Reveal";

// ── illustrations (each from a fact in the CV) ────────────────

const teamNodes = Array.from({ length: 10 }, (_, k) => {
  const a = (Math.PI * 2 * k) / 10 - Math.PI / 2;
  return { x: 200 + Math.cos(a) * 140, y: 150 + Math.sin(a) * 92 };
});

function TeamVisual() {
  return (
    <>
      <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {teamNodes.map((n, k) => (
          <line
            key={`l${k}`}
            x1="200"
            y1="150"
            x2={n.x}
            y2={n.y}
            stroke="rgb(142 164 255 / 0.32)"
            strokeWidth="1"
            strokeDasharray="3 5"
            className="loop"
            style={{ animation: "dash 1.6s linear infinite" }}
          />
        ))}
        <circle cx="200" cy="150" r="22" fill="none" stroke="rgb(142 164 255 / 0.25)" />
        <circle cx="200" cy="150" r="8" fill="#8ea4ff" />
        {teamNodes.map((n, k) => (
          <circle
            key={`n${k}`}
            cx={n.x}
            cy={n.y}
            r="5"
            fill="#ededf0"
            className="loop"
            style={{ transformBox: "fill-box", transformOrigin: "center", animation: `softPulse 3s ease-in-out ${k * 0.22}s infinite` }}
          />
        ))}
      </svg>
      <Caption>Ten-person AI team</Caption>
    </>
  );
}

const steps = ["Use case", "Pilot", "Production", "Adoption"];

function AdoptionVisual() {
  return (
    <>
      <div className="absolute inset-0 flex flex-col justify-center px-7 md:px-9">
        <div className="relative">
          <div className="h-px w-full bg-line-2" />
          <span
            className="loop absolute top-1/2 h-1.5 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-linear-to-r from-transparent via-accent to-transparent"
            style={{ animation: "travel 3.2s cubic-bezier(.45,0,.2,1) infinite" }}
          />
          <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between">
            {steps.map((s, i) => (
              <span
                key={s}
                className="loop h-3 w-3 rounded-full border border-accent/80 bg-ink-3"
                style={{ animation: `softPulse 3.2s ease-in-out ${i * 0.8}s infinite` }}
              />
            ))}
          </div>
        </div>
        <div className="mt-5 flex justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-mute">
          {steps.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </div>
      <Caption>From use case to daily use</Caption>
    </>
  );
}

const sites = [
  { x: 78, y: 92 },
  { x: 62, y: 150 },
  { x: 78, y: 208 },
  { x: 322, y: 132 },
  { x: 340, y: 178 },
];

function NetworkVisual() {
  return (
    <>
      <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden="true">
        {sites.map((s, k) => (
          <line
            key={`l${k}`}
            x1={s.x}
            y1={s.y}
            x2="200"
            y2="150"
            stroke="rgb(142 164 255 / 0.35)"
            strokeDasharray="3 5"
            className="loop"
            style={{ animation: "dash 1.2s linear infinite" }}
          />
        ))}
        <rect x="150" y="128" width="100" height="44" rx="12" fill="#0d0d12" stroke="rgb(142 164 255 / 0.6)" />
        <text x="200" y="155" textAnchor="middle" fill="#ededf0" fontSize="14" fontWeight="600" letterSpacing="1">
          HUAYSI
        </text>
        {sites.map((s, k) => (
          <circle
            key={`n${k}`}
            cx={s.x}
            cy={s.y}
            r="6"
            fill="#ededf0"
            className="loop"
            style={{ transformBox: "fill-box", transformOrigin: "center", animation: `softPulse 2.8s ease-in-out ${k * 0.35}s infinite` }}
          />
        ))}
        <text x="70" y="250" textAnchor="middle" fill="#9a9aa6" fontSize="11" fontFamily="Geist Mono, monospace">
          ADANA ASKİ · 3 PLANTS
        </text>
        <text x="330" y="226" textAnchor="middle" fill="#9a9aa6" fontSize="11" fontFamily="Geist Mono, monospace">
          KAYSERİ OSB
        </text>
      </svg>
      <Caption>In production</Caption>
    </>
  );
}

function Caption({ children }: { children: string }) {
  return (
    <p className="absolute bottom-4 left-5 font-mono text-[10px] uppercase tracking-[0.2em] text-dim">{children}</p>
  );
}

function Visual({ kind }: { kind: RoleVisual }) {
  if (kind === "team") return <TeamVisual />;
  if (kind === "adoption") return <AdoptionVisual />;
  return <NetworkVisual />;
}

// ── card ──────────────────────────────────────────────────────

function RoleCard({ role, index }: { role: Role; index: number }) {
  return (
    <div className="grid gap-8 p-7 md:grid-cols-[1.15fr_1fr] md:gap-12 md:p-12">
      <div className="flex flex-col">
        <div className="flex items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.18em] text-mute">
          <span>
            <span className="text-accent">0{index + 1}</span> · {role.org}
          </span>
          <span>{role.period}</span>
        </div>
        <h3 className="mt-8 text-3xl font-semibold leading-tight tracking-[-0.03em] md:text-[2.5rem]">{role.role}</h3>
        <p className="mt-2 text-sm text-dim">{role.orgNote}</p>
        <p className="mt-6 text-lg leading-relaxed text-fg/90">{role.lead}</p>
        <ul className="mt-6 space-y-3 text-[15px] leading-relaxed text-mute">
          {role.points.map((p) => (
            <li key={p} className="flex gap-3">
              <span aria-hidden="true" className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-accent" />
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className="relative min-h-[260px] overflow-hidden rounded-2xl border border-line bg-ink-3">
        <Visual kind={role.visual} />
      </div>
    </div>
  );
}

export function Leadership() {
  const cards = useRef<(HTMLElement | null)[]>([]);

  // Dim and shrink a card as the next one slides over it.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const list = cards.current;
      list.forEach((card, i) => {
        const next = list[i + 1];
        if (!card) return;
        if (!next) {
          card.style.transform = "";
          card.style.filter = "";
          return;
        }
        const a = card.getBoundingClientRect();
        const b = next.getBoundingClientRect();
        const covered = Math.min(1, Math.max(0, (a.bottom - b.top) / a.height));
        card.style.transform = covered > 0 ? `scale(${1 - covered * 0.06})` : "";
        card.style.filter = covered > 0 ? `brightness(${1 - covered * 0.5})` : "";
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section id="leadership" className="scroll-mt-16 py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel index="01" label="Leadership" />
        <MaskHeading
          lines={["From experiment", "to daily use."]}
          className="mt-6 text-5xl font-semibold leading-[1.02] tracking-[-0.04em] md:text-7xl"
        />
        <Reveal delay={200} className="mt-6 max-w-xl text-lg leading-relaxed text-mute">
          <p>Three roles today. In each, the job is the same: find where AI pays off, turn it into a roadmap and take it into daily use.</p>
        </Reveal>

        <div className="mt-16 md:mt-20">
          {leadership.map((r, i) => (
            <article
              key={r.org}
              ref={(el) => {
                cards.current[i] = el;
              }}
              className="mb-6 origin-top rounded-[28px] border border-line bg-ink-2 shadow-[0_-30px_60px_-30px_rgba(0,0,0,0.9)] will-change-transform last:mb-0 md:sticky md:mb-[14vh]"
              style={{ top: `${88 + i * 22}px` }}
            >
              <RoleCard role={r} index={i} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

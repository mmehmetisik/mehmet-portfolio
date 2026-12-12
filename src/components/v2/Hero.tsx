// ============================================================
// Hero — name, headline and the three current roles
// The headline rises letter by letter once `play` turns on
// (right after the intro lifts).
// ============================================================

import type { CSSProperties } from "react";
import { person } from "../../data/site";
import { FieldCanvas } from "./FieldCanvas";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

// Words stay whole (no break inside a word); each letter rises with its own delay.
function Words({ text, start }: { text: string; start: number }) {
  const words = text.split(" ");
  const offsets = words.map((_, i) => words.slice(0, i).reduce((sum, w) => sum + w.length, 0));
  return (
    <>
      {words.map((word, wi) => (
        <span key={`${word}-${wi}`} className="inline-block whitespace-nowrap">
          {Array.from(word).map((ch, ci) => (
            <span key={ci} className="letter" style={delay(start + (offsets[wi] + ci) * 34)}>
              {ch}
            </span>
          ))}
          {wi < words.length - 1 ? " " : null}
        </span>
      ))}
    </>
  );
}

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function Hero({ play }: { play: boolean }) {
  return (
    <section id="top" className={`relative flex min-h-[100svh] items-center overflow-hidden ${play ? "play" : ""}`}>
      <FieldCanvas className="absolute inset-0 h-full w-full" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent to-ink" />

      <div className="relative mx-auto w-full max-w-6xl px-6 pb-28 pt-32">
        <p className="fade-up flex items-center gap-3 text-lg font-medium tracking-tight md:text-xl" style={delay(120)}>
          <span aria-hidden="true" className="h-2 w-2 rounded-full bg-accent shadow-[0_0_18px_4px_rgba(142,164,255,0.45)]" />
          {person.name}
        </p>

        <h1 className="mt-6 text-[clamp(2.75rem,7.4vw,7.25rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
          <span className="sr-only">
            {person.name}, {person.title}
          </span>
          <span aria-hidden="true" className="block overflow-hidden pb-[0.08em]">
            <Words text="AI Transformation" start={220} />
          </span>
          <span aria-hidden="true" className="block overflow-hidden pb-[0.08em] text-mute">
            <Words text="Leader" start={760} />
          </span>
        </h1>

        <p className="fade-up mt-8 max-w-2xl text-xl leading-snug tracking-[-0.01em] text-fg/90 md:text-2xl" style={delay(1000)}>
          AI security and trust, from pilot to production.
        </p>

        <ul className="fade-up mt-8 flex flex-col gap-2 font-mono text-[13px] text-mute sm:flex-row sm:flex-wrap sm:gap-x-8" style={delay(1150)}>
          {person.roles.map((r) => (
            <li key={r.org}>
              <span className="text-fg">{r.role}</span>
              <span className="text-dim"> · </span>
              {r.org}
            </li>
          ))}
        </ul>

        <div className="fade-up mt-12 flex flex-wrap items-center gap-3" style={delay(1300)}>
          <a
            href="#work"
            className="group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-ink transition-transform duration-300 hover:-translate-y-0.5"
          >
            See the work
            <Arrow className="transition-transform duration-300 group-hover:translate-x-0.5" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full border border-line-2 px-6 py-3 text-sm font-medium transition-colors hover:border-accent/70"
          >
            Get in touch
          </a>
        </div>

        <p className="fade-up mt-10 flex items-center gap-2.5 text-sm text-mute" style={delay(1450)}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true" className="shrink-0 text-accent">
            <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" />
            <path d="M9 12l2 2 4-4" strokeLinecap="round" />
          </svg>
          Accepted into Anthropic&rsquo;s Cyber Verification Program
        </p>
      </div>

      <div className="fade-up absolute inset-x-0 bottom-8" style={delay(1650)}>
        <div className="mx-auto flex max-w-6xl items-end justify-between px-6 font-mono text-[11px] uppercase tracking-[0.22em] text-dim">
          <span>{person.location}</span>
          <span className="flex items-center gap-3">
            Scroll
            <span aria-hidden="true" className="relative h-9 w-px overflow-hidden bg-line">
              <span className="loop absolute inset-x-0 top-0 h-1/2 bg-fg/70" style={{ animation: "scrollCue 1.9s cubic-bezier(.65,0,.35,1) infinite" }} />
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}

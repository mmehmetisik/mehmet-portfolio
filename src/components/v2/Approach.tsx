// ============================================================
// Approach — how he leads an AI transformation, in four steps.
// Desktop: the section pins while you scroll; a line fills and the
// steps take turns, like chapters of a video. Phones: a plain list.
// ============================================================

import { useEffect, useRef, useState } from "react";
import { approach } from "../../data/site";
import { MaskHeading, SectionLabel } from "./Reveal";

export function Approach() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const measure = () => {
      raf = 0;
      const el = sectionRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const travel = r.height - window.innerHeight;
      const p = travel > 0 ? -r.top / travel : (window.innerHeight * 0.6 - r.top) / r.height;
      setProgress(Math.min(1, Math.max(0, p)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(measure);
    };
    raf = requestAnimationFrame(measure);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const active = Math.min(approach.length - 1, Math.floor(progress * approach.length));

  return (
    <section id="approach" ref={sectionRef} className="relative scroll-mt-16 border-t border-line md:h-[330vh]">
      <div className="md:sticky md:top-0 md:flex md:h-screen md:items-center">
        <div className="mx-auto w-full max-w-6xl px-6 py-28 md:py-10">
          <SectionLabel index="02" label="Approach" />
          <MaskHeading
            lines={["How I lead", "AI transformation."]}
            className="mt-6 text-4xl font-semibold leading-[1.04] tracking-[-0.035em] md:text-6xl"
          />

          <div className="mt-12 grid gap-10 md:mt-14 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
            <div className="relative">
              <span aria-hidden="true" className="absolute left-3 top-0 h-full w-px bg-line" />
              <span
                aria-hidden="true"
                className="absolute left-3 top-0 w-px bg-accent"
                style={{ height: `${progress * 100}%` }}
              />
              <ol className="relative space-y-2">
                {approach.map((s, i) => {
                  const on = i === active;
                  const done = i <= active;
                  return (
                    <li
                      key={s.title}
                      className={`flex gap-5 py-4 transition-opacity duration-500 ${on ? "opacity-100" : "md:opacity-40"}`}
                    >
                      <span
                        className={`z-10 mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full border font-mono text-[10px] transition-colors duration-500 ${
                          done ? "border-accent bg-accent text-ink" : "border-line-2 bg-ink text-mute"
                        }`}
                      >
                        {i + 1}
                      </span>
                      <div>
                        <p className="text-xl font-semibold tracking-tight md:text-2xl">{s.title}</p>
                        <p className="mt-2 text-[15px] leading-relaxed text-mute md:hidden">{s.text}</p>
                        <p className="mt-3 border-l border-accent/50 pl-4 text-[15px] leading-relaxed text-fg/85 md:hidden">
                          {s.proof}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="relative hidden min-h-[22rem] md:block" aria-live="polite">
              {approach.map((s, i) => (
                <div
                  key={s.title}
                  aria-hidden={i !== active}
                  className={`absolute inset-0 transition-all duration-700 ease-out-expo ${
                    i === active ? "translate-y-0 opacity-100 blur-0" : "pointer-events-none translate-y-6 opacity-0 blur-sm"
                  }`}
                >
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Step 0{i + 1}</p>
                  <p className="mt-5 text-3xl font-semibold leading-tight tracking-[-0.03em]">{s.title}</p>
                  <p className="mt-5 text-lg leading-relaxed text-mute">{s.text}</p>
                  <div className="mt-8 rounded-2xl border border-line bg-ink-2 p-6">
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-dim">In practice</p>
                    <p className="mt-3 text-[17px] leading-relaxed">{s.proof}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// Work — enterprise data products from the CV, with a soft light
// that follows the cursor across each card
// ============================================================

import type { PointerEvent, ReactNode } from "react";
import { work, type WorkItem } from "../../data/site";
import { useInView } from "../../hooks/useInView";
import { MaskHeading, Reveal, SectionLabel } from "./Reveal";

function SpotCard({ children }: { children: ReactNode }) {
  const onMove = (e: PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };
  return (
    <article
      onPointerMove={onMove}
      className="spot h-full overflow-hidden rounded-[28px] border border-line bg-ink-2 transition-colors duration-500 hover:border-line-2"
    >
      {children}
    </article>
  );
}

// NLQ platform: time to read a 12,000-table schema, before and after
function SpeedVisual() {
  const [ref, inView] = useInView<HTMLDivElement>(0.4);
  const bars = [
    { label: "Before", value: "~70 min", width: "100%", strong: false },
    { label: "After", value: "13 s", width: "1.2%", strong: true },
  ];
  return (
    <div ref={ref} className="space-y-4 rounded-2xl border border-line bg-ink-3 p-6">
      {bars.map((b, i) => (
        <div key={b.label}>
          <div className="flex justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-mute">
            <span>{b.label}</span>
            <span className={b.strong ? "text-accent" : ""}>{b.value}</span>
          </div>
          <div className="mt-2 h-2 rounded-full bg-white/[0.04]">
            <div
              className={`h-2 min-w-2 origin-left rounded-full ${b.strong ? "bg-accent" : "bg-fg/35"}`}
              style={{
                width: b.width,
                transform: inView ? "scaleX(1)" : "scaleX(0)",
                transition: `transform 1.6s cubic-bezier(0.16,1,0.3,1) ${i * 250}ms`,
              }}
            />
          </div>
        </div>
      ))}
      <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-dim">Reading a 12,000-table schema</p>
    </div>
  );
}

// CrossDB: one question across several sources, no data moved
function SourcesVisual() {
  const sources = ["PostgreSQL", "SQL Server", "Excel", "Cloud"];
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-line bg-ink-3 p-6">
      <ul className="flex flex-col gap-2">
        {sources.map((s) => (
          <li key={s} className="rounded-full border border-line-2 px-3 py-1 font-mono text-[11px] text-mute">
            {s}
          </li>
        ))}
      </ul>
      <div className="relative h-24 flex-1">
        <svg viewBox="0 0 100 96" preserveAspectRatio="none" className="absolute inset-0 h-full w-full" aria-hidden="true">
          {[12, 36, 60, 84].map((y) => (
            <path
              key={y}
              d={`M0 ${y} C 45 ${y}, 55 48, 100 48`}
              fill="none"
              stroke="rgb(142 164 255 / 0.45)"
              strokeDasharray="2 3"
              vectorEffect="non-scaling-stroke"
              className="loop"
              style={{ animation: "dash 1.4s linear infinite" }}
            />
          ))}
        </svg>
      </div>
      <span className="rounded-xl border border-accent/60 px-3 py-2 text-center text-xs leading-snug">
        One
        <br />
        question
      </span>
    </div>
  );
}

// SAP HANA series: code calculates, AI proposes, a person approves
function ApproveVisual() {
  const steps = ["Code calculates", "AI proposes", "Person approves"];
  const apps = ["Treasury", "Tax", "Accounting", "Controlling", "Sales"];
  return (
    <div className="rounded-2xl border border-line bg-ink-3 px-6 pb-6 pt-9">
      <div className="relative h-10">
        <div className="absolute inset-x-[8%] top-1/2 h-px bg-line-2" />
        <span
          className="loop absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_14px_3px_rgba(142,164,255,0.55)]"
          style={{ animation: "travel 3.6s cubic-bezier(.45,0,.2,1) infinite" }}
        />
        {steps.map((s, i) => (
          <span
            key={s}
            className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/80 bg-ink-3"
            style={{ left: `${15 + i * 35}%` }}
          />
        ))}
      </div>
      <div className="relative h-6 font-mono text-[10px] uppercase tracking-[0.12em] text-mute">
        {steps.map((s, i) => (
          <span
            key={s}
            className={`absolute -translate-x-1/2 whitespace-nowrap ${i === 2 ? "text-accent" : ""}`}
            style={{ left: `${15 + i * 35}%` }}
          >
            {s}
          </span>
        ))}
      </div>
      <ul className="mt-6 flex flex-wrap gap-2">
        {apps.map((a) => (
          <li key={a} className="rounded-full border border-line-2 px-3 py-1 font-mono text-[11px] text-mute">
            {a}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Visual({ kind }: { kind: WorkItem["visual"] }) {
  if (kind === "approve") return <ApproveVisual />;
  return kind === "speed" ? <SpeedVisual /> : <SourcesVisual />;
}

function Stats({ item }: { item: WorkItem }) {
  // Wide card: long figures ("5,715 / 5,715") read better as rows.
  if (item.wide) {
    return (
      <dl>
        {item.stats.map((s) => (
          <div key={s.k} className="flex flex-col-reverse gap-1 border-t border-line py-4 sm:flex-row-reverse sm:items-baseline sm:justify-end sm:gap-6">
            <dt className="text-sm leading-snug text-mute">{s.v}</dt>
            <dd className="whitespace-nowrap text-2xl font-semibold tabular-nums tracking-[-0.02em] sm:w-48 sm:shrink-0">{s.k}</dd>
          </div>
        ))}
      </dl>
    );
  }
  return (
    <dl className={`grid gap-6 ${item.stats.length > 2 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
      {item.stats.map((s) => (
        <div key={s.k} className="flex flex-col-reverse gap-1 border-t border-line pt-4">
          <dt className="text-sm leading-snug text-mute">{s.v}</dt>
          <dd className="text-2xl font-semibold tabular-nums tracking-[-0.02em] md:text-[1.7rem]">{s.k}</dd>
        </div>
      ))}
    </dl>
  );
}

export function Work() {
  return (
    <section id="work" className="scroll-mt-16 py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel index="04" label="Selected work" />
        <MaskHeading
          lines={["Built to run", "at enterprise scale."]}
          className="mt-6 text-5xl font-semibold leading-[1.02] tracking-[-0.04em] md:text-7xl"
        />

        <div className="mt-16 grid gap-5 md:grid-cols-2">
          {work.map((w, i) =>
            w.wide ? (
              <Reveal key={w.name} className="md:col-span-2">
                <SpotCard>
                  <div className="grid gap-10 p-7 md:grid-cols-[1.1fr_1fr] md:p-12">
                    <div className="flex flex-col">
                      <p className="font-mono text-xs uppercase tracking-[0.18em] text-mute">{w.kind}</p>
                      <h3 className="mt-6 text-4xl font-semibold tracking-[-0.035em] md:text-5xl">{w.name}</h3>
                      <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-mute">{w.text}</p>
                      <div className="mt-auto pt-10">
                        <Stats item={w} />
                      </div>
                    </div>
                    <div className="flex items-center">
                      <div className="w-full">
                        <Visual kind={w.visual} />
                      </div>
                    </div>
                  </div>
                </SpotCard>
              </Reveal>
            ) : (
              <Reveal key={w.name} delay={i * 120}>
                <SpotCard>
                  <div className="flex h-full flex-col p-7 md:p-10">
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-mute">{w.kind}</p>
                    <h3 className="mt-6 text-3xl font-semibold tracking-[-0.03em] md:text-4xl">{w.name}</h3>
                    <p className="mt-4 text-[15px] leading-relaxed text-mute">{w.text}</p>
                    <div className="mt-8">
                      <Visual kind={w.visual} />
                    </div>
                    <div className="mt-auto pt-8">
                      <Stats item={w} />
                    </div>
                  </div>
                </SpotCard>
              </Reveal>
            )
          )}
        </div>
      </div>
    </section>
  );
}

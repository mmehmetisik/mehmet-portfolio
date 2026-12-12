// ============================================================
// Research — published benchmarks and the M.Sc. thesis
// ============================================================

import { research, thesis } from "../../data/site";
import { MaskHeading, Reveal, SectionLabel } from "./Reveal";

export function Research() {
  return (
    <section id="research" className="scroll-mt-16 border-t border-line py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel index="05" label="Research" />
        <MaskHeading
          lines={["I measure which AI claims", "survive contact with reality."]}
          className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.035em] md:text-6xl"
        />

        <div className="mt-16">
          {research.map((r, i) => (
            <Reveal
              key={r.name}
              delay={i * 100}
              className="grid gap-8 border-t border-line py-12 md:grid-cols-[1fr_1.35fr] md:gap-16 md:py-14"
            >
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-mute">{r.period}</p>
                <h3 className="mt-4 text-2xl font-semibold leading-snug tracking-[-0.02em] md:text-3xl">{r.name}</h3>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {r.tags.map((t) => (
                    <li key={t} className="rounded-full border border-line px-3 py-1 text-xs text-mute">
                      {t}
                    </li>
                  ))}
                </ul>
                {r.link && (
                  <a
                    href={r.link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-6 inline-flex items-center gap-1 text-sm text-accent transition-colors hover:text-accent-2"
                  >
                    {r.link.label} ↗
                  </a>
                )}
              </div>
              <div>
                <p className="text-2xl leading-snug tracking-[-0.015em] md:text-[1.75rem]">{r.question}</p>
                <p className="mt-5 text-[15px] leading-relaxed text-mute">{r.text}</p>
                <dl className="mt-8 grid grid-cols-2 gap-6">
                  {r.figures.map((f) => (
                    <div key={f.k} className="flex flex-col-reverse gap-1 border-t border-line pt-4">
                      <dt className="text-sm leading-snug text-mute">{f.v}</dt>
                      <dd className="text-3xl font-semibold tabular-nums tracking-[-0.03em]">{f.k}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-6 rounded-[24px] border border-line bg-ink-2 p-7 md:p-10">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-mute">{thesis.degree}</p>
          <p className="mt-4 max-w-3xl text-xl leading-snug tracking-[-0.01em] md:text-2xl">{thesis.title}</p>
          <p className="mt-3 text-[15px] text-mute">{thesis.note}</p>
        </Reveal>
      </div>
    </section>
  );
}

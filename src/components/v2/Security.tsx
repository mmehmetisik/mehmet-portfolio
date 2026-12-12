// ============================================================
// Security — AI security and trust (from the CV)
// The platform card with its three-gate illustration, then the
// principles behind it.
// ============================================================

import { security } from "../../data/site";
import { MaskHeading, Reveal, SectionLabel } from "./Reveal";

// A request passes three gates: user input, generated SQL, model output.
function GatesVisual() {
  const gates = ["Input", "SQL", "Output"];
  return (
    <div className="relative rounded-2xl border border-line bg-ink-3 px-6 pb-6 pt-10">
      <div className="relative h-16">
        <div className="absolute inset-x-0 top-1/2 h-px bg-line-2" />
        <span
          className="loop absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent shadow-[0_0_14px_3px_rgba(142,164,255,0.55)]"
          style={{ animation: "travel 3.4s cubic-bezier(.45,0,.2,1) infinite" }}
        />
        {gates.map((g, i) => (
          <span
            key={g}
            className="absolute top-0 h-full w-[3px] -translate-x-1/2 rounded-full bg-fg/80"
            style={{ left: `${20 + i * 30}%` }}
          />
        ))}
      </div>
      <div className="relative mt-3 h-10 font-mono text-[10px] uppercase tracking-[0.14em] text-mute">
        {gates.map((g, i) => (
          <span key={g} className="absolute -translate-x-1/2 whitespace-nowrap text-center" style={{ left: `${20 + i * 30}%` }}>
            {g} gate
            {g === "SQL" && <span className="mt-1 block text-accent">fail-closed</span>}
          </span>
        ))}
      </div>
    </div>
  );
}

function Shield() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true" className="shrink-0 text-accent">
      <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" />
      <path d="M9 12l2 2 4-4" strokeLinecap="round" />
    </svg>
  );
}

export function Security() {
  const { platform } = security;

  return (
    <section id="security" className="scroll-mt-16 border-t border-line py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel index="03" label="AI security" />
        <MaskHeading
          lines={["AI security and trust", "run through my work."]}
          className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.035em] md:text-6xl"
        />
        <Reveal delay={150} className="mt-6 max-w-2xl text-lg leading-relaxed text-mute">
          <p>{security.intro}</p>
        </Reveal>

        <Reveal className="mt-14">
          <div className="grid gap-10 rounded-[28px] border border-line bg-ink-2 p-7 md:grid-cols-[1.1fr_1fr] md:p-12">
            <div className="flex flex-col">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-mute">{platform.kind}</p>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-fg/90">{platform.text}</p>
              <dl className="mt-auto grid gap-6 pt-10 sm:grid-cols-3">
                {platform.stats.map((s) => (
                  <div key={s.k} className="flex flex-col-reverse gap-1 border-t border-line pt-4">
                    <dt className="text-sm leading-snug text-mute">{s.v}</dt>
                    <dd className="text-2xl font-semibold tabular-nums tracking-[-0.02em] md:text-[1.7rem]">{s.k}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="flex items-center">
              <div className="w-full">
                <GatesVisual />
              </div>
            </div>
          </div>
        </Reveal>

        <ol className="mt-5 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {security.principles.map((p, i) => (
            <Reveal as="li" key={p.title} delay={(i % 3) * 100} className="rounded-[24px] border border-line bg-ink-2 p-7">
              <span className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-5 text-xl font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-3 text-[15px] leading-relaxed text-mute">{p.text}</p>
            </Reveal>
          ))}
        </ol>

        <Reveal className="mt-10 flex items-center gap-3 text-[15px] text-mute">
          <Shield />
          <p>{security.note}</p>
        </Reveal>
      </div>
    </section>
  );
}

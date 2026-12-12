// ============================================================
// Contact — closing call to action and footer
// ============================================================

import { person } from "../../data/site";
import { Arrow } from "./Hero";
import { MaskHeading, Reveal, SectionLabel } from "./Reveal";

export function Contact({ onReplay }: { onReplay: () => void }) {
  return (
    <footer id="contact" className="scroll-mt-16 border-t border-line">
      <div className="mx-auto max-w-6xl px-6 pb-12 pt-28 md:pt-40">
        <SectionLabel index="08" label="Contact" />
        <MaskHeading
          lines={["Get in touch."]}
          as="h2"
          className="mt-6 text-6xl font-semibold tracking-[-0.045em] md:text-8xl"
        />

        <Reveal delay={150} className="mt-10">
          <a href={`mailto:${person.email}`} className="group inline-flex items-center gap-3 text-2xl font-medium tracking-tight md:text-4xl">
            <span className="bg-linear-to-r from-fg to-fg bg-[length:0%_1px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
              {person.email}
            </span>
            <Arrow className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
          <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-dim">{person.location}</p>
        </Reveal>

        <Reveal delay={250} className="mt-10 flex flex-wrap gap-3">
          <a
            href={person.cv}
            download
            className="rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-ink transition-transform duration-300 hover:-translate-y-0.5"
          >
            Download CV
          </a>
          {person.socials.map((s) => (
            <a
              key={s.label}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-line-2 px-5 py-2.5 text-sm text-mute transition-colors hover:border-accent/70 hover:text-fg"
            >
              {s.label} ↗
            </a>
          ))}
        </Reveal>

        <div className="mt-28 flex flex-col gap-4 border-t border-line pt-8 font-mono text-xs text-dim sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 {person.name}</span>
          <div className="flex gap-6">
            <button type="button" onClick={onReplay} className="transition-colors hover:text-fg">
              Replay intro
            </button>
            <a href="#top" className="transition-colors hover:text-fg">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

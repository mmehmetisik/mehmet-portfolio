// ============================================================
// Journey — experience and education, newest first
// ============================================================

import { education, experience, type JourneyItem } from "../../data/site";
import { MaskHeading, Reveal, SectionLabel } from "./Reveal";

function Column({ title, items }: { title: string; items: JourneyItem[] }) {
  return (
    <div>
      <Reveal as="h3" className="font-mono text-xs uppercase tracking-[0.18em] text-mute">
        {title}
      </Reveal>
      <ol className="mt-6 border-t border-line">
        {items.map((it, i) => (
          <Reveal
            as="li"
            key={`${it.title}-${it.years}`}
            delay={i * 70}
            className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-line py-5"
          >
            <span className="pt-0.5 font-mono text-xs text-dim">{it.years}</span>
            <div>
              <p className="text-[17px] font-medium leading-snug tracking-tight">{it.title}</p>
              <p className="mt-1 text-sm text-mute">{it.org}</p>
              {it.note && <p className="mt-1 text-sm text-dim">{it.note}</p>}
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}

export function Journey() {
  return (
    <section id="journey" className="scroll-mt-16 border-t border-line py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel index="06" label="Journey" />
        <MaskHeading
          lines={["I have run an operation,", "and shipped AI into one."]}
          className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-[-0.035em] md:text-6xl"
        />
        <div className="mt-16 grid gap-14 md:grid-cols-2 md:gap-16">
          <Column title="Experience" items={experience} />
          <Column title="Education" items={education} />
        </div>
      </div>
    </section>
  );
}

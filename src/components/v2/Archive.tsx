// ============================================================
// Archive — every project from data/projects.ts as a quiet,
// filterable index list
// ============================================================

import { useState } from "react";
import { projectCategories, projects, type Project, type ProjectCategory } from "../../data/projects";
import { MaskHeading, Reveal, SectionLabel } from "./Reveal";

const FIRST = 8;

function Links({ p }: { p: Project }) {
  const items = [
    { href: p.links?.github, label: "GitHub" },
    { href: p.links?.kaggle, label: "Kaggle" },
    { href: p.links?.kaggle_writeup, label: "Writeup" },
    { href: p.links?.demo, label: "Demo" },
  ].filter((l): l is { href: string; label: string } => Boolean(l.href));

  return (
    <span className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
      {items.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" className="text-mute transition-colors hover:text-accent">
          {l.label} ↗
        </a>
      ))}
    </span>
  );
}

export function Archive() {
  const [filter, setFilter] = useState<ProjectCategory | "All">("All");
  const [showAll, setShowAll] = useState(false);

  const list = filter === "All" ? projects : projects.filter((p) => p.category === filter);
  const shown = showAll ? list : list.slice(0, FIRST);
  const chips: (ProjectCategory | "All")[] = ["All", ...projectCategories];

  const pick = (c: ProjectCategory | "All") => {
    setFilter(c);
    setShowAll(false);
  };

  return (
    <section id="archive" className="scroll-mt-16 border-t border-line py-28 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <SectionLabel index="07" label="Archive" />
        <MaskHeading
          lines={["The full archive."]}
          className="mt-6 text-4xl font-semibold tracking-[-0.035em] md:text-6xl"
        />
        <Reveal delay={150} className="mt-5 text-lg text-mute">
          <p>{projects.length} projects, from Kaggle competitions to production AI systems.</p>
        </Reveal>

        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {chips.map((c) => {
            const count = c === "All" ? projects.length : projects.filter((p) => p.category === c).length;
            const active = filter === c;
            return (
              <button
                key={c}
                type="button"
                aria-pressed={active}
                onClick={() => pick(c)}
                className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                  active ? "border-accent/70 bg-accent/10 text-fg" : "border-line text-mute hover:border-line-2 hover:text-fg"
                }`}
              >
                {c}
                <span className="ml-2 font-mono text-xs opacity-60">{count}</span>
              </button>
            );
          })}
        </div>

        <ul className="mt-8 border-t border-line">
          {shown.map((p) => (
            <li
              key={p.title}
              className="group grid gap-2 border-b border-line py-5 transition-colors duration-300 hover:bg-white/[0.02] md:grid-cols-[10rem_1fr_11rem_auto] md:items-baseline md:gap-6 md:px-3"
            >
              <span className="font-mono text-xs text-dim">{p.year}</span>
              <div className="transition-transform duration-500 ease-out-expo group-hover:translate-x-1">
                <p className="text-[17px] font-medium tracking-tight">{p.title}</p>
                <p className="mt-1 text-sm text-mute">{p.subtitle}</p>
              </div>
              <span className="font-mono text-xs text-mute">{p.category}</span>
              <Links p={p} />
            </li>
          ))}
        </ul>

        {list.length > FIRST && (
          <div className="mt-10">
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              className="rounded-full border border-line-2 px-6 py-3 text-sm transition-colors hover:border-accent/70"
            >
              {showAll ? "Show fewer" : `Show all ${list.length}`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}

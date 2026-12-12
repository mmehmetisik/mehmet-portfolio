// ============================================================
// Recognition — a slow ticker of recognitions (pauses on hover)
// ============================================================

import { recognition } from "../../data/site";

function Spark() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true" className="shrink-0 text-accent">
      <path d="M12 2l1.9 7.1L21 12l-7.1 2.9L12 22l-1.9-7.1L3 12l7.1-2.9z" fill="currentColor" />
    </svg>
  );
}

export function Recognition() {
  const row = (copy: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={copy || undefined}>
      {recognition.map((item) => (
        <li key={item} className="flex items-center gap-5 whitespace-nowrap px-7 text-lg tracking-tight text-fg/85 md:text-xl">
          <Spark />
          {item}
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="Recognition" className="marquee relative overflow-hidden border-y border-line py-7 md:py-9">
      <div className="marquee-track flex w-max">
        {row(false)}
        {row(true)}
      </div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-linear-to-r from-ink to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-linear-to-l from-ink to-transparent" />
    </section>
  );
}

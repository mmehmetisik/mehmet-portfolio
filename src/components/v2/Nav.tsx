// ============================================================
// Nav — fixed top bar; glass background once the page scrolls
// ============================================================

import { useEffect, useRef, useState } from "react";
import { person } from "../../data/site";

const links = [
  { href: "#leadership", label: "Leadership" },
  { href: "#approach", label: "Approach" },
  { href: "#security", label: "Security" },
  { href: "#work", label: "Work" },
  { href: "#research", label: "Research" },
  { href: "#contact", label: "Contact" },
];

export function Nav({ show }: { show: boolean }) {
  const [scrolled, setScrolled] = useState(() => window.scrollY > 24);
  const [open, setOpen] = useState(false);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      // reading progress: a hairline under the bar
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-700 ease-out-expo ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-4 opacity-0"
      } ${solid ? "border-line bg-ink/75 backdrop-blur-xl" : "border-transparent"}`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="group flex items-center gap-3" onClick={() => setOpen(false)}>
          <span className="grid h-8 w-8 place-items-center rounded-lg border border-line-2 font-mono text-[11px] tracking-wider transition-colors group-hover:border-accent/70">
            MI
          </span>
          <span className="hidden text-sm font-medium tracking-tight lg:block">{person.name}</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="rounded-full px-3 py-2 text-sm text-mute transition-colors hover:text-fg">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href={person.cv}
            download
            className="hidden rounded-full border border-line-2 px-4 py-2 text-sm transition-colors hover:border-accent/70 sm:inline-flex"
          >
            Download CV
          </a>
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="grid h-11 w-11 place-items-center rounded-full border border-line-2 md:hidden"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 8h16M4 16h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      <span
        ref={bar}
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-px origin-left bg-accent/80"
        style={{ transform: "scaleX(0)" }}
      />

      {open && (
        <div className="border-t border-line md:hidden">
          <ul className="mx-auto max-w-6xl px-6 py-3">
            {links.map((l) => (
              <li key={l.href}>
                <a href={l.href} onClick={() => setOpen(false)} className="block py-3 text-lg tracking-tight">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a href={person.cv} download className="block py-3 text-lg tracking-tight text-accent">
                Download CV
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}

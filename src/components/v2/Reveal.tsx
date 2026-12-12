// ============================================================
// Reveal helpers — fade/blur in on scroll, and headlines whose
// lines slide up out of a mask (the "video title" motion).
// ============================================================

import type { CSSProperties, ElementType, ReactNode } from "react";
import { useInView } from "../../hooks/useInView";

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  delay?: number;
  className?: string;
};

export function Reveal({ children, as: Tag = "div", delay = 0, className = "" }: RevealProps) {
  const [ref, inView] = useInView<HTMLElement>();
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? "is-in" : ""} ${className}`}
      style={{ "--d": `${delay}ms` } as CSSProperties}
    >
      {children}
    </Tag>
  );
}

type HeadingProps = {
  lines: string[];
  as?: ElementType;
  className?: string;
  delay?: number;
};

export function MaskHeading({ lines, as: Tag = "h2", className = "", delay = 0 }: HeadingProps) {
  const [ref, inView] = useInView<HTMLElement>();
  return (
    <Tag ref={ref} className={`${className} ${inView ? "is-in" : ""}`}>
      {lines.map((line, i) => (
        <span key={line} className="mask-line">
          <span style={{ "--d": `${delay + i * 110}ms` } as CSSProperties}>{line}</span>
        </span>
      ))}
    </Tag>
  );
}

export function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <Reveal className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.22em] text-mute">
      <span className="text-accent">{index}</span>
      <span className="h-px w-10 bg-line-2" aria-hidden="true" />
      <span>{label}</span>
    </Reveal>
  );
}

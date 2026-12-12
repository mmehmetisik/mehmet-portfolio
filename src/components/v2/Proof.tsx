// ============================================================
// Proof — four numbers from the CV, counting up into view
// ============================================================

import { useEffect, useState, type CSSProperties } from "react";
import { proof, type ProofStat } from "../../data/site";
import { useInView } from "../../hooks/useInView";

const finalText = (s: ProofStat) => `${s.prefix ?? ""}${s.to.toFixed(s.decimals ?? 0)}${s.suffix ?? ""}`;

function Counter({ stat, run }: { stat: ProofStat; run: boolean }) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!run) return;
    let raf = 0;
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / 1700);
      setValue(stat.to * (1 - Math.pow(1 - t, 4)));
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [run, stat.to]);

  return (
    <span aria-hidden="true">
      {stat.prefix ?? ""}
      {value.toFixed(stat.decimals ?? 0)}
      {stat.suffix ?? ""}
    </span>
  );
}

export function Proof() {
  const [ref, inView] = useInView<HTMLDivElement>(0.3);

  return (
    <section aria-label="In numbers" className="border-y border-line">
      <div ref={ref} className="mx-auto grid max-w-6xl grid-cols-2 lg:grid-cols-4">
        {proof.map((s, i) => (
          <div
            key={s.label}
            className={`reveal border-line px-6 py-10 md:py-14 ${inView ? "is-in" : ""} ${i % 2 === 1 ? "border-l" : ""} ${
              i >= 2 ? "border-t lg:border-t-0" : ""
            } ${i === 2 ? "lg:border-l" : ""}`}
            style={{ "--d": `${i * 120}ms` } as CSSProperties}
          >
            <p className="text-5xl font-semibold tabular-nums tracking-[-0.04em] md:text-6xl">
              <Counter stat={s} run={inView} />
              <span className="sr-only">{finalText(s)}</span>
            </p>
            <p className="mt-3 max-w-[15rem] text-sm leading-relaxed text-mute">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

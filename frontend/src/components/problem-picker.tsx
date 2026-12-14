"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { PrefillLink } from "@/components/inquiry-prefill";
import { buttonStyles } from "@/components/ui";
import { problems } from "@/lib/content";

/* A radio group: arrow keys move and select, Tab leaves the group. */
export function ProblemPicker({ labelledBy }: { labelledBy: string }) {
  const [selected, setSelected] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const current = problems[selected];

  function onKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    const keys: Record<string, number> = {
      ArrowDown: 1,
      ArrowRight: 1,
      ArrowUp: -1,
      ArrowLeft: -1,
    };
    let next: number | undefined;
    if (event.key in keys) {
      next = (selected + keys[event.key] + problems.length) % problems.length;
    } else if (event.key === "Home") {
      next = 0;
    } else if (event.key === "End") {
      next = problems.length - 1;
    }
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    refs.current[next]?.focus();
  }

  return (
    <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-start gap-[clamp(24px,4vw,48px)] compact:grid-cols-1">
      <div
        role="radiogroup"
        aria-labelledby={labelledBy}
        className="grid gap-2.5 max-sm:gap-2"
        onKeyDown={onKeyDown}
      >
        {problems.map((problem, index) => {
          const checked = index === selected;
          return (
            <button
              key={problem.id}
              ref={(node) => {
                refs.current[index] = node;
              }}
              type="button"
              role="radio"
              aria-checked={checked}
              tabIndex={checked ? 0 : -1}
              onClick={() => setSelected(index)}
              className={`relative flex min-h-16 w-full cursor-pointer items-center rounded-control border-[1.5px] py-3.5 pr-5 pl-14 text-left text-[1.0625rem] leading-[1.35] transition-colors max-sm:min-h-[52px] max-sm:py-2 max-sm:pl-12 max-sm:text-[1rem] max-sm:before:left-4 before:absolute before:top-1/2 before:left-5 before:size-5 before:-translate-y-1/2 before:rounded-full before:border-2 ${checked ? "border-white bg-white font-semibold text-navy before:border-navy before:bg-[radial-gradient(circle,var(--color-marigold)_0_5px,transparent_5.5px)]" : "border-white/20 bg-white/5 font-medium text-white before:border-white/60 hover:border-white/40 hover:bg-white/10"}`}
            >
              {problem.label}
            </button>
          );
        })}
      </div>
      <div
        aria-live="polite"
        className="rounded-panel bg-paper p-[clamp(20px,4vw,48px)] text-ink shadow-[0_18px_40px_-24px_rgb(10_18_36/0.55)] [&_:focus-visible]:outline-navy [&_:focus-visible]:shadow-[0_0_0_6px_rgb(232_176_75/0.55)]"
      >
        <div key={current.id} className="motion-safe:animate-fade-up">
          <p className="mb-3.5 inline-block rounded-[6px] bg-sage px-3 py-1 text-[0.9375rem] font-semibold">
            {current.kind}
          </p>
          <h3 className="max-w-[22ch] text-[clamp(1.5rem,2.4vw,1.95rem)] leading-[1.2]">
            {current.title}
          </h3>
          <div className="mt-7 mb-8 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-line pt-6 max-sm:mt-5 max-sm:mb-6 max-sm:gap-y-4 max-sm:pt-5 phone:grid-cols-1">
            <div>
              <h4 className="mb-2 font-sans text-[1rem] font-bold text-navy">
                What we’d look at first
              </h4>
              <p className="text-[1.0625rem]">{current.look}</p>
            </div>
            <div>
              <h4 className="mb-2 font-sans text-[1rem] font-bold text-navy">
                What could be built
              </h4>
              <p className="text-[1.0625rem]">{current.build}</p>
            </div>
          </div>
        </div>
        <PrefillLink
          service={current.service}
          message={current.message}
          className={buttonStyles.primary}
        >
          Talk about this
        </PrefillLink>
      </div>
    </div>
  );
}

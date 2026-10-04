"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type TouchEvent,
} from "react";

type CorporateProject = { slug: string; name: string; image: string };

export function CorporateProjectCarousel({
  projects,
}: {
  projects: CorporateProject[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const slideId = useId();
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const swiped = useRef(false);
  const project = projects[activeIndex];

  function move(direction: number) {
    setActiveIndex(
      (current) => (current + direction + projects.length) % projects.length,
    );
  }

  function onControlKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey)
      return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1);
    }
  }

  function onTouchStart(event: TouchEvent<HTMLDivElement>) {
    swiped.current = false;
    const touch = event.touches[0];
    touchStart.current =
      event.touches.length === 1
        ? { x: touch.clientX, y: touch.clientY }
        : null;
  }

  function onTouchEnd(event: TouchEvent<HTMLDivElement>) {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    const distanceX = touch.clientX - start.x;
    const distanceY = touch.clientY - start.y;
    if (
      Math.abs(distanceX) >= 48 &&
      Math.abs(distanceX) > Math.abs(distanceY) * 1.25
    ) {
      swiped.current = true;
      move(distanceX < 0 ? 1 : -1);
    }
  }

  if (!project) return null;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Featured corporate projects"
      className="relative min-w-0"
    >
      <div className="mb-4 flex items-center justify-between gap-4 text-[0.75rem] text-[#b9c8df]">
        <span className="font-semibold tracking-[0.08em]">
          FROM MY PROFESSIONAL PORTFOLIO
        </span>
        <span aria-hidden="true" className="shrink-0 tabular-nums">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(projects.length).padStart(2, "0")}
        </span>
      </div>

      <div
        id={slideId}
        role="group"
        aria-roledescription="slide"
        aria-label={`${project.name}, ${activeIndex + 1} of ${projects.length}`}
        className="touch-pan-y"
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onTouchCancel={() => {
          touchStart.current = null;
          swiped.current = false;
        }}
        onClickCapture={(event) => {
          if (swiped.current) {
            event.preventDefault();
            event.stopPropagation();
            swiped.current = false;
          }
        }}
      >
        <Link
          href={`/work/${project.slug}`}
          aria-label={`View ${project.name} project details`}
          className="group block overflow-hidden rounded-lg border border-white/15 bg-white shadow-[0_24px_60px_#00000030]"
        >
          <div className="relative aspect-[1.65] overflow-hidden">
            {projects.map((item, index) => (
              <Image
                key={item.slug}
                src={item.image}
                alt={
                  index === activeIndex
                    ? `${item.name} corporate website homepage`
                    : ""
                }
                aria-hidden={index !== activeIndex}
                width={1280}
                height={800}
                preload={index === 0}
                loading={index === 0 ? undefined : "eager"}
                sizes="(max-width: 800px) 100vw, 45vw"
                className={`absolute inset-0 h-full w-full object-cover object-top transition-[opacity,transform] duration-500 group-hover:scale-[1.03] motion-reduce:transition-none ${index === activeIndex ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
          <div className="flex items-center justify-between gap-6 border-t border-line px-6 py-5 text-ink phone:px-4">
            <div>
              <p className="mb-1 text-[0.75rem] font-semibold tracking-[0.06em] text-muted">
                CORPORATE BRAND WEBSITE
              </p>
              <h2 className="text-[1.75rem] tracking-[-0.025em]">
                {project.name}
              </h2>
            </div>
            <span
              aria-hidden="true"
              className="grid size-10 shrink-0 place-items-center rounded-full border border-line text-accent transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white"
            >
              ↗
            </span>
          </div>
        </Link>
      </div>

      <div
        className="mt-4 flex items-center justify-between gap-3"
        onKeyDown={onControlKeyDown}
      >
        <div
          role="group"
          aria-label="Choose a corporate project"
          className="flex items-center"
        >
          {projects.map((item, index) => (
            <button
              key={item.slug}
              type="button"
              aria-label={`Show ${item.name}`}
              aria-pressed={index === activeIndex}
              aria-controls={slideId}
              title={item.name}
              onClick={() => setActiveIndex(index)}
              className="group grid size-10 cursor-pointer place-items-center rounded-full"
            >
              <span
                aria-hidden="true"
                className={`h-1.5 rounded-full transition-[width,background-color] duration-200 motion-reduce:transition-none ${index === activeIndex ? "w-6 bg-[#b5ccff]" : "w-1.5 bg-[#516079] group-hover:bg-[#b5ccff]"}`}
              />
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label="Previous corporate project"
            aria-controls={slideId}
            onClick={() => move(-1)}
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-[#516079] text-[#b9c8df] transition-colors hover:border-[#b5ccff] hover:bg-[#1c2c46] hover:text-white"
          >
            <span aria-hidden="true">←</span>
          </button>
          <button
            type="button"
            aria-label="Next corporate project"
            aria-controls={slideId}
            onClick={() => move(1)}
            className="grid size-11 cursor-pointer place-items-center rounded-full border border-[#516079] text-[#b9c8df] transition-colors hover:border-[#b5ccff] hover:bg-[#1c2c46] hover:text-white"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
      <p className="mt-3 max-w-[440px] text-[0.8125rem] leading-[1.7] text-[#b9c8df]">
        Frontend & backend development · Delivered through an employer.
      </p>
      <p
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {project.name}, project {activeIndex + 1} of {projects.length}.
      </p>
    </div>
  );
}

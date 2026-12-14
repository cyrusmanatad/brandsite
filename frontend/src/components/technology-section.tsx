"use client";

import { useId, useState } from "react";
import { Container, buttonStyles } from "@/components/ui";
import { technologyGroups } from "@/lib/technologies";

/* Tools are secondary for most visitors, so they sit behind a disclosure. */
export function TechnologySection({
  defaultOpen = false,
}: {
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <section
      id="technologies"
      aria-labelledby="technologies-title"
      className="scroll-mt-28 pb-[var(--section)]"
    >
      <Container>
        <div className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_auto] items-center gap-x-10 gap-y-4 border-y border-line py-7 compact:grid-cols-1 max-sm:py-5">
          <h2 id="technologies-title" className="text-[1.6rem] leading-[1.2]">
            If you’re curious about the tools
          </h2>
          <p className="text-[1.0625rem] text-bark">
            I choose tools based on what your project needs, the systems you
            already have, and how it will be supported.
          </p>
          <button
            type="button"
            className={`${buttonStyles.outline} justify-self-start ${open ? "bg-navy text-white" : ""}`}
            aria-expanded={open}
            aria-controls={panelId}
            onClick={() => setOpen(!open)}
          >
            {open ? "Hide the tools" : "Show the tools I use"}
          </button>
        </div>
        <div
          id={panelId}
          role="region"
          aria-labelledby="technologies-title"
          hidden={!open}
          className="grid grid-cols-3 gap-8 pt-8 pb-2 tablet:grid-cols-1 tablet:gap-6"
        >
          {technologyGroups.map((group) => (
            <div key={group.title}>
              <h3 className="mb-1 text-[1.3rem]">{group.title}</h3>
              <p className="text-[1rem] text-bark">{group.description}</p>
              <ul
                aria-label={`${group.title} tools`}
                className="mt-3 flex flex-wrap gap-x-1 text-[1rem] leading-[1.75]"
              >
                {group.items.map((item, index) => (
                  <li key={item}>
                    {item}
                    {index < group.items.length - 1 && (
                      <span aria-hidden="true">,</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

import { technologyGroups } from "@/lib/technologies";

export function TechnologySection() {
  return (
    <section
      id="technologies"
      aria-labelledby="technologies-title"
      className="relative isolate scroll-mt-28 overflow-hidden border-y border-[#34415b] bg-navy py-24 text-white tablet:py-14"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[size:72px_72px] [background-image:linear-gradient(to_right,rgba(167,195,255,0.055)_1px,transparent_1px),linear-gradient(to_bottom,rgba(167,195,255,0.055)_1px,transparent_1px)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 [background:radial-gradient(ellipse_at_92%_8%,rgba(25,71,229,0.2),transparent_45%),radial-gradient(ellipse_at_8%_100%,rgba(103,150,235,0.12),transparent_40%)]"
      />
      <div className="mx-auto w-[min(1240px,calc(100%-96px))] compact:w-[calc(100%-64px)] tablet:w-[calc(100%-40px)]">
        <div className="mb-12 grid grid-cols-[1.1fr_0.9fr] items-end gap-16 compact:gap-10 tablet:mb-8 tablet:grid-cols-1 tablet:gap-5">
          <div>
            <p className="mb-5 text-[0.8125rem] font-semibold tracking-[0.08em] text-[#b5ccff] phone:text-[0.75rem]">
              <span aria-hidden="true" className="mr-2 text-[#8eb3ff]">
                {"//"}
              </span>
              THE TOOLS BEHIND THE WORK
            </p>
            <h2
              id="technologies-title"
              className="text-[clamp(2.25rem,4vw,3.5rem)] leading-[1.15]"
            >
              Technology{" "}
              <span className="whitespace-nowrap text-[#a7c3ff]">I use.</span>
            </h2>
          </div>
          <p className="max-w-[540px] leading-[1.8] text-[#c2cde0] tablet:text-justify">
            My experience spans websites, business applications, and
            integrations. I choose the tools around your requirements, existing
            systems, and ongoing support.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-6 tablet:grid-cols-1 tablet:gap-5">
          {technologyGroups.map((group, index) => (
            <article
              key={group.title}
              className="rounded-lg border border-[#3c506d] bg-[linear-gradient(145deg,rgba(31,48,77,0.92),rgba(16,29,53,0.96))] p-8 shadow-[0_16px_40px_-24px_#03091680] compact:p-6"
            >
              <div className="mb-4 flex items-center justify-between gap-3">
                <h3 className="text-[1.5rem] tracking-[-0.025em] text-white">
                  {group.title}
                </h3>
                <span
                  aria-hidden="true"
                  className="text-[0.8125rem] font-semibold text-[#a7bbd9]"
                >
                  /0{index + 1}
                </span>
              </div>
              <p className="mb-6 min-h-[3.3em] text-[0.9375rem] text-[#c2cde0]">
                {group.description}
              </p>
              <ul
                aria-label={`${group.title} technologies`}
                className="flex flex-wrap gap-2"
              >
                {group.items.map((technology) => (
                  <li
                    key={technology}
                    className="rounded border border-[#3c506d] bg-[#182a45] px-3 py-1.5 text-[0.8125rem] font-medium text-[#dce6f7]"
                  >
                    {technology}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Container } from "@/components/ui";
import { technologyGroups } from "@/lib/technologies";

export function TechnologySection() {
  return (
    <section
      id="technologies"
      aria-labelledby="technologies-title"
      className="py-20 text-[#262523] max-sm:py-8"
    >
      <Container id="tools">
        <div className="mb-12 max-w-2xl max-sm:mb-5">
          <p className="mb-2 text-xs font-bold tracking-widest text-[#94620C] uppercase">
            {"// Technology"}
          </p>
          <h2
            id="technologies-title"
            className="mb-3 text-3xl tracking-tight sm:text-4xl"
          >
            The tools behind my work
          </h2>
          <p className="text-sm text-[#5C5852] sm:text-base">
            My core strengths are frontend and backend development, including
            databases and integrations. I also handle deployment and hosting. I
            recommend tools that fit your existing systems, budget, and
            maintenance needs.
          </p>
        </div>
        <div className="grid gap-3 sm:gap-6 md:grid-cols-3">
          {technologyGroups.map((group, index) => (
            <div
              key={group.title}
              className="rounded-2xl border border-[#262523]/10 bg-white p-4 lg:p-7"
            >
              <div className="mb-1 flex items-center justify-between gap-2 sm:mb-3">
                <h3 className="text-lg tracking-normal text-[#162642]">
                  {group.title}
                </h3>
                <span
                  aria-hidden="true"
                  className="font-mono text-xs font-bold text-[#94620C]"
                >
                  /0{index + 1}
                </span>
              </div>
              <p className="mb-3 text-xs text-[#5C5852] sm:mb-5">
                {group.description}
              </p>
              <ul
                aria-label={`${group.title} tools`}
                className="flex flex-wrap gap-1.5 sm:gap-2"
              >
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md bg-[#F6F2EA] px-2 py-0.5 text-xs font-medium sm:px-2.5 sm:py-1"
                  >
                    {item}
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

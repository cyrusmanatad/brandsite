import Link from "next/link";
import { Inter, Newsreader } from "next/font/google";
import { quietAction } from "@/components/ui";
import type { Project } from "@/lib/content";
import type { ProjectStory } from "@/lib/project-stories";

const inter = Inter({ subsets: ["latin"], preload: false });
const newsreader = Newsreader({ subsets: ["latin"], preload: false });
const container = "mx-auto max-w-[1120px] px-5 sm:px-6";
const eyebrow = "text-[11px] font-bold uppercase tracking-[0.08em]";

export function ProjectIntro({
  project,
  story,
}: {
  project: Project;
  story?: ProjectStory;
}) {
  const coBuilt = project.type === "Co-built product";
  const stack = project.stack.split(" · ");
  const label = {
    "Co-built product": "Co-built SaaS product · In development",
    "Professional project": "Corporate website · Delivered through an employer",
    "Personal project": "Personal project · Business application",
  }[project.type];

  return (
    <div
      className={`${inter.className} bg-[#faf8f3] text-base leading-relaxed text-[#4a5568] [--color-navy:#162238]`}
    >
      <div className={`${container} pt-4 pb-9 lg:pb-12`}>
        <Link href="/work" className={`${quietAction} text-sm`}>
          ← All work
        </Link>
        <div className="mt-6 grid items-start gap-8 border-b border-[#e6e0d4] pb-9 lg:grid-cols-[1.25fr_0.9fr] lg:gap-12 lg:pb-12">
          <header>
            <p className="inline-flex items-center gap-2 rounded-full border border-[#dfd7c8] bg-[#f3efe6] px-3 py-1.5 text-xs font-medium">
              <span className="size-2 shrink-0 rounded-full bg-[#d9822b]" />{" "}
              {label}
            </p>
            <h1
              className={`${newsreader.className} mt-5 text-[clamp(2.75rem,5vw,3.75rem)] [overflow-wrap:anywhere] leading-[1.05] tracking-[-0.02em] text-navy`}
            >
              {project.name}
            </h1>
            <p className="mt-3 text-[clamp(1.2rem,2.2vw,1.45rem)] leading-snug font-medium text-[#2d3b52]">
              {story?.headline ?? project.capabilities[0]}
            </p>
            <p className="mt-4 max-w-[560px]">
              {story?.summary ?? project.description}
            </p>
          </header>
          <aside
            aria-labelledby="overview"
            className="rounded-2xl border border-[#e6e0d4] bg-white p-5 shadow-[0_2px_12px_rgb(22_34_56/0.03)] sm:p-6"
          >
            <h2 id="overview" className={`${inter.className} ${eyebrow}`}>
              Project overview
            </h2>
            <dl className="mt-3 text-sm">
              {[
                ["My role", story?.role ?? "Application development"],
                [
                  coBuilt ? "Collaboration" : "Delivery",
                  story?.delivery ?? project.type,
                ],
                [
                  project.url ? "Type of work" : "Status",
                  project.url
                    ? (story?.category ?? "Business application")
                    : "In development · No public link yet",
                ],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="flex justify-between gap-4 border-b border-[#f0ece3] py-3"
                >
                  <dt>{label}</dt>
                  <dd className="text-right font-medium text-navy">{value}</dd>
                </div>
              ))}
              <dt className="mt-3 mb-2">Core stack</dt>
              <dd className="flex flex-wrap gap-1.5">
                {stack.map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md border border-[#e6e0d4] bg-[#faf8f3] px-2.5 py-1 text-xs font-medium text-navy"
                  >
                    {tool}
                  </span>
                ))}
              </dd>
            </dl>
          </aside>
        </div>
      </div>
    </div>
  );
}

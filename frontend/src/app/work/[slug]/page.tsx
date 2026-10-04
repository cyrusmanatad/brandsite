import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBanner, PageIntro } from "@/components/site";
import { projects } from "@/lib/content";
import { projectStories } from "@/lib/project-stories";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return {
    title: project?.name ?? "Project",
    description: projectStories[slug]?.summary ?? project?.description,
  };
}

export default async function Project({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const story = projectStories[slug];

  return (
    <>
      {story ? (
        <section className="bg-navy py-16 text-white tablet:py-12">
          <div className="mx-auto w-[min(1240px,calc(100%-96px))] compact:w-[calc(100%-64px)] tablet:w-[calc(100%-40px)]">
            <Link
              href="/work"
              className="mb-8 inline-flex items-center gap-2 text-[0.8125rem] text-[#b5ccff] underline underline-offset-4 hover:text-white"
            >
              <span aria-hidden="true">←</span> Selected work
            </Link>
            <p className="mb-4 text-[0.8125rem] font-semibold tracking-[0.08em] text-[#b5ccff]">
              {story.category} · {project.type}
            </p>
            <h1 className="mb-6 text-[clamp(2.75rem,5vw,4.75rem)]">
              {project.name}
            </h1>
            <p className="mb-4 max-w-[780px] text-[clamp(1.25rem,2vw,1.75rem)] font-semibold leading-[1.45] text-white">
              {story.headline}
            </p>
            <p className="max-w-[730px] text-[1.0625rem] leading-[1.75] text-[#c2cde0] tablet:text-justify">
              {story.summary}
            </p>
            <dl className="mt-9 grid grid-cols-3 gap-7 border-t border-[#34415b] pt-6 tablet:grid-cols-1 tablet:gap-5">
              <div>
                <dt className="mb-1 text-[0.75rem] tracking-[0.06em] text-[#a7bbd9]">
                  PROJECT TYPE
                </dt>
                <dd className="text-[0.9375rem]">{project.type}</dd>
              </div>
              <div>
                <dt className="mb-1 text-[0.75rem] tracking-[0.06em] text-[#a7bbd9]">
                  CONTRIBUTION
                </dt>
                <dd className="text-[0.9375rem]">{story.role}</dd>
              </div>
              <div>
                <dt className="mb-1 text-[0.75rem] tracking-[0.06em] text-[#a7bbd9]">
                  DELIVERY CONTEXT
                </dt>
                <dd className="text-[0.9375rem]">{story.delivery}</dd>
              </div>
            </dl>
          </div>
        </section>
      ) : (
        <PageIntro eyebrow={project.type} title={project.name}>
          <p className="tablet:text-justify">{project.description}</p>
        </PageIntro>
      )}

      <section
        className={`mx-auto w-[min(1240px,calc(100%-96px))] pb-20 compact:w-[calc(100%-64px)] tablet:w-[calc(100%-40px)] tablet:pb-14 ${story ? "pt-12 tablet:pt-8" : "pt-0"}`}
      >
        <figure className="overflow-hidden rounded-lg border border-line bg-wash">
          <Image
            src={project.image}
            alt={`${project.name} screenshot`}
            width={1600}
            height={1000}
            sizes="(max-width: 800px) 100vw, 1240px"
            priority
            className="h-auto w-full"
          />
          <figcaption className="border-t border-line px-5 py-3 text-[0.8125rem] text-muted">
            {project.name} · {story?.category ?? project.type}
          </figcaption>
        </figure>

        <div className="grid grid-cols-[1.4fr_1fr] items-start gap-20 pt-14 tablet:grid-cols-1 tablet:gap-10 tablet:pt-10">
          <div>
            {story ? (
              <>
                <div className="space-y-9">
                  {story.sections.map((section) => (
                    <section key={section.title}>
                      <h2 className="mb-4 text-[1.75rem] tracking-[-0.025em]">
                        {section.title}
                      </h2>
                      <p className="max-w-[700px] leading-[1.8] tablet:text-justify">
                        {section.text}
                      </p>
                    </section>
                  ))}
                </div>
                <section className="mt-10 border-t border-line pt-8">
                  <p className="mb-3 text-[0.8125rem] font-semibold tracking-[0.06em] text-accent">
                    FOR YOUR BUSINESS
                  </p>
                  <h2 className="mb-4 text-[1.75rem] tracking-[-0.025em]">
                    How this experience can help.
                  </h2>
                  <p className="max-w-[700px] leading-[1.8] tablet:text-justify">
                    {story.relevance}
                  </p>
                  <Link
                    href={`/contact?service=${project.type === "Professional project" ? "website" : "application"}`}
                    className="mt-5 inline-block text-[0.9375rem] font-semibold text-accent underline underline-offset-[5px] hover:text-[#102f9d]"
                  >
                    Discuss a similar project
                  </Link>
                </section>
              </>
            ) : (
              <section>
                <p className="mb-3 text-[0.8125rem] font-semibold tracking-[0.06em] text-accent">
                  ABOUT THE PROJECT
                </p>
                <h2 className="mb-5 text-[1.75rem]">Project overview.</h2>
                <p className="max-w-[700px] leading-[1.8] tablet:text-justify">
                  {project.detail}
                </p>
              </section>
            )}
          </div>

          <aside className="rounded-lg border border-line bg-wash p-7 tablet:p-6">
            <h2 className="mb-5 text-[1.5rem] tracking-[-0.025em]">
              Project at a glance
            </h2>
            {story && (
              <p className="mb-6 border-b border-line pb-6 text-[0.9375rem]">
                {story.context}
              </p>
            )}
            <h3 className="mb-3 text-[0.8125rem] font-semibold tracking-[0.06em] text-accent">
              PROJECT FOCUS
            </h3>
            <ul className="mb-7 space-y-3 text-[0.9375rem] text-muted">
              {(story?.focus ?? project.capabilities).map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-[0.6em] size-1 shrink-0 rounded-full bg-accent"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <h3 className="mb-3 text-[0.8125rem] font-semibold tracking-[0.06em] text-accent">
              TECHNOLOGY
            </h3>
            <p className="mb-7 text-[0.9375rem]">{project.stack}</p>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-3 rounded-[5px] border border-accent bg-accent px-5 py-3.5 text-[0.9375rem] font-semibold text-white transition-colors hover:border-[#1035b6] hover:bg-[#1035b6]"
            >
              Visit the live project <span aria-hidden="true">↗</span>
            </a>
            <Link
              href="/work"
              className="mt-5 inline-block text-[0.875rem] font-semibold text-accent underline underline-offset-[5px] hover:text-[#102f9d]"
            >
              Back to selected work
            </Link>
          </aside>
        </div>
      </section>
      <ContactBanner />
    </>
  );
}

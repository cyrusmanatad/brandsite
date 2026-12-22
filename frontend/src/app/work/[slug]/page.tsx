import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactBanner, DevicePair } from "@/components/site";
import { Container, buttonStyles, quietAction } from "@/components/ui";
import { projects } from "@/lib/content";
import { projectStories } from "@/lib/project-stories";
import { ProjectIntro } from "./project-intro";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return pageMetadata(`/work/${slug}`);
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

  const service =
    project.type === "Professional project" ? "website" : "application";
  const caption =
    slug === "weavdash"
      ? "The leads pipeline, shown with demo data."
      : project.mobileImage
        ? `The live ${project.name} website on a computer and a phone.`
        : `${project.name}, ${story?.category ?? project.type}`;

  return (
    <>
      <ProjectIntro project={project} story={story} />

      <Container className="pb-[var(--section)]">
        <figure>
          {project.mobileImage ? (
            <DevicePair project={project} priority />
          ) : (
            <div className="overflow-hidden rounded-panel border border-line bg-oat-deep">
              <Image
                src={project.image}
                alt={`${project.name} screenshot`}
                width={1600}
                height={1000}
                unoptimized
                priority
                className="h-auto w-full"
              />
            </div>
          )}
          <figcaption className="mt-3 text-[0.9375rem] text-bark">
            {caption}
          </figcaption>
        </figure>

        <div className="grid grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] items-start gap-[clamp(32px,6vw,80px)] pt-[clamp(40px,5vw,64px)] tablet:grid-cols-1">
          <div>
            {story ? (
              <>
                <div className="space-y-9">
                  {story.sections.map((section) => (
                    <section key={section.title}>
                      <h2 className="mb-3 text-[1.75rem] leading-[1.2]">
                        {section.title}
                      </h2>
                      <p className="max-w-[38em]">{section.text}</p>
                    </section>
                  ))}
                </div>
                <section className="mt-10 rounded-panel bg-sage p-[clamp(24px,4vw,40px)]">
                  <h2 className="mb-3 text-[1.75rem] leading-[1.2]">
                    What this could mean for your business
                  </h2>
                  <p className="max-w-[38em]">{story.relevance}</p>
                  <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                    <Link
                      href={`/contact?service=${service}`}
                      className={buttonStyles.primary}
                    >
                      Talk about a similar project
                    </Link>
                    <Link href={`/services#${service}`} className={quietAction}>
                      {service === "website"
                        ? "Explore business website development"
                        : slug === "vendor-platform"
                          ? "Explore inventory and business applications"
                          : slug === "trading-app"
                            ? "Explore dashboards and business applications"
                            : "Explore custom business applications"}
                    </Link>
                  </div>
                </section>
              </>
            ) : (
              <section>
                <h2 className="mb-3 text-[1.75rem] leading-[1.2]">
                  About the project
                </h2>
                <p className="max-w-[38em]">{project.detail}</p>
              </section>
            )}
          </div>

          <aside className="rounded-panel bg-paper p-[clamp(24px,3vw,32px)]">
            <h2 className="mb-4 text-[1.5rem] leading-[1.2]">At a glance</h2>
            {story && (
              <p className="mb-5 border-b border-line pb-5 text-[1rem]">
                {story.context}
              </p>
            )}
            <h3 className="mb-2 font-sans text-[1rem] font-bold text-navy">
              What it covers
            </h3>
            <ul className="mb-6 text-[1rem]">
              {(story?.focus ?? project.capabilities).map((item) => (
                <li
                  key={item}
                  className="relative py-1 pl-5 before:absolute before:top-[0.95em] before:left-0.5 before:size-2 before:rounded-full before:bg-marigold"
                >
                  {item}
                </li>
              ))}
            </ul>
            <h3 className="mb-2 font-sans text-[1rem] font-bold text-navy">
              Built with
            </h3>
            <p className="mb-6 text-[1rem]">{project.stack}</p>
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`${buttonStyles.primary} w-full`}
              >
                Visit the live project
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ) : (
              <p className="rounded-control bg-oat-deep px-4 py-3 text-[1rem]">
                Not publicly launched yet, so there’s no live link.
              </p>
            )}
          </aside>
        </div>
      </Container>
      <ContactBanner />
    </>
  );
}

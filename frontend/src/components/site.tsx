import Image from "next/image";
import Link from "next/link";
import { Brand } from "@/components/brand";
import { email, projects, services, steps } from "@/lib/content";
import { projectStories } from "@/lib/project-stories";

export function Footer() {
  return (
    <footer className="bg-navy pt-14 text-white">
      <div className="mx-auto w-[min(1240px,calc(100%-96px))] compact:w-[calc(100%-64px)] tablet:w-[calc(100%-40px)] flex items-center justify-between gap-8 pb-12 tablet:flex-col tablet:items-start [&_p]:mb-[0.35rem] [&_p]:text-[#bac7de]">
        <Link
          href="/"
          className="inline-flex self-start"
          aria-label="Cyrus Manatad home"
        >
          <Brand inverse />
        </Link>
        <div>
          <p className="mb-[1.3rem] text-[0.875rem] font-semibold tracking-[0.06em] text-accent">
            Have a project in mind?
          </p>
          <a
            className="text-[1rem] [overflow-wrap:anywhere]"
            href={`mailto:${email}`}
          >
            {email}
          </a>
        </div>
      </div>
      <div className="mx-auto w-[min(1240px,calc(100%-96px))] compact:w-[calc(100%-64px)] tablet:w-[calc(100%-40px)] flex justify-between gap-8 border-t border-[#34415b] py-6 text-[0.875rem] tablet:flex-col tablet:gap-4 [&>p]:m-0 [&>p]:text-[#bac7de] [&>nav]:flex [&>nav]:gap-6 [&>nav]:text-[#bac7de] [&_a:hover]:text-white">
        <p>© {new Date().getFullYear()} Cyrus Manatad</p>
        <nav aria-label="Footer navigation">
          <Link href="/privacy">Privacy</Link>
          <a
            href="https://github.com/cyrusmanatad"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/camanatad/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  );
}

export function ContactBanner() {
  return (
    <section className="bg-accent py-18 tablet:py-12 [&_h2]:mb-0 [&_h2]:text-white compact:[&_h2]:text-[2.8rem] tablet:[&_h2]:text-[2.5rem] phone:[&_h2]:text-[2.1rem]">
      <div className="mx-auto w-[min(1240px,calc(100%-96px))] compact:w-[calc(100%-64px)] tablet:w-[calc(100%-40px)] flex items-center justify-between gap-12 tablet:flex-col tablet:items-start tablet:gap-8">
        <div>
          <p className="mb-[1.3rem] text-[0.875rem] font-semibold tracking-[0.06em] text-[#c3d1ff]">
            Let’s make it work for you
          </p>
          <h2>
            What would make your
            <br />
            working day easier?
          </h2>
        </div>
        <div>
          <p className="text-[#e0e7ff]">
            A better website? Less manual work?
            <br />
            Let’s start with a conversation.
          </p>
          <Link
            href="/contact"
            className="inline-flex cursor-pointer items-center justify-center rounded-[5px] border px-6 py-[0.95rem] text-center text-[0.9375rem] font-semibold transition-colors duration-200 disabled:cursor-wait disabled:opacity-65 border-white bg-white text-accent hover:border-[#dde7ff] hover:bg-[#dde7ff]"
          >
            Discuss your project
          </Link>
        </div>
      </div>
    </section>
  );
}

export function ServiceCards() {
  return (
    <div className="grid grid-cols-2 gap-6 tablet:grid-cols-1 tablet:gap-8">
      {services.map((service) => (
        <article
          className="group/service rounded-[7px] border border-line p-9 compact:p-[1.7rem] phone:p-6 nth-2:border-navy nth-2:bg-navy nth-2:text-white [&>h3]:mb-[1.3rem] [&>h3]:max-w-[400px] [&>h3]:text-[2rem] tablet:[&>h3]:text-[1.85rem] [&>p]:max-w-[410px] nth-2:[&_p]:text-[#bac7de] [&>ul]:my-8 [&>ul]:list-none [&>ul]:border-t [&>ul]:border-line [&>ul]:p-0 [&_li]:border-b [&_li]:border-line [&_li]:py-[0.7rem] [&_li]:text-[0.9375rem] nth-2:[&_ul]:border-[#34415b] nth-2:[&_li]:border-[#34415b]"
          key={service.number}
        >
          <div className="mb-10 flex items-center justify-between">
            <span className="text-[0.875rem] font-semibold tracking-[0.06em] text-accent group-nth-2/service:text-[#a7c3ff]">
              {service.number}
            </span>
            <span
              className="grid size-[42px] place-items-center rounded-[5px] bg-[#eaf0ff] text-[1.5rem] text-accent group-nth-2/service:bg-[#273855] group-nth-2/service:text-[#b9ccff]"
              aria-hidden="true"
            >
              {service.number === "01" ? "↔" : "▦"}
            </span>
          </div>
          <h3>{service.title}</h3>
          <p className="tablet:text-justify">{service.description}</p>
          <ul>
            {service.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mb-4 text-[0.875rem]">{service.audience}</p>
          <Link
            className="inline-block text-[0.9375rem] font-semibold text-accent underline decoration-1 underline-offset-[5px] hover:text-[#102f9d] group-nth-2/service:text-[#a7c3ff]"
            href={`/contact?service=${service.number === "01" ? "website" : "application"}`}
          >
            Talk about{" "}
            {service.number === "01" ? "a website" : "an application"}
          </Link>
        </article>
      ))}
    </div>
  );
}

export function ProjectCards({
  items = projects,
  featured = false,
}: {
  items?: typeof projects;
  featured?: boolean;
}) {
  return (
    <div className="grid grid-cols-2 gap-10 tablet:grid-cols-1 tablet:gap-8">
      {items.map((project) => {
        const story = featured ? projectStories[project.slug] : undefined;
        return (
          <article
            data-project-card={project.slug}
            className="group/project flex flex-col overflow-hidden rounded-[14px] border border-line bg-[var(--project-surface)] shadow-[0_14px_32px_-26px_#15203355] transition-colors duration-200 [--project-overlap:clamp(2rem,5vw,4rem)] [--project-surface:var(--color-paper)] hover:[--project-surface:#f9fbff]"
            key={project.slug}
          >
            <Link
              href={`/work/${project.slug}`}
              className="block aspect-video overflow-hidden [mask-image:linear-gradient(to_bottom,#000_48%,rgba(0,0,0,0.55)_78%,transparent_100%)]"
            >
              <Image
                src={project.image}
                alt={`${project.name} interface`}
                width={1280}
                height={800}
                sizes="(max-width: 800px) 100vw, 50vw"
                className="h-full w-full object-cover object-top transition-transform duration-400 ease-[ease] group-hover/project:scale-[1.04]"
              />
            </Link>
            <div className="relative z-[1] -mt-[var(--project-overlap)] flex flex-1 flex-col px-6 pb-6 [background:linear-gradient(to_bottom,transparent,var(--project-surface)_var(--project-overlap))]">
              <h3 className="mb-[0.8rem] text-[1.7rem]">
                <Link href={`/work/${project.slug}`}>{project.name}</Link>
              </h3>
              {story ? (
                <>
                  <p className="mb-3 text-[1.0625rem] font-semibold leading-[1.5] text-ink">
                    {story.headline}
                  </p>
                  <p className="mb-5 max-w-[490px] text-[0.9375rem] tablet:text-justify">
                    {story.summary}
                  </p>
                  <ul
                    aria-label="Project focus"
                    className="mb-5 flex flex-wrap gap-2"
                  >
                    {story.focus.map((focus) => (
                      <li
                        key={focus}
                        className="rounded border border-line bg-wash px-2.5 py-1 text-[0.75rem] text-muted"
                      >
                        {focus}
                      </li>
                    ))}
                  </ul>
                  <div className="mb-6 border-t border-line pt-4">
                    <p className="text-[0.8125rem] font-semibold text-ink">
                      {story.role}
                    </p>
                    <p className="mt-1 text-[0.8125rem]">{story.context}</p>
                  </div>
                </>
              ) : (
                <>
                  <p className="max-w-[490px] tablet:text-justify">
                    {project.description}
                  </p>
                  <p className="mt-2 mb-5 text-[0.8125rem]">{project.type}</p>
                </>
              )}
              <Link
                className="mt-auto self-start text-[0.9375rem] font-semibold text-accent underline decoration-1 underline-offset-[5px] hover:text-[#102f9d]"
                href={`/work/${project.slug}`}
              >
                {story
                  ? `View ${project.name === "GynePro" ? "the GynePro project" : "the application"}`
                  : "Explore the project"}{" "}
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function Process() {
  return (
    <ol className="m-0 grid list-none grid-cols-4 gap-8 p-0 compact:gap-[1.2rem] tablet:grid-cols-2 tablet:gap-8 phone:grid-cols-1 [&>li]:border-t [&>li]:border-line [&>li]:pt-[1.4rem] [&_h3]:mt-[1.8rem] [&_h3]:mb-4 [&_h3]:text-[1.25rem] [&_h3]:leading-[1.25] [&_h3]:tracking-[-0.025em] phone:[&_h3]:mt-4 [&_p]:mb-0 [&_p]:text-[0.9375rem]">
      {steps.map((step, index) => (
        <li key={step.title}>
          <span className="text-[0.875rem] font-semibold tracking-[0.06em] text-accent group-nth-2/service:text-[#a7c3ff]">
            0{index + 1}
          </span>
          <h3>{step.title}</h3>
          <p className="tablet:text-justify">{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

export function PageIntro({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="pt-20 pb-16 tablet:pt-12 tablet:pb-10 [&>h1]:mb-[1.6rem] [&>h1]:max-w-[1050px] [&>h1]:text-[clamp(3rem,5.5vw,5.5rem)] tablet:[&>h1]:text-[clamp(2.8rem,8vw,4.5rem)] mx-auto w-[min(1240px,calc(100%-96px))] compact:w-[calc(100%-64px)] tablet:w-[calc(100%-40px)]">
      <p className="mb-[1.3rem] text-[0.875rem] font-semibold tracking-[0.06em] text-accent">
        {eyebrow}
      </p>
      <h1>{title}</h1>
      <div className="max-w-[640px] text-[1.125rem] [&>p:last-child]:mb-0">
        {children}
      </div>
    </section>
  );
}

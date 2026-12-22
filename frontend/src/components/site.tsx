import { Analytics } from "@/components/analytics";
import { analyticsId, cloudflareToken } from "@/lib/analytics";
import { publicPaths } from "@/lib/metadata";
import Image from "next/image";
import Link from "next/link";
import { Brand } from "@/components/brand";
import { PrefillLink } from "@/components/inquiry-prefill";
import {
  ButtonLink,
  Container,
  ExternalLabel,
  buttonStyles,
  textLink,
} from "@/components/ui";
import {
  email,
  profiles,
  projects,
  services,
  steps,
  type Project,
} from "@/lib/content";

const footerLink =
  "inline-flex min-h-11 items-center text-[1rem] text-[#e8e4dd] hover:text-white hover:curved-underline";

export function Footer() {
  return (
    <footer className="on-dark bg-ink pt-14 pb-10 text-[#e8e4dd] max-sm:pt-10 max-sm:pb-8">
      <Container className="grid grid-cols-[1.4fr_1fr] items-start gap-x-12 gap-y-8 tablet:grid-cols-1 max-sm:gap-y-5">
        <div>
          <Link
            href="/"
            className="inline-flex"
            aria-label="Cyrus Manatad home"
          >
            <Brand inverse />
          </Link>
          <p className="mt-5 text-[1rem] [overflow-wrap:anywhere] max-sm:mt-3">
            Prefer email?{" "}
            <a className="text-white curved-underline" href={`mailto:${email}`}>
              {email}
            </a>
          </p>
        </div>
        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap justify-end gap-x-6 gap-y-1 tablet:justify-start"
        >
          <Link className={footerLink} href="/services">
            Services
          </Link>
          <Link className={footerLink} href="/work">
            Work
          </Link>
          <Link className={footerLink} href="/about">
            About
          </Link>
          <Link className={footerLink} href="/contact">
            Contact
          </Link>
        </nav>
        <div className="col-span-full flex flex-wrap items-center gap-x-6 border-t border-white/15 pt-6 text-[0.9375rem] text-[#bfb8ad] tablet:col-span-1">
          <p className="mr-auto">© {new Date().getFullYear()} Cyrus Manatad</p>
          {(analyticsId || cloudflareToken) && (
            <Analytics paths={publicPaths} className={footerLink} />
          )}
          <Link className={footerLink} href="/privacy">
            Privacy
          </Link>
          <a
            className={footerLink}
            href={profiles.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
            <ExternalLabel />
          </a>
          <a
            className={footerLink}
            href={profiles.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
            <ExternalLabel />
          </a>
        </div>
      </Container>
    </footer>
  );
}

/* Closing call to action for inner pages (the homepage has the full form). */
export function ContactBanner() {
  return (
    <section
      aria-labelledby="closing-title"
      className="bg-sage py-[clamp(56px,8vw,96px)]"
    >
      <Container className="grid grid-cols-[1fr_auto] items-end gap-x-16 gap-y-6 tablet:grid-cols-1 tablet:items-start">
        <div>
          <h2 id="closing-title" className="mb-4">
            Have a project in mind?
          </h2>
          <p className="max-w-[36em] text-sage-ink">
            Tell me what you need, and we can discuss a practical next step.
          </p>
        </div>
        <ButtonLink href="/contact">Tell me about your project</ButtonLink>
      </Container>
    </section>
  );
}

export function ServiceCards({ prefill = false }: { prefill?: boolean }) {
  return (
    <div className="grid grid-cols-2 gap-[clamp(20px,3vw,32px)] tablet:grid-cols-1">
      {services.map((service) => {
        const dark = service.slug === "application";
        return (
          <article
            key={service.slug}
            id={service.slug}
            className={`flex flex-col rounded-panel p-[clamp(24px,4vw,48px)] ${dark ? "on-dark bg-navy text-white" : "bg-paper"}`}
          >
            <h2 className="mb-4 max-w-[16ch] text-[clamp(1.6rem,2.4vw,2.05rem)] leading-[1.18]">
              {service.title}
            </h2>
            <p className="mb-7 max-w-[30em] text-[1.1875rem] max-sm:mb-5 phone:text-[1.0625rem]">
              {service.description}
            </p>
            <h3 className="mb-2.5 font-sans tracking-normal text-[1rem] font-bold">
              What it can include
            </h3>
            <p className="mb-6 hidden text-[1rem] max-sm:block">
              {service.summary}
            </p>
            <ul className="mb-6 max-sm:hidden">
              {service.items.map((item) => (
                <li
                  key={item}
                  className={`relative border-t py-2.5 pl-6 text-[1.0625rem] before:absolute before:top-[1.15em] before:left-0.5 before:size-2 before:rounded-full before:bg-marigold phone:py-2 phone:text-[1rem] ${dark ? "border-white/20" : "border-line"}`}
                >
                  {item}
                </li>
              ))}
            </ul>
            <p
              className={`mt-auto mb-6 text-[1rem] max-sm:hidden ${dark ? "text-[#cfd6e4]" : "text-bark"}`}
            >
              {service.audience}
            </p>
            <div className="mb-6 space-y-3 text-base">
              {dark ? (
                <>
                  <p>
                    <Link
                      className="font-semibold curved-underline hover:text-marigold"
                      href="/work/vendor-platform"
                    >
                      Explore my e-commerce operations platform
                    </Link>{" "}
                    (personal project)
                  </p>
                  <p>
                    <Link
                      className="font-semibold curved-underline hover:text-marigold"
                      href="/work/weavdash"
                    >
                      See a workflow application in development
                    </Link>{" "}
                    (co-built with a partner)
                  </p>
                </>
              ) : (
                <p>
                  <Link className={textLink} href="/#corporate-title">
                    Explore corporate websites I’ve built
                  </Link>{" "}
                  and delivered through my employer.
                </p>
              )}
            </div>
            <PrefillLink
              service={service.slug}
              enabled={prefill}
              className={`${dark ? buttonStyles.outlineOnDark : buttonStyles.outline} self-start`}
            >
              {service.action}
            </PrefillLink>
          </article>
        );
      })}
    </div>
  );
}

/*
 * A live site shown as it appears on a computer, with the phone view
 * overlapping its lower corner. The padding leaves room for the overlap.
 */
export function DevicePair({
  project,
  priority = false,
  className = "",
}: {
  project: Project;
  priority?: boolean;
  className?: string;
}) {
  const isWeavDash = project.slug === "weavdash";
  return (
    <div
      className={`relative ${project.mobileImage ? "pr-[13%] pb-[7%]" : ""} ${className}`}
    >
      <div className="overflow-hidden rounded-card border border-line bg-oat-deep shadow-[0_10px_30px_-18px_rgb(35_38_43/0.35)]">
        <Image
          src={project.image}
          alt={`${project.name} on a computer`}
          width={isWeavDash ? 1725 : 1800}
          height={isWeavDash ? 1088 : 1125}
          unoptimized
          priority={priority}
          className="aspect-[16/10] w-full object-cover object-top"
        />
      </div>
      {project.mobileImage && (
        <Image
          src={project.mobileImage}
          alt={`${project.name} on a phone`}
          width={780}
          height={isWeavDash ? 1200 : 1520}
          unoptimized
          priority={priority}
          className={`absolute right-0 bottom-0 ${isWeavDash ? "h-auto object-contain" : "aspect-[9/17] object-cover object-top"} w-[27%] rounded-[14px] border-4 border-white shadow-[0_12px_28px_-10px_rgb(35_38_43/0.35)] outline outline-line max-sm:rounded-[10px] max-sm:border-[3px]`}
        />
      )}
    </div>
  );
}

const projectLabel: Record<string, string> = {
  "Professional project":
    "Built frontend and backend, delivered through an employer",
  "Personal project": "Personal project",
  "Co-built product": "Co-built product, in development",
};

export function ProjectCards() {
  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      {projects.map((project) => (
        <li
          key={project.slug}
          data-project-card={project.slug}
          className="group/project relative flex flex-col rounded-2xl border border-ink/10 bg-white p-5 shadow-xs transition-shadow hover:shadow-md"
        >
          <Link
            href={`/work/${project.slug}`}
            className="group/title block rounded-card"
          >
            {project.mobileImage ? (
              <DevicePair project={project} className="mb-[18px]" />
            ) : (
              <div className="mb-[18px] overflow-hidden rounded-card border border-line bg-oat-deep">
                <Image
                  src={project.image}
                  alt={`${project.name} interface`}
                  width={1280}
                  height={720}
                  unoptimized
                  className="aspect-video w-full object-cover object-top transition-transform duration-500 group-hover/project:scale-[1.015]"
                />
              </div>
            )}
            <h2 className="mb-3 text-xl leading-[1.2] text-navy">
              <span className="group-hover/title:curved-underline">
                {project.name}
              </span>
            </h2>
          </Link>
          <p className="mb-3 self-start rounded-md bg-navy/10 px-2 py-1 text-xs font-semibold text-navy">
            {projectLabel[project.type]}
          </p>
          <p className="mb-4 text-sm leading-relaxed text-bark">
            {project.description}
          </p>
          <p className="mt-auto text-xs font-semibold text-navy">
            {project.stack}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-3 border-t border-ink/10 pt-2 text-sm font-semibold text-navy">
            {project.url ? (
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center hover:curved-underline"
              >
                Visit site
                <ExternalLabel />
              </a>
            ) : (
              <span className="text-xs text-bark">Demo data</span>
            )}
            <PrefillLink
              service={
                project.type === "Professional project"
                  ? "website"
                  : "application"
              }
              message={`I’d like to discuss a project similar to ${project.name}.`}
              className="inline-flex min-h-11 items-center hover:curved-underline"
            >
              Build similar ↗
            </PrefillLink>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function Process() {
  return (
    <section
      id="process"
      aria-labelledby="process-title"
      className="border-y border-ink/10 bg-white/70 py-9 sm:py-20"
    >
      <Container>
        <p className="mb-2 text-xs font-bold tracking-widest text-[#94620C] uppercase">
          Working Together
        </p>
        <h2
          id="process-title"
          className="mb-12 max-sm:mb-6 max-w-2xl text-3xl tracking-tight sm:text-4xl"
        >
          A clear path from idea to launch.
        </h2>
        <ol className="grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="group rounded-2xl border border-[#262523]/10 bg-[#F6F2EA]/60 p-4 sm:p-6"
            >
              <span
                aria-hidden="true"
                className="mb-2 sm:mb-4 grid size-10 place-items-center rounded-xl bg-[#162642] font-display text-base font-bold text-white group-last:bg-[#D99B26] group-last:text-[#162642]"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="mb-2 font-sans text-base tracking-normal text-balance text-[#162642]">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#5C5852]">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

export function PageIntro({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Container className="pt-[clamp(40px,7vw,88px)] pb-[clamp(36px,6vw,72px)]">
      <h1 className="mb-6 max-w-[20ch]">{title}</h1>
      <div className="max-w-[36em] text-[1.1875rem] phone:text-[1.0625rem] [&>p+p]:mt-4">
        {children}
      </div>
    </Container>
  );
}

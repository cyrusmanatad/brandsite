import Image from "next/image";
import Link from "next/link";
import { Brand } from "@/components/brand";
import { PrefillLink } from "@/components/inquiry-prefill";
import {
  ButtonLink,
  Container,
  ExternalLabel,
  buttonStyles,
} from "@/components/ui";
import { email, projects, services, steps, type Project } from "@/lib/content";

const footerLink =
  "inline-flex min-h-11 items-center text-[1rem] text-[#e8e4dd] hover:text-white hover:underline hover:decoration-marigold hover:underline-offset-4";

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
            Have a project in mind?{" "}
            <a
              className="text-white underline decoration-marigold underline-offset-4"
              href={`mailto:${email}`}
            >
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
          <Link className={footerLink} href="/privacy">
            Privacy
          </Link>
          <a
            className={footerLink}
            href="https://github.com/cyrusmanatad"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
            <ExternalLabel />
          </a>
          <a
            className={footerLink}
            href="https://www.linkedin.com/in/camanatad/"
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
            Tell me a little about your business
          </h2>
          <p className="max-w-[36em] text-sage-ink">
            No technical knowledge needed. A few sentences is enough, and
            you’ll get a reply by email.
          </p>
        </div>
        <ButtonLink href="/contact">Start a conversation</ButtonLink>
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
            className={`flex flex-col rounded-panel p-[clamp(24px,4vw,48px)] ${dark ? "on-dark bg-navy text-white" : "bg-paper"}`}
          >
            <h3 className="mb-4 max-w-[16ch] text-[clamp(1.6rem,2.4vw,2.05rem)] leading-[1.18]">
              {service.title}
            </h3>
            <p className="mb-7 max-w-[30em] text-[1.1875rem] max-sm:mb-5 phone:text-[1.0625rem]">
              {service.description}
            </p>
            <h4 className="mb-2.5 font-sans text-[1rem] font-bold">
              What it can include
            </h4>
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
  sizes,
  priority = false,
  className = "",
}: {
  project: Project;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative ${project.mobileImage ? "pr-[13%] pb-[7%]" : ""} ${className}`}>
      <div className="overflow-hidden rounded-card border border-line bg-oat-deep shadow-[0_10px_30px_-18px_rgb(35_38_43/0.35)]">
        <Image
          src={project.image}
          alt={`${project.name} website on a computer`}
          width={1800}
          height={1125}
          sizes={sizes}
          priority={priority}
          className="aspect-[16/10] w-full object-cover object-top"
        />
      </div>
      {project.mobileImage && (
        <Image
          src={project.mobileImage}
          alt={`${project.name} website on a phone`}
          width={780}
          height={1520}
          sizes="(max-width: 640px) 25vw, 12vw"
          priority={priority}
          className="absolute right-0 bottom-0 aspect-[9/17] w-[27%] rounded-[14px] border-4 border-white object-cover object-top shadow-[0_12px_28px_-10px_rgb(35_38_43/0.35)] outline outline-line max-sm:rounded-[10px] max-sm:border-[3px]"
        />
      )}
    </div>
  );
}

const projectLabel: Record<string, string> = {
  "Professional project": "Built frontend and backend, delivered through an employer",
  "Personal project": "Personal project",
  "Co-built product": "Co-built product, in development",
};

export function ProjectCards({ items = projects }: { items?: Project[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-[clamp(24px,4vw,48px)] gap-y-[clamp(36px,5vw,56px)] tablet:grid-cols-1">
      {items.map((project) => (
        <li
          key={project.slug}
          data-project-card={project.slug}
          className="group/project relative"
        >
          {project.mobileImage ? (
            <DevicePair
              project={project}
              sizes="(max-width: 800px) 90vw, 45vw"
              className="mb-[18px]"
            />
          ) : (
            <div className="mb-[18px] overflow-hidden rounded-card border border-line bg-oat-deep">
              <Image
                src={project.image}
                alt={`${project.name} interface`}
                width={1280}
                height={720}
                sizes="(max-width: 800px) 100vw, 50vw"
                className="aspect-video w-full object-cover object-top transition-transform duration-500 group-hover/project:scale-[1.015]"
              />
            </div>
          )}
          <p className="mb-1.5 text-[0.9375rem] font-semibold text-navy">
            {projectLabel[project.type] ?? project.type}
          </p>
          <h3 className="mb-2">
            <Link
              href={`/work/${project.slug}`}
              className="after:absolute after:inset-0 after:rounded-card hover:underline hover:decoration-marigold hover:decoration-2 hover:underline-offset-[5px] focus-visible:shadow-none focus-visible:outline-none"
            >
              {project.name}
            </Link>
          </h3>
          <p className="max-w-[36em] text-[1.0625rem] text-bark">
            {project.description}
          </p>
          <span className="pointer-events-none absolute inset-0 rounded-card outline-3 outline-offset-8 outline-transparent group-has-[a:focus-visible]/project:outline-navy" />
        </li>
      ))}
    </ul>
  );
}

export function Process() {
  return (
    <ol className="list-none">
      {steps.map((step, index) => (
        <li
          key={step.title}
          className="grid grid-cols-[56px_minmax(0,1fr)] gap-x-5 border-t border-line py-[26px] last:border-b max-sm:grid-cols-[44px_minmax(0,1fr)] max-sm:gap-x-3 max-sm:py-[18px]"
        >
          <span
            aria-hidden="true"
            className="row-span-2 grid size-11 place-items-center rounded-full bg-sage font-display text-[1.25rem] leading-none text-navy"
          >
            {index + 1}
          </span>
          <h3 className="mb-1.5 pt-1.5 text-[1.4rem] leading-[1.25]">
            {step.title}
          </h3>
          <p className="max-w-[34em]">{step.text}</p>
        </li>
      ))}
    </ol>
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


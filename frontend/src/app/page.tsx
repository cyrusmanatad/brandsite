import { pageMetadata } from "@/lib/metadata";
import Image from "next/image";
import Link from "next/link";
import { Faq } from "@/components/faq";
import { InquiryForm } from "@/components/inquiry-form";
import {
  InquiryPrefillProvider,
  PrefillLink,
} from "@/components/inquiry-prefill";
import { ProblemPicker } from "@/components/problem-picker";
import { DevicePair, Process } from "@/components/site";
import { TechnologySection } from "@/components/technology-section";
import {
  Container,
  ExternalLabel,
  SectionHead,
  buttonStyles,
  quietAction,
  textLink,
} from "@/components/ui";
import { email, profiles, projects, nextSteps } from "@/lib/content";
import { projectStories } from "@/lib/project-stories";

export const metadata = pageMetadata("/");

const corporateProjects = projects.filter(
  (project) => project.type === "Professional project",
);
const vendorPlatform = projects.find((p) => p.slug === "vendor-platform");
const tradingApp = projects.find((p) => p.slug === "trading-app");

const corporateSummaries: Record<string, string> = {
  gynepro:
    "Product information, educational articles, FAQs, and shopping links.",
  phcare:
    "Product categories, detailed product pages, and educational content.",
  lactezin:
    "Product information, articles, newsletter registration, and customer inquiries.",
  fortima: "Product details, ingredient information, FAQs, and retailer links.",
};

const projectKind = "mb-2.5 text-[0.9375rem] font-semibold text-navy";
const projectTitle = "mb-4 text-[clamp(1.6rem,2.4vw,2.1rem)] leading-[1.18]";

const audiences = [
  {
    title: "Shop Owners & Retail",
    description:
      "Give customers a place to browse your products online. A custom application can also help you record sales, track inventory, and manage customer balances across locations.",
    tools: "Websites • Inventory • Sales tracking",
  },
  {
    title: "Catering Businesses",
    description:
      "Showcase your menus and event packages online. Manage inquiries, quotations, bookings, deposits, and remaining balances through an application tailored to your workflow.",
    tools: "Menus • Quotations • Booking management",
  },
  {
    title: "Vendors & Growing Teams",
    description:
      "Organise product records, customer orders, and reports in one application. Where integrations are available, connect existing tools to reduce repetitive data entry.",
    tools: "Business applications • Integrations • Reporting",
  },
];

export default function Home() {
  const origin = process.env.SITE_URL?.replace(/\/$/, "");
  const structuredData = origin && {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${origin}/#person`,
        name: "Cyrus Manatad",
        jobTitle: "Business-focused software developer",
        description:
          "Software developer offering websites, custom applications, and integrations to businesses across the Philippines.",
        url: origin,
        image: `${origin}/images/cyrus-portrait.jpg`,
        sameAs: Object.values(profiles),
      },
      {
        "@type": "WebSite",
        "@id": `${origin}/#website`,
        name: "Cyrus Manatad",
        url: origin,
        inLanguage: "en",
        publisher: { "@id": `${origin}/#person` },
        description:
          "Personal website showcasing development services, professional experience, and selected projects.",
      },
    ],
  };
  return (
    <InquiryPrefillProvider>
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
      )}
      <section
        aria-labelledby="home-title"
        className="relative overflow-hidden pt-[clamp(28px,6vw,80px)] pb-14 lg:pb-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-marigold/10 blur-3xl"
        />
        <Container className="grid grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] items-center gap-[clamp(32px,6vw,88px)] compact:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] tablet:grid-cols-1">
          <div>
            <p className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-white/85 px-4 py-2 text-[0.75rem] font-semibold tracking-wide text-navy uppercase">
              <span
                aria-hidden="true"
                className="size-2 shrink-0 rounded-full bg-emerald-700"
              />
              Hi, I’m Cyrus — Business-focused software developer
            </p>
            <h1
              id="home-title"
              className="text-[clamp(2rem,4.2vw,3.55rem)] tracking-tight leading-[1.1]"
            >
              I build{" "}
              <span className="text-navy italic">
                websites and applications
              </span>{" "}
              around the way your{" "}
              <span className="relative inline-block">
                business works.
                <span
                  aria-hidden="true"
                  className="absolute -bottom-1.5 left-0 h-2.5 w-full bg-[url('/images/underline.svg')] bg-size-[100%_100%]"
                />
              </span>
            </h1>
            <p className="mt-7 max-w-[34em] text-lg text-bark phone:mt-5 phone:text-[1.0625rem]">
              With{" "}
              <Link href="/about#background-title" className={textLink}>
                over eight years of professional experience
              </Link>
              , I help businesses across the Philippines reach customers online
              and manage orders, inventory, and daily operations. You’ll work
              directly with me from start to finish.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2 text-[0.8125rem]">
              <span className="mr-1 font-semibold tracking-wide text-bark uppercase">
                Who I can help:
              </span>
              {["Caterers", "Shop Owners", "Vendors", "Service Businesses"].map(
                (audience) => (
                  <span
                    key={audience}
                    className="rounded-md border border-ink/5 bg-oat-deep px-3 py-1 font-medium"
                  >
                    {audience}
                  </span>
                ),
              )}
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-[22px] gap-y-3.5 phone:mt-7">
              <a
                href="#contact"
                className={`${buttonStyles.primary} phone:w-full`}
              >
                Tell me about your project{" "}
                <span aria-hidden="true" className="text-marigold">
                  →
                </span>
              </a>
              <a href="#work" className={quietAction}>
                See what I’ve built
              </a>
            </div>
          </div>
          <figure className="relative w-full max-w-[460px] shadow-[12px_12px_0_var(--color-oat-deep),0_15px_30px_-14px_rgb(38_37_35/0.2)] justify-self-end rounded-panel border border-ink/10 bg-white p-2.5 tablet:max-w-[520px] tablet:justify-self-start">
            <Image
              src="/images/cyrus-portrait.jpg"
              alt="Portrait of Cyrus Manatad, smiling, in a cream jacket"
              width={896}
              height={1040}
              priority
              sizes="(max-width: 800px) 520px, 460px"
              className="aspect-[4/4.5] w-full rounded-card bg-oat-deep object-cover object-[50%_18%] tablet:aspect-[4/4.5]"
            />
            <div className="absolute top-5 left-5 max-sm:-top-4 max-sm:left-3 flex items-center gap-2.5 rounded-control border border-ink/10 bg-white/95 px-3 py-2 shadow-md">
              <span className="grid size-9 place-items-center rounded-lg bg-marigold/20 text-sm font-bold text-navy">
                8+
              </span>
              <span className="text-xs leading-tight text-bark">
                <strong className="block text-navy">Years Experience</strong>{" "}
                Websites, APIs &amp; Apps
              </span>
            </div>
            <figcaption className="mt-2.5 rounded-card border border-ink/5 bg-oat p-4 text-sm text-bark">
              <span className="block border-l-4 border-marigold pl-3">
                <strong className="block text-navy">
                  Direct from start to launch
                </strong>
                You’ll work with me from the first conversation to handover.
              </span>
            </figcaption>
          </figure>
        </Container>
      </section>

      <section
        id="services"
        aria-labelledby="services-title"
        className="border-y border-ink/10 bg-white/70 py-9 sm:py-20"
      >
        <Container>
          <p className="mb-2 text-xs font-bold tracking-widest text-[#94620C] uppercase">
            Services
          </p>
          <h2
            id="services-title"
            className="mb-9 max-w-2xl text-3xl tracking-tight sm:text-4xl"
          >
            Websites and applications for everyday business needs.
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            {audiences.map(({ title, description, tools }, index) => (
              <article
                key={title}
                className="flex flex-col rounded-2xl border border-ink/10 bg-oat/70 p-6 lg:p-7"
              >
                <span className="font-display text-sm font-bold text-[#94620C]">
                  0{index + 1}.
                </span>
                <h3 className="mt-2 mb-3 text-xl text-navy">{title}</h3>
                <p className="mb-6 text-sm leading-relaxed text-bark">
                  {description}
                </p>
                <p className="mt-auto border-t border-ink/10 pt-4 text-xs font-semibold text-navy">
                  {tools}
                </p>
              </article>
            ))}
          </div>
          <div className="on-dark mt-8 flex flex-col justify-between gap-6 rounded-2xl bg-navy p-6 text-white sm:p-9 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-2">
              <p className="text-xs font-bold tracking-widest text-marigold uppercase">
                Already have something?
              </p>
              <h3>Keep improving what you already have.</h3>
              <p className="text-sm leading-relaxed text-white/80">
                I can review your existing website or application and help with
                bug fixes, performance improvements, new features, API
                integrations, and deployment. We’ll agree on the work and any
                ongoing maintenance separately.
              </p>
            </div>
            <PrefillLink
              service="maintenance"
              className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl bg-marigold px-5 py-3.5 text-center text-sm font-bold text-navy transition-colors hover:bg-white"
            >
              Discuss an existing project →
            </PrefillLink>
          </div>
        </Container>
      </section>
      <section
        id="work"
        aria-labelledby="work-title"
        className="py-[var(--section)] max-sm:py-9 max-sm:text-sm max-sm:leading-relaxed"
      >
        <Container>
          <SectionHead id="work-title" title="Things I’ve built">
            <p className="text-bark">
              A selection of my development work, including corporate websites
              delivered through an employer, personal applications, and a SaaS
              product I’m building with a partner.
            </p>
          </SectionHead>

          <article
            aria-labelledby="weavdash-title"
            className="mb-[clamp(44px,7vw,88px)] max-sm:mb-7 grid grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] items-center gap-[clamp(20px,4vw,56px)] tablet:grid-cols-1"
          >
            <figure>
              <div className="relative">
                <div className="overflow-hidden rounded-panel border border-line bg-oat-deep">
                  <Image
                    src="/images/weavdash-pipeline.jpg"
                    alt="WeavDash leads pipeline: brand leads arranged in Lead, Pitched, Negotiating, Onboarded and Active columns, each with a value and an action-due marker"
                    width={1725}
                    height={1088}
                    unoptimized
                    className="w-full object-cover object-top-left"
                  />
                </div>
                <Image
                  src="/images/weavdash-mobile.jpg"
                  alt="The same pipeline on a phone, shown as a list of leads with their stage and value"
                  width={780}
                  height={1200}
                  unoptimized
                  className="absolute right-[-18px] bottom-0 h-auto w-[24%] rounded-[18px] border-[5px] border-white object-contain shadow-[0_12px_30px_rgb(35_38_43/0.14)] outline outline-line sm:tablet:right-3 sm:tablet:w-[26%] max-sm:right-2 max-sm:w-[32%] max-sm:rounded-xl max-sm:border-[3px]"
                />
              </div>
              <figcaption className="mt-3 text-[0.9375rem] text-bark">
                The leads pipeline, shown with demo data.
              </figcaption>
            </figure>
            <div className="space-y-4 max-sm:space-y-3">
              <p className={projectKind}>
                Co-built SaaS product · In development
              </p>
              <h3 id="weavdash-title" className={projectTitle}>
                WeavDash — A pipeline for creator–brand partnerships
              </h3>
              <p>
                WeavDash helps content creators manage brand leads, track
                conversations, schedule follow-ups, and collect onboarding
                information from brand partners.
              </p>
              <p>
                I lead the full-stack development of the product, working with a
                partner using Laravel, Vue, TypeScript, Inertia, and PostgreSQL.
              </p>
              <p className="text-[1.0625rem] text-bark max-sm:text-sm">
                {projectStories.weavdash?.relevance}
              </p>
              <Link className={textLink} href="/work/weavdash">
                Read the project story
              </Link>
            </div>
          </article>

          {vendorPlatform && (
            <article
              aria-labelledby="vendor-title"
              className="mb-[clamp(44px,7vw,88px)] max-sm:mb-7 grid grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] items-center gap-[clamp(20px,4vw,56px)] tablet:grid-cols-1"
            >
              <a
                href={vendorPlatform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group order-2 block overflow-hidden rounded-panel bg-[#0f1524] tablet:order-none"
              >
                <Image
                  src={vendorPlatform.image}
                  alt="Analytics overview screen of the e-commerce operations platform, with sales totals and a performance chart"
                  width={1919}
                  height={922}
                  unoptimized
                  className="aspect-[1919/922] w-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
                />
                <span className="sr-only">
                  Open the e-commerce operations platform (opens in a new tab)
                </span>
              </a>
              <div className="space-y-4 max-sm:space-y-3">
                <p className={projectKind}>Personal project</p>
                <h3 id="vendor-title" className={projectTitle}>
                  {vendorPlatform.name}
                </h3>
                <p>
                  A back-office application for managing vendors, products,
                  customer orders, and operational reports in one place.
                </p>
                <p className="text-[1.0625rem] text-bark max-sm:hidden">
                  I built this project using Vue, Laravel, and PostgreSQL to
                  explore how related business records and workflows can be
                  managed through a single application.
                </p>
                <p className="flex flex-wrap gap-x-6 gap-y-2">
                  <a
                    className={textLink}
                    href={vendorPlatform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open the application ↗
                    <ExternalLabel />
                  </a>
                  <Link className={textLink} href="/work/vendor-platform">
                    Read the project story
                  </Link>
                </p>
              </div>
            </article>
          )}

          <div className="mb-[clamp(24px,3vw,40px)] flex flex-wrap items-baseline justify-between gap-x-10 gap-y-2 border-t border-line pt-[clamp(24px,3vw,36px)] max-sm:mb-4 max-sm:gap-y-1 max-sm:pt-5">
            <h3
              id="corporate-title"
              className="text-[clamp(1.5rem,2.2vw,1.9rem)]"
            >
              Four corporate websites
            </h3>
            <p className="text-[1rem] font-medium text-bark">
              I built the frontend and backend of these websites as part of my
              professional work through an employer.
            </p>
          </div>
          <ul
            aria-labelledby="corporate-title"
            className="grid grid-cols-2 gap-x-[clamp(24px,4vw,48px)] gap-y-[clamp(32px,4vw,48px)] max-sm:mx-[calc(-1*var(--gutter))] max-sm:auto-cols-[82%] max-sm:grid-flow-col max-sm:grid-cols-none max-sm:gap-4 max-sm:overflow-x-auto max-sm:overscroll-x-contain max-sm:scroll-px-[var(--gutter)] max-sm:px-[var(--gutter)] max-sm:pt-1 max-sm:pb-3 max-sm:snap-x max-sm:snap-mandatory max-sm:has-[:focus-visible]:[&>li:not(:focus-within)]:snap-align-none"
          >
            {corporateProjects.map((project) => (
              <li
                key={project.slug}
                className="group/corp relative snap-start rounded-card has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-8 has-[a:focus-visible]:outline-navy"
              >
                <DevicePair
                  project={project}
                  className="mb-[18px] max-sm:mb-3"
                />
                <h4 className="mb-2 text-[1.5rem] leading-[1.2] max-sm:mb-1 max-sm:text-[1.3rem]">
                  <Link
                    href={`/work/${project.slug}`}
                    className="group/title block after:absolute after:inset-0 after:rounded-card focus-visible:shadow-none focus-visible:outline-none"
                  >
                    <span className="group-hover/title:curved-underline">
                      {project.name}
                    </span>
                  </Link>
                </h4>
                <p className="max-w-[36em] text-[1.0625rem] text-bark max-sm:hidden">
                  {corporateSummaries[project.slug] ?? project.description}
                </p>
              </li>
            ))}
          </ul>
          {tradingApp && (
            <p className="mt-[clamp(28px,4vw,48px)] text-[1rem] text-bark max-sm:mt-5">
              I also built a{" "}
              <Link className={textLink} href="/work/trading-app">
                real-time trading dashboard
              </Link>{" "}
              as a personal project, featuring live data updates, searchable
              records, and order controls.{" "}
              <Link className={textLink} href="/work">
                See all work
              </Link>
            </p>
          )}
        </Container>
      </section>

      <Process />

      <TechnologySection />
      <section
        id="start"
        aria-labelledby="picker-title"
        className="on-dark bg-navy py-[clamp(48px,8vw,104px)] max-sm:py-9 text-white"
      >
        <Container>
          <div className="mb-11 grid grid-cols-2 items-end gap-x-16 gap-y-4 tablet:mb-7 tablet:grid-cols-1">
            <h2 id="picker-title">What would you like to improve?</h2>
            <p className="max-w-[32em] text-[#d5dbe8]">
              Choose the situation closest to yours. I’ll show you what we could
              explore together.
            </p>
          </div>
          <ProblemPicker labelledBy="picker-title" />
        </Container>
      </section>

      <section
        id="faq"
        aria-labelledby="faq-title"
        className="bg-sage py-[var(--section)] max-sm:py-9"
      >
        <Container className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-start gap-[clamp(32px,6vw,96px)] tablet:grid-cols-1">
          <div>
            <h2 id="faq-title">Frequently asked questions</h2>
            <p className="mt-[18px] text-sage-ink">
              Have a question about your project?{" "}
              <a className={textLink} href="#contact">
                Ask me directly.
              </a>
            </p>
          </div>
          <Faq />
        </Container>
      </section>

      <section
        id="contact"
        aria-labelledby="contact-title"
        className="bg-navy py-9 sm:py-20 text-white"
      >
        <Container className="grid items-start gap-[clamp(32px,6vw,96px)] lg:grid-cols-[minmax(0,1fr)_min(56%,624px)]">
          <div className="on-dark">
            <p className="mb-4 text-xs font-bold tracking-widest text-marigold uppercase">
              Start a conversation
            </p>
            <h2 id="contact-title">What would make your working day easier?</h2>
            <p className="mt-[18px] text-white/80">
              You don’t need a technical brief. Tell me about your business,
              your project, or something you’d like to improve. A few sentences
              are enough to start.
            </p>
            <div className="mt-6 space-y-2 text-[1rem] [overflow-wrap:anywhere]">
              <a
                className="group flex min-h-11 items-center gap-3"
                href={`mailto:${email}`}
              >
                <span
                  aria-hidden="true"
                  className="grid size-10 shrink-0 place-items-center rounded-control bg-white/10"
                >
                  ✉
                </span>
                <span>
                  <span className="group-hover:curved-underline">{email}</span>
                </span>
              </a>
              <a
                className="group flex min-h-11 items-center gap-3"
                href="tel:+639970685424"
              >
                <span
                  aria-hidden="true"
                  className="grid size-10 shrink-0 place-items-center rounded-control bg-white/10"
                >
                  ☎
                </span>
                <span>
                  <span className="group-hover:curved-underline">
                    +63 997 068 5424
                  </span>
                </span>
              </a>
            </div>
            <div className="mt-6 rounded-card border border-white/10 bg-white/10 p-5">
              <h3 className="font-sans text-xs font-bold tracking-wider text-marigold uppercase">
                What happens next
              </h3>
              <ol className="mt-3 list-inside list-decimal space-y-1 text-sm text-white/80">
                {nextSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
          <InquiryForm />
        </Container>
      </section>
    </InquiryPrefillProvider>
  );
}

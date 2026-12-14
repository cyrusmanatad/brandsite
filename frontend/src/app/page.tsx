import Image from "next/image";
import Link from "next/link";
import { Faq } from "@/components/faq";
import { InquiryForm } from "@/components/inquiry-form";
import { InquiryPrefillProvider } from "@/components/inquiry-prefill";
import { ProblemPicker } from "@/components/problem-picker";
import { DevicePair, Process, ServiceCards } from "@/components/site";
import { TechnologySection } from "@/components/technology-section";
import {
  Container,
  ExternalLabel,
  SectionHead,
  buttonStyles,
  quietAction,
  textLink,
} from "@/components/ui";
import { email, projects } from "@/lib/content";

const corporateProjects = projects.filter(
  (project) => project.type === "Professional project",
);
const vendorPlatform = projects.find((p) => p.slug === "vendor-platform");
const tradingApp = projects.find((p) => p.slug === "trading-app");

const corporateSummaries: Record<string, string> = {
  gynepro:
    "Product information, educational articles, common questions, and shopping links in one public website.",
  phcare:
    "A product range organised into clear categories, with detail pages and articles for visitors.",
  lactezin:
    "Product details supported by an article library, FAQs, newsletter sign-up, and a contact form.",
  fortima:
    "Ingredients, pack sizes, answers to common questions, and where to buy, all in one brand website.",
};

const facts = [
  "Over eight years of development experience",
  "Corporate websites built on both frontend and backend",
  "Custom business applications and system integrations",
  "A written scope and quote before work starts",
  "Direct communication with the person building your project",
];

const reassurances = [
  "No technical knowledge needed",
  "You’ll get a reply by email",
  "A written scope and quote before any work starts",
];

const projectKind = "mb-2.5 text-[0.9375rem] font-semibold text-navy";
const projectTitle = "mb-4 text-[clamp(1.6rem,2.4vw,2.1rem)] leading-[1.18]";

export default function Home() {
  return (
    <InquiryPrefillProvider>
      <section
        aria-labelledby="home-title"
        className="pt-[clamp(28px,6vw,80px)] pb-[var(--section)]"
      >
        <Container className="grid grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] items-center gap-[clamp(32px,6vw,88px)] compact:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] tablet:grid-cols-1">
          <div>
            <p className="mb-5 font-display text-[1.5rem] leading-[1.3] text-navy phone:text-[1.3rem]">
              Hi, I’m Cyrus.
            </p>
            <h1
              id="home-title"
              className="max-w-[18ch] text-[clamp(2.2rem,4.2vw,3.55rem)] leading-[1.1]"
            >
              I help local businesses get found online and keep their daily
              work organised.
            </h1>
            <p className="mt-7 max-w-[34em] text-[1.1875rem] phone:mt-5 phone:text-[1.0625rem]">
              I’m an independent developer with over eight years of experience
              building websites and business applications. When you work with
              me, you talk directly to the person building your project. I work
              with caterers, shop owners, vendors, and service businesses.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-[22px] gap-y-3.5 phone:mt-7">
              <a
                href="#contact"
                className={`${buttonStyles.primary} phone:w-full`}
              >
                Tell me about your business
              </a>
              <a href="#work" className={quietAction}>
                See what I’ve built
              </a>
            </div>
          </div>
          <figure className="w-full max-w-[460px] justify-self-end tablet:max-w-[520px] tablet:justify-self-start">
            <Image
              src="/images/cyrus-portrait.jpg"
              alt="Portrait of Cyrus Manatad, smiling, in a cream jacket"
              width={896}
              height={1040}
              priority
              sizes="(max-width: 800px) 520px, 460px"
              className="aspect-[4/5] w-full rounded-panel bg-oat-deep object-cover object-[50%_18%] tablet:aspect-[4/3] max-sm:aspect-[3/2] max-sm:object-[50%_22%]"
            />
            <figcaption className="mt-4 max-w-[30ch] border-l-[3px] max-sm:hidden border-marigold pl-[18px] text-[1rem] text-bark">
              You’ll work with me from the first conversation to handover.
            </figcaption>
          </figure>
        </Container>
      </section>

      <section
        id="start"
        aria-labelledby="picker-title"
        className="on-dark bg-navy py-[clamp(48px,8vw,104px)] text-white"
      >
        <Container>
          <div className="mb-11 grid grid-cols-2 items-end gap-x-16 gap-y-4 tablet:mb-7 tablet:grid-cols-1">
            <h2 id="picker-title">What would you like to sort out first?</h2>
            <p className="max-w-[32em] text-[#d5dbe8]">
              Pick the one that sounds most like your business. I’ll show you
              where we would start.
            </p>
          </div>
          <ProblemPicker labelledBy="picker-title" />
        </Container>
      </section>

      <section
        id="work"
        aria-labelledby="work-title"
        className="scroll-mt-24 py-[var(--section)]"
      >
        <Container>
          <SectionHead id="work-title" title="Things I’ve built">
            <p className="text-bark">
              A SaaS product I’m building with a partner, an application I
              built as a personal project, and four corporate websites I built
              on both the frontend and backend while working for an employer.
            </p>
          </SectionHead>

          <article
            aria-labelledby="weavdash-title"
            className="mb-[clamp(44px,7vw,88px)] grid grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] items-center gap-[clamp(20px,4vw,56px)] tablet:grid-cols-1"
          >
            <figure className="relative">
              <div className="overflow-hidden rounded-panel border border-line bg-oat-deep max-sm:hidden">
                <Image
                  src="/images/weavdash-pipeline.jpg"
                  alt="WeavDash leads pipeline: brand leads arranged in Lead, Pitched, Negotiating, Onboarded and Active columns, each with a value and an action-due marker"
                  width={1725}
                  height={1088}
                  sizes="(max-width: 800px) 100vw, 60vw"
                  className="w-full object-cover object-top-left"
                />
              </div>
              <Image
                src="/images/weavdash-mobile.jpg"
                alt="The same pipeline on a phone, shown as a list of leads with their stage and value"
                width={780}
                height={1200}
                sizes="(max-width: 640px) 100vw, 15vw"
                className="absolute right-[-18px] bottom-[34px] aspect-[780/1200] w-[24%] rounded-[18px] border-[5px] border-white object-cover object-top shadow-[0_12px_30px_rgb(35_38_43/0.14)] outline outline-line sm:tablet:right-3 sm:tablet:bottom-10 sm:tablet:w-[26%] max-sm:static max-sm:aspect-[3/2] max-sm:w-full max-sm:rounded-panel max-sm:border max-sm:border-line max-sm:shadow-none max-sm:outline-0"
              />
              <figcaption className="mt-3 text-[0.9375rem] text-bark">
                The leads pipeline, shown with demo data.
              </figcaption>
            </figure>
            <div className="space-y-4">
              <p className={projectKind}>
                SaaS product, co-built, in development
              </p>
              <h3 id="weavdash-title" className={projectTitle}>
                WeavDash: a pipeline for creators’ brand partnerships
              </h3>
              <p>
                WeavDash helps content creators find, pitch, onboard, and keep
                brand partners. Each lead moves across a pipeline board, with
                next-action reminders, activity history, outreach templates,
                and onboarding requests that brands fill in themselves.
              </p>
              <p>
                I’m building it with a partner and lead the full-stack
                development in Laravel, Vue, TypeScript, and PostgreSQL. Each
                workspace’s data is kept separate at the database level.
              </p>
              <p className="text-[1.0625rem] text-bark">
                The same idea works for a business: catering inquiries,
                bookings, or wholesale orders moving through clear stages, with
                reminders so nothing is forgotten.
              </p>
              <Link className={textLink} href="/work/weavdash">
                Read about WeavDash
              </Link>
            </div>
          </article>

          {vendorPlatform && (
            <article
              aria-labelledby="vendor-title"
              className="mb-[clamp(44px,7vw,88px)] grid grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] items-center gap-[clamp(20px,4vw,56px)] tablet:grid-cols-1"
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
                  sizes="(max-width: 800px) 100vw, 60vw"
                  className="aspect-[1919/922] w-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
                />
                <span className="sr-only">
                  Open the e-commerce operations platform (opens in a new tab)
                </span>
              </a>
              <div className="space-y-4">
                <p className={projectKind}>Personal project</p>
                <h3 id="vendor-title" className={projectTitle}>
                  One back office for the work behind a sale
                </h3>
                <p>
                  An e-commerce operations platform that brings vendor records,
                  products, order processing, and performance reports into one
                  place, so related records can be managed together.
                </p>
                <p className="text-[1.0625rem] text-bark max-sm:hidden">
                  A store or vendor might need something smaller and more
                  specific. It shows the kind of system we could plan around
                  the way your team works.
                </p>
                <p className="flex flex-wrap gap-x-6 gap-y-2">
                  <a
                    className={textLink}
                    href={vendorPlatform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open the live application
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
            <h3 id="corporate-title" className="text-[clamp(1.5rem,2.2vw,1.9rem)]">
              Four corporate websites
            </h3>
            <p className="text-[1rem] font-medium text-bark">
              All built frontend and backend, delivered through an employer.
            </p>
          </div>
          <ul
            aria-labelledby="corporate-title"
            className="grid grid-cols-2 gap-x-[clamp(24px,4vw,48px)] gap-y-[clamp(32px,4vw,48px)] max-sm:mx-[calc(-1*var(--gutter))] max-sm:auto-cols-[82%] max-sm:grid-flow-col max-sm:grid-cols-none max-sm:gap-4 max-sm:overflow-x-auto max-sm:overscroll-x-contain max-sm:scroll-px-[var(--gutter)] max-sm:px-[var(--gutter)] max-sm:pt-1 max-sm:pb-3 max-sm:snap-x max-sm:snap-mandatory"
          >
            {corporateProjects.map((project) => (
              <li
                key={project.slug}
                className="group/corp relative snap-start rounded-card has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-8 has-[a:focus-visible]:outline-navy"
              >
                <DevicePair
                  project={project}
                  sizes="(max-width: 640px) 75vw, 45vw"
                  className="mb-[18px] max-sm:mb-3"
                />
                <h4 className="mb-2 text-[1.5rem] leading-[1.2] max-sm:mb-1 max-sm:text-[1.3rem]">
                  <Link
                    href={`/work/${project.slug}`}
                    className="after:absolute after:inset-0 after:rounded-card hover:underline hover:decoration-marigold hover:decoration-2 hover:underline-offset-[5px] focus-visible:shadow-none focus-visible:outline-none"
                  >
                    {project.name}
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
              Also a personal project: a{" "}
              <Link className={textLink} href="/work/trading-app">
                real-time trading dashboard
              </Link>{" "}
              with live updates, search, and order actions.{" "}
              <Link className={textLink} href="/work">
                See all work
              </Link>
            </p>
          )}
        </Container>
      </section>

      <section
        id="services"
        aria-labelledby="services-title"
        className="bg-sage py-[var(--section)]"
      >
        <Container>
          <SectionHead id="services-title" title="Two ways I can help">
            <p className="text-sage-ink">
              Some businesses need to be easier to find. Others need a better
              way to manage the work behind the scenes. Many need a bit of
              both.
            </p>
          </SectionHead>
          <ServiceCards prefill />
          <p className="mt-8 max-w-[46em] text-[1.0625rem]">
            Already have a website or system? I can also look at maintenance,
            improvements, and connecting it with other tools.
          </p>
        </Container>
      </section>

      <section
        id="process"
        aria-labelledby="process-title"
        className="py-[var(--section)]"
      >
        <Container className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-start gap-[clamp(36px,6vw,96px)] tablet:grid-cols-1">
          <div className="sticky top-[120px] tablet:static">
            <h2 id="process-title">How we’d work together</h2>
            <p className="mt-[18px] max-w-[26em] text-bark">
              You’ll know what’s included and what it costs before any work
              starts, and you’ll see the project as it comes together.
            </p>
          </div>
          <Process />
        </Container>
      </section>

      <section id="about" aria-labelledby="about-title" className="pb-[var(--section)]">
        <Container className="grid grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] items-start gap-[clamp(24px,6vw,88px)] rounded-panel bg-paper p-[clamp(24px,5vw,64px)] tablet:grid-cols-1">
          <Image
            src="/images/cyrus-portrait.jpg"
            alt="Cyrus Manatad"
            width={896}
            height={1040}
            sizes="(max-width: 640px) 132px, (max-width: 800px) 320px, 30vw"
            className="aspect-square w-full rounded-card object-cover object-[50%_12%] sm:tablet:max-w-[320px] max-sm:max-w-[132px] max-sm:rounded-full"
          />
          <div>
            <h2 id="about-title" className="mb-[22px]">
              A note from me
            </h2>
            <div className="max-w-[34em] space-y-[18px]">
              <p>
                I’ve spent over eight years building corporate websites, custom
                applications, and the integrations that connect them. Now I
                work directly with businesses that want something practical
                and built around them.
              </p>
              <p>
                You don’t need to know anything about technology to work with
                me. Tell me what’s getting in the way, and I’ll explain the
                options in plain language. Before anything is built, we agree
                in writing on what’s included.
              </p>
            </div>
            <p className="mt-2 mb-8 font-display text-[2rem] leading-none text-navy max-sm:mb-2">
              Cyrus
            </p>
            <ul className="grid grid-cols-2 gap-x-7 border-t border-line max-sm:hidden">
              {facts.map((fact) => (
                <li
                  key={fact}
                  className="relative border-b border-line py-3.5 pl-[22px] text-[1rem] font-medium before:absolute before:top-[1.3em] before:left-0 before:h-0.5 before:w-2.5 before:bg-navy"
                >
                  {fact}
                </li>
              ))}
            </ul>
            <Link className={`${textLink} mt-7 inline-block max-sm:mt-4`} href="/about">
              More about me
            </Link>
          </div>
        </Container>
      </section>

      <TechnologySection />

      <section
        id="faq"
        aria-labelledby="faq-title"
        className="bg-sage py-[var(--section)]"
      >
        <Container className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-start gap-[clamp(32px,6vw,96px)] tablet:grid-cols-1">
          <div>
            <h2 id="faq-title">Questions people usually ask</h2>
            <p className="mt-[18px] text-sage-ink">
              Something else on your mind?{" "}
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
        className="scroll-mt-24 py-[var(--section)]"
      >
        <Container className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-start gap-[clamp(28px,6vw,88px)] tablet:grid-cols-1">
          <div>
            <h2 id="contact-title">Tell me a little about your business</h2>
            <p className="mt-[18px] text-bark max-sm:mb-4">
              A few sentences is enough. I’ll read it myself and reply by
              email.
            </p>
            <ul className="my-8 max-sm:hidden">
              {reassurances.map((item) => (
                <li
                  key={item}
                  className="relative border-t border-line py-3.5 pl-9 font-medium last:border-b before:absolute before:top-1/2 before:left-1 before:-mt-1.5 before:h-2 before:w-3.5 before:-rotate-45 before:border-b-[2.5px] before:border-l-[2.5px] before:border-navy"
                >
                  {item}
                </li>
              ))}
            </ul>
            <p className="text-[1rem] text-bark [overflow-wrap:anywhere]">
              Prefer email?{" "}
              <a className={textLink} href={`mailto:${email}`}>
                {email}
              </a>
            </p>
          </div>
          <InquiryForm />
        </Container>
      </section>
    </InquiryPrefillProvider>
  );
}

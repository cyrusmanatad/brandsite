import Image from "next/image";
import Link from "next/link";
import {
  ContactBanner,
  Process,
  ProjectCards,
  ServiceCards,
} from "@/components/site";
import { faqs, projects } from "@/lib/content";
import { featuredProjectSlugs } from "@/lib/project-stories";
import { CorporateProjectCarousel } from "@/components/corporate-project-carousel";
import { TechnologySection } from "@/components/technology-section";

const featuredProjects = featuredProjectSlugs.flatMap((slug) =>
  projects.filter((project) => project.slug === slug),
);
const corporateProjects = projects.filter(
  (project) => project.type === "Professional project",
);

export default function Home() {
  return (
    <>
      <section
        aria-labelledby="home-title"
        className="overflow-hidden bg-navy py-20 text-white tablet:py-12"
      >
        <div className="mx-auto grid w-[min(1240px,calc(100%-96px))] grid-cols-[1.15fr_1fr] items-center gap-16 compact:w-[calc(100%-64px)] compact:gap-10 tablet:w-[calc(100%-40px)] tablet:grid-cols-1 tablet:gap-10">
          <div>
            <p className="mb-6 flex items-center gap-3 text-[0.8125rem] font-semibold tracking-[0.08em] text-[#b5ccff] phone:text-[0.75rem] phone:tracking-[0.03em]">
              <span
                aria-hidden="true"
                className="h-px w-8 shrink-0 bg-[#8eb3ff]"
              />
              Business websites · Custom applications
            </p>
            <h1
              id="home-title"
              className="mb-6 max-w-[670px] text-[clamp(2.5rem,4.4vw,4.25rem)] leading-[1.12] tracking-[-0.045em] tablet:text-[clamp(2.3rem,7.5vw,3.75rem)]"
            >
              Websites and business systems{" "}
              <span className="text-[#a7c3ff]">for local businesses.</span>
            </h1>
            <p className="mb-8 max-w-[510px] text-[1.125rem] leading-[1.75] text-[#c2cde0] tablet:text-justify">
              Make your services easy to find. Bring inventory, sales, and
              bookings into tools built around your business.
            </p>
            <div className="flex flex-wrap gap-3 phone:flex-col">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-[5px] border border-accent bg-accent px-6 py-3.5 text-[0.9375rem] font-semibold text-white transition-colors hover:border-[#4672ff] hover:bg-[#4672ff]"
              >
                Discuss your project
              </Link>
              <a
                href="#featured-work"
                className="inline-flex items-center justify-center gap-3 rounded-[5px] border border-[#516079] px-6 py-3.5 text-[0.9375rem] font-semibold text-white transition-colors hover:border-[#8da2c3] hover:bg-[#1c2c46]"
              >
                View selected work <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="mt-9 border-t border-[#34415b] pt-5">
              <p className="text-[0.875rem] text-[#c2cde0] tablet:text-justify">
                <strong className="font-semibold text-white">
                  8+ years of development experience.
                </strong>{" "}
                Work directly with Cyrus Manatad, from the first conversation to
                handover.
              </p>
            </div>
          </div>
          <CorporateProjectCarousel
            projects={corporateProjects.map(({ slug, name, image }) => ({
              slug,
              name,
              image,
            }))}
          />
        </div>
      </section>

      <section
        aria-label="Corporate projects in my professional portfolio"
        className="border-b border-line bg-wash"
      >
        <div className="mx-auto flex w-[min(1240px,calc(100%-96px))] items-center justify-between gap-8 py-6 compact:w-[calc(100%-64px)] tablet:w-[calc(100%-40px)] tablet:flex-col tablet:items-start tablet:gap-4">
          <p className="max-w-[230px] text-[0.8125rem] leading-[1.5]">
            Corporate work in my
            <br className="tablet:hidden" /> professional portfolio
          </p>
          <ul className="flex flex-1 flex-wrap items-center justify-end gap-x-12 gap-y-4 tablet:justify-start tablet:gap-x-6">
            {corporateProjects.map((project) => (
              <li key={project.slug}>
                <Link
                  href={`/work/${project.slug}`}
                  className="font-display text-[1.25rem] font-semibold tracking-[-0.025em] text-ink transition-colors hover:text-accent"
                >
                  {project.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="featured-work"
        aria-labelledby="featured-title"
        className="scroll-mt-28 py-20 tablet:py-14"
      >
        <div className="mx-auto w-[min(1240px,calc(100%-96px))] compact:w-[calc(100%-64px)] tablet:w-[calc(100%-40px)]">
          <div className="mb-9 flex items-end justify-between gap-10 tablet:block">
            <div>
              <p className="mb-3 text-[0.8125rem] font-semibold tracking-[0.08em] text-accent">
                SELECTED WORK
              </p>
              <h2
                id="featured-title"
                className="max-w-[720px] text-[clamp(2rem,3.2vw,3rem)]"
              >
                Public websites. Practical applications.
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex shrink-0 items-center gap-3 text-[0.9375rem] font-semibold text-accent underline decoration-1 underline-offset-[5px] hover:text-[#102f9d] tablet:mt-5"
            >
              View all {projects.length} projects{" "}
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <p className="mb-9 max-w-[690px] tablet:text-justify">
            Two projects showing the work I can bring to your business: a
            corporate brand website and a personal application for managing
            commerce operations.
          </p>
          <ProjectCards items={featuredProjects} featured />
        </div>
      </section>

      <section
        aria-labelledby="services-title"
        className="border-y border-line bg-wash py-20 tablet:py-14"
      >
        <div className="mx-auto w-[min(1240px,calc(100%-96px))] compact:w-[calc(100%-64px)] tablet:w-[calc(100%-40px)]">
          <div className="mb-9 grid grid-cols-[1.2fr_1fr] items-end gap-12 tablet:grid-cols-1 tablet:gap-5">
            <div>
              <p className="mb-3 text-[0.8125rem] font-semibold tracking-[0.08em] text-accent">
                HOW I CAN HELP
              </p>
              <h2 id="services-title" className="text-[clamp(2rem,3.2vw,3rem)]">
                A place to grow online.
                <br />A better way to manage work.
              </h2>
            </div>
            <p className="max-w-[440px] tablet:text-justify">
              For caterers, shop owners, vendors, and service businesses. We
              start with your customers and current workflow, then agree on what
              needs to be built.
            </p>
          </div>
          <ServiceCards />
        </div>
      </section>

      <section aria-labelledby="process-title" className="py-20 tablet:py-14">
        <div className="mx-auto w-[min(1240px,calc(100%-96px))] compact:w-[calc(100%-64px)] tablet:w-[calc(100%-40px)]">
          <div className="mb-10 flex items-end justify-between gap-12 tablet:block">
            <div>
              <p className="mb-3 text-[0.8125rem] font-semibold tracking-[0.08em] text-accent">
                WORKING TOGETHER
              </p>
              <h2 id="process-title" className="text-[clamp(2rem,3.2vw,3rem)]">
                Clear scope. Regular reviews.
              </h2>
            </div>
            <p className="max-w-[390px] tablet:mt-5 tablet:text-justify">
              Know what is included, see the work as it develops, and understand
              how to use it at handover.
            </p>
          </div>
          <Process />
        </div>
      </section>

      <section
        aria-labelledby="about-title"
        className="mx-auto grid w-[min(1240px,calc(100%-96px))] grid-cols-[0.6fr_1fr] items-center gap-14 border-y border-line py-12 compact:w-[calc(100%-64px)] tablet:w-[calc(100%-40px)] tablet:grid-cols-1 tablet:gap-7 tablet:py-10"
      >
        <div className="max-w-[370px] overflow-hidden rounded-lg bg-wash tablet:max-w-[280px]">
          <Image
            src="/images/cyrus.png"
            alt="Cyrus Manatad"
            width={600}
            height={600}
            sizes="(max-width: 800px) 280px, 35vw"
            className="aspect-[1.1] w-full object-cover object-[center_20%]"
          />
        </div>
        <div>
          <p className="mb-3 text-[0.8125rem] font-semibold tracking-[0.08em] text-accent">
            YOUR DEVELOPMENT PARTNER
          </p>
          <h2 id="about-title" className="mb-5 text-[clamp(2rem,3vw,2.75rem)]">
            Work directly with the person building your project.
          </h2>
          <div className="max-w-[590px] space-y-4">
            <p className="tablet:text-justify">
              I’m Cyrus Manatad, an independent developer with over eight years
              of experience across corporate websites, custom applications, and
              integrations.
            </p>
            <p className="tablet:text-justify">
              I work with you to understand the problem, define the scope, and
              build something your business can use. Your project gets a clear
              plan and direct communication.
            </p>
          </div>
          <Link
            href="/about"
            className="mt-6 inline-flex items-center gap-3 text-[0.9375rem] font-semibold text-accent underline underline-offset-[5px] hover:text-[#102f9d]"
          >
            About Cyrus <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>

      <TechnologySection />

      <section className="mx-auto grid w-[min(1240px,calc(100%-96px))] grid-cols-[0.75fr_1fr] gap-20 py-20 compact:w-[calc(100%-64px)] tablet:w-[calc(100%-40px)] tablet:grid-cols-1 tablet:gap-7 tablet:py-14">
        <div>
          <p className="mb-3 text-[0.8125rem] font-semibold tracking-[0.08em] text-accent">
            BEFORE WE START
          </p>
          <h2 className="mb-5 text-[clamp(2rem,3.2vw,3rem)]">
            Questions about your project?
          </h2>
          <Link
            href="/contact"
            className="text-[0.9375rem] font-semibold text-accent underline underline-offset-[5px] hover:text-[#102f9d]"
          >
            Let’s talk it through
          </Link>
        </div>
        <div className="border-t border-line">
          {faqs.slice(0, 4).map((faq) => (
            <details key={faq.question} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 text-[0.9375rem] font-semibold [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span
                  aria-hidden="true"
                  className="text-[1.3rem] leading-[1.2] font-normal text-accent group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="max-w-[600px] pb-5 pr-6 text-[0.9375rem] tablet:text-justify">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>
      </section>
      <ContactBanner />
    </>
  );
}

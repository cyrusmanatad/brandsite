import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ContactBanner, PageIntro } from "@/components/site";
export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Cyrus Manatad, an independent full-stack developer with 8+ years of experience in websites, APIs, and business applications.",
};

export default function About() {
  return (
    <>
      <PageIntro
        eyebrow="About Cyrus"
        title="Technical experience. A practical approach."
      >
        <p className="tablet:text-justify">
          I’m Cyrus Manatad, a full-stack web developer helping local businesses
          build useful websites and applications.
        </p>
      </PageIntro>
      <section className="mx-auto w-[min(1240px,calc(100%-96px))] compact:w-[calc(100%-64px)] tablet:w-[calc(100%-40px)] grid grid-cols-[0.85fr_1.15fr] items-start gap-20 tablet:grid-cols-1 tablet:gap-10 [&>div:first-child]:sticky [&>div:first-child]:top-8 tablet:[&>div:first-child]:static tablet:[&>div:first-child]:max-w-[400px] [&>div>a]:mt-4">
        <div className="overflow-hidden rounded-md bg-[#dee6f4] [&>img]:aspect-square [&>img]:h-full [&>img]:w-full [&>img]:object-cover [&>img]:object-[center_20%]">
          <Image
            src="/images/cyrus.png"
            alt="Cyrus Manatad"
            width={700}
            height={800}
            sizes="(max-width: 700px) 100vw, 40vw"
            priority
          />
        </div>
        <div>
          <p className="mb-[1.3rem] text-[0.875rem] font-semibold tracking-[0.06em] text-accent">
            The person behind your project
          </p>
          <h2 className="mb-6">
            Let’s build something
            <br />
            that earns its place.
          </h2>
          <p className="mb-6 text-justify">
            Over the past eight years, I’ve worked on corporate websites, custom
            content management systems, transactional applications, and API
            integrations.
          </p>
          <p className="mb-6 text-justify">
            My background spans PHP and Node.js development, with React and Vue
            on the frontend. I’ve also worked with enterprise authentication,
            databases, and deployment infrastructure.
          </p>
          <p className="mb-6 text-justify">
            For a local business, that experience starts with a simple question:
            what would make your customers’ experience or your team’s working
            day better?
          </p>
          <p className="mb-6 text-justify">
            I work directly with you to understand the problem, define the
            scope, and build a solution your business can use.
          </p>
          <Link
            href="/contact"
            className="inline-flex cursor-pointer items-center justify-center rounded-[5px] border px-6 py-[0.95rem] text-center text-[0.9375rem] font-semibold transition-colors duration-200 disabled:cursor-wait disabled:opacity-65 border-accent bg-accent text-white hover:border-[#1035b6] hover:bg-[#1035b6]"
          >
            Let’s discuss your business
          </Link>
        </div>
      </section>
      <section className="mx-auto w-[min(1240px,calc(100%-96px))] compact:w-[calc(100%-64px)] tablet:w-[calc(100%-40px)] py-24 tablet:py-16">
        <div className="mb-12 flex items-end justify-between gap-12 tablet:mb-8 tablet:block [&_h2]:mb-0 [&>p]:m-0 [&>p]:max-w-[360px] tablet:[&>p]:mt-6 tablet:[&>a]:mt-6">
          <div>
            <p className="mb-[1.3rem] text-[0.875rem] font-semibold tracking-[0.06em] text-accent">
              Professional background
            </p>
            <h2>Experience behind the work.</h2>
          </div>
        </div>
        <div className="[&>article]:grid [&>article]:grid-cols-[180px_1fr] [&>article]:gap-8 [&>article]:border-t [&>article]:border-line [&>article]:py-8 tablet:[&>article]:grid-cols-1 tablet:[&>article]:gap-3 [&>article>span]:text-[0.875rem] [&>article>span]:text-accent [&_h3]:mb-2 [&_p]:mb-2 [&_p]:max-w-[700px]">
          <article>
            <span>2026–Present</span>
            <div>
              <h3>Full Stack Developer</h3>
              <p>FYB Technologies, Inc.</p>
              <p className="tablet:text-justify">
                Platform integrations and a React back office, with work on
                transaction performance, user management, and access control.
              </p>
            </div>
          </article>
          <article>
            <span>2019–2025</span>
            <div>
              <h3>Programmer / Analyst II</h3>
              <p>Vertere Global Solutions Inc.</p>
              <p className="tablet:text-justify">
                Web applications and APIs, third-party integrations,
                containerized development, and deployment workflows.
              </p>
            </div>
          </article>
          <article>
            <span>2018–2019</span>
            <div>
              <h3>PHP Programmer</h3>
              <p>Diversified Technology Solutions Inc.</p>
              <p>Recruitment automation and HR management applications.</p>
            </div>
          </article>
        </div>
      </section>
      <ContactBanner />
    </>
  );
}

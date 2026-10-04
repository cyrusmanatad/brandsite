import type { Metadata } from "next";
import Link from "next/link";
import {
  ContactBanner,
  PageIntro,
  Process,
  ServiceCards,
} from "@/components/site";
export const metadata: Metadata = {
  title: "Services",
  description:
    "Business websites, inventory and sales applications, integrations, and maintenance for local businesses.",
};

export default function Services() {
  return (
    <>
      <PageIntro eyebrow="Services" title="Built around your business.">
        <p className="tablet:text-justify">
          A website your customers can use. A system your team can rely on.
          We’ll start with what you need and agree on a practical scope.
        </p>
      </PageIntro>
      <section className="mx-auto w-[min(1240px,calc(100%-96px))] compact:w-[calc(100%-64px)] tablet:w-[calc(100%-40px)] pt-0 pb-24 tablet:pt-0 tablet:pb-16">
        <ServiceCards />
      </section>
      <section className="py-24 tablet:py-16 bg-wash">
        <div className="mx-auto w-[min(1240px,calc(100%-96px))] compact:w-[calc(100%-64px)] tablet:w-[calc(100%-40px)]">
          <div className="mb-12 flex items-end justify-between gap-12 tablet:mb-8 tablet:block [&_h2]:mb-0 [&>p]:m-0 [&>p]:max-w-[360px] tablet:[&>p]:mt-6 tablet:[&>a]:mt-6">
            <div>
              <p className="mb-[1.3rem] text-[0.875rem] font-semibold tracking-[0.06em] text-accent">
                Where it can help
              </p>
              <h2>
                Different businesses.
                <br />
                Different daily challenges.
              </h2>
            </div>
            <p className="tablet:text-justify">
              These are possible starting points. Your project will be shaped by
              your workflow and existing tools.
            </p>
          </div>
          <div className="grid grid-cols-3 gap-8 tablet:grid-cols-1 [&>article]:border-t [&>article]:border-[#cdd5e4] [&>article]:pt-6 [&_h3]:mt-6 [&_h3]:mb-4">
            <article>
              <span className="text-[0.875rem] font-semibold tracking-[0.06em] text-accent group-nth-2/service:text-[#a7c3ff]">
                01
              </span>
              <h3>Stores & rice retailers</h3>
              <p className="tablet:text-justify">
                Track stock received and sold, handle different units, and
                review daily sales. Customer balances or additional locations
                can be included when needed.
              </p>
            </article>
            <article>
              <span className="text-[0.875rem] font-semibold tracking-[0.06em] text-accent group-nth-2/service:text-[#a7c3ff]">
                02
              </span>
              <h3>Catering businesses</h3>
              <p className="tablet:text-justify">
                Present menus and event packages online. A custom application
                can help manage quotations, bookings, deposits, and remaining
                balances.
              </p>
            </article>
            <article>
              <span className="text-[0.875rem] font-semibold tracking-[0.06em] text-accent group-nth-2/service:text-[#a7c3ff]">
                03
              </span>
              <h3>Vendors & growing teams</h3>
              <p className="tablet:text-justify">
                Bring product records, orders, and reporting together, or
                connect existing tools to reduce repetitive data entry.
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="py-24 tablet:py-16 mx-auto w-[min(1240px,calc(100%-96px))] compact:w-[calc(100%-64px)] tablet:w-[calc(100%-40px)] grid grid-cols-2 gap-20 border-b border-line tablet:grid-cols-1 tablet:gap-10 [&_h2]:mb-0">
        <div>
          <p className="mb-[1.3rem] text-[0.875rem] font-semibold tracking-[0.06em] text-accent">
            Already have something?
          </p>
          <h2>
            Keep improving
            <br />
            what you have.
          </h2>
        </div>
        <div>
          <p className="tablet:text-justify">
            I also work on existing websites and applications: bug fixes,
            performance improvements, new features, API integrations, and
            deployment support.
          </p>
          <p className="tablet:text-justify">
            We’ll review your current setup before deciding what needs to
            change. Maintenance and support are scoped separately so
            expectations stay clear.
          </p>
          <Link
            href="/contact?service=maintenance"
            className="inline-block text-[0.9375rem] font-semibold text-accent underline decoration-1 underline-offset-[5px] hover:text-[#102f9d]"
          >
            Discuss an existing project
          </Link>
        </div>
      </section>
      <section className="py-24 tablet:py-16 mx-auto w-[min(1240px,calc(100%-96px))] compact:w-[calc(100%-64px)] tablet:w-[calc(100%-40px)]">
        <div className="mb-12 flex items-end justify-between gap-12 tablet:mb-8 tablet:block [&_h2]:mb-0 [&>p]:m-0 [&>p]:max-w-[360px] tablet:[&>p]:mt-6 tablet:[&>a]:mt-6">
          <div>
            <p className="mb-[1.3rem] text-[0.875rem] font-semibold tracking-[0.06em] text-accent">
              Working together
            </p>
            <h2>A clear path from idea to launch.</h2>
          </div>
        </div>
        <Process />
      </section>
      <ContactBanner />
    </>
  );
}

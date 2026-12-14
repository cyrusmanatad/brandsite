import type { Metadata } from "next";
import { ContactBanner, PageIntro, Process, ServiceCards } from "@/components/site";
import { Container, SectionHead, textLink } from "@/components/ui";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Business websites, inventory and sales applications, integrations, and maintenance for local businesses.",
};

const examples = [
  {
    title: "Stores and rice retailers",
    text: "Track stock received and sold, handle different units, and review daily sales. Customer balances or additional locations can be included when needed.",
  },
  {
    title: "Catering businesses",
    text: "Present menus and event packages online. A custom application can help manage quotations, bookings, deposits, and remaining balances.",
  },
  {
    title: "Vendors and growing teams",
    text: "Bring product records, orders, and reporting together, or connect existing tools to reduce repetitive data entry.",
  },
];

export default function Services() {
  return (
    <>
      <PageIntro title="Two ways I can help">
        <p>
          Some businesses need to be easier to find. Others need a better way
          to manage the work behind the scenes. We’ll start with what you need
          and agree on a practical scope.
        </p>
      </PageIntro>
      <Container className="pb-[var(--section)]">
        <ServiceCards />
      </Container>

      <section
        aria-labelledby="examples-title"
        className="bg-sage py-[var(--section)]"
      >
        <Container>
          <SectionHead id="examples-title" title="Where it can help">
            <p className="text-sage-ink">
              These are possible starting points. Your project will be shaped
              by your workflow and the tools you already use.
            </p>
          </SectionHead>
          <div className="grid grid-cols-3 gap-8 tablet:grid-cols-1">
            {examples.map((example) => (
              <article
                key={example.title}
                className="border-t border-sage-line pt-6"
              >
                <h3 className="mb-3">{example.title}</h3>
                <p>{example.text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="existing-title" className="py-[var(--section)]">
        <Container className="grid grid-cols-2 gap-x-20 gap-y-6 tablet:grid-cols-1">
          <h2 id="existing-title">Already have a website or system?</h2>
          <div className="max-w-[36em] space-y-4">
            <p>
              I also work on existing websites and applications: bug fixes,
              performance improvements, new features, API integrations, and
              deployment support.
            </p>
            <p>
              We’ll review your current setup before deciding what needs to
              change. Maintenance and support are scoped separately so
              expectations stay clear.
            </p>
            <Link className={textLink} href="/contact?service=maintenance">
              Talk about an existing project
            </Link>
          </div>
        </Container>
      </section>

      <section aria-labelledby="process-title" className="pb-[var(--section)]">
        <Container className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-start gap-[clamp(36px,6vw,96px)] tablet:grid-cols-1">
          <div>
            <h2 id="process-title">How we’d work together</h2>
            <p className="mt-[18px] max-w-[26em] text-bark">
              You’ll know what’s included and what it costs before any work
              starts.
            </p>
          </div>
          <Process />
        </Container>
      </section>
      <ContactBanner />
    </>
  );
}

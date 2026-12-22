import { pageMetadata } from "@/lib/metadata";
import {
  ContactBanner,
  PageIntro,
  Process,
  ServiceCards,
} from "@/components/site";
import { Container, SectionHead, textLink } from "@/components/ui";
import Link from "next/link";

export const metadata = pageMetadata("/services");

const examples = [
  {
    title: "Stores and rice retailers",
    text: "Record stock received and sold, manage different units, review daily sales, and track customer balances.",
  },
  {
    title: "Catering businesses",
    text: "Present menus and event packages online, prepare quotations, and manage bookings and deposits.",
  },
  {
    title: "Vendors and growing teams",
    text: "Organise product records, process orders, review reports, and connect existing tools where possible.",
  },
];

export default function Services() {
  return (
    <>
      <PageIntro title="Web development services">
        <p>
          I build websites, custom applications, and integrations for businesses
          across the Philippines. I can also help improve an existing website or
          system, depending on your requirements and current setup.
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
          <SectionHead id="examples-title" title="Possible starting points">
            <p className="text-sage-ink">
              Here are some examples of what we could build. The features would
              depend on how your business operates.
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
          <h2 id="existing-title">Already have a website or application?</h2>
          <div className="max-w-[36em] space-y-4">
            <p>
              I can review your current setup and discuss improvements, bug
              fixes, new features, integrations, or deployment support.
            </p>
            <p>
              The work and any ongoing maintenance would be agreed separately.
            </p>
            <Link className={textLink} href="/contact?service=maintenance">
              Talk about an existing project
            </Link>
          </div>
        </Container>
      </section>

      <Process />
      <ContactBanner />
    </>
  );
}

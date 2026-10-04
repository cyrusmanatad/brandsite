import type { Metadata } from "next";
import { InquiryForm } from "@/components/inquiry-form";
import { PageIntro } from "@/components/site";
import { email } from "@/lib/content";
export const metadata: Metadata = {
  title: "Discuss Your Project",
  description:
    "Tell Cyrus about your business website or custom application project. Start with your goals, current workflow, and what you want to improve.",
};

export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const selected = ["website", "application", "maintenance", "unsure"].includes(
    service ?? "",
  )
    ? service
    : "";
  return (
    <>
      <PageIntro
        eyebrow="Start a conversation"
        title="Tell me what you have in mind."
      >
        <p className="tablet:text-justify">
          You don’t need a technical brief. Tell me about your business and what
          you’d like to improve.
        </p>
      </PageIntro>
      <section className="mx-auto w-[min(1240px,calc(100%-96px))] compact:w-[calc(100%-64px)] tablet:w-[calc(100%-40px)] grid grid-cols-[0.8fr_1.2fr] items-start gap-20 compact:gap-10 tablet:grid-cols-1 tablet:gap-6 pt-0 pb-24 tablet:pt-0 tablet:pb-16">
        <aside className="[&>h2]:mb-6 [&>h2]:text-[2rem]">
          <h2>
            Let’s find a practical
            <br />
            starting point.
          </h2>
          <p className="tablet:text-justify">
            I’ll review your inquiry and follow up to understand the scope. We
            can discuss a website, a business application, or improvements to
            your existing setup.
          </p>
          <div className="my-8 border-y border-line py-6 [&>p]:mt-6 [&>p]:mb-[0.4rem] [&>p:first-child]:mt-0 [&>a]:text-[0.9375rem] [&>a]:[overflow-wrap:anywhere]">
            <p className="mb-[1.3rem] text-[0.875rem] font-semibold tracking-[0.06em] text-accent">
              Prefer to email?
            </p>
            <a href={`mailto:${email}`}>{email}</a>
            <p className="mb-[1.3rem] text-[0.875rem] font-semibold tracking-[0.06em] text-accent">
              Or give me a call
            </p>
            <a href="tel:+639970685424">+63 997 068 5424</a>
          </div>
          <div>
            <h3 className="mb-4 text-left font-display text-[1.25rem] leading-[1.35] tracking-[-0.025em]">
              What happens next
            </h3>
            <ul className="list-outside list-disc space-y-2 pl-5 text-left text-[0.9375rem] text-muted marker:text-accent">
              <li>We discuss your goals and current workflow.</li>
              <li>I outline a suggested approach.</li>
              <li>You receive a scope and quote before we begin.</li>
            </ul>
          </div>
        </aside>
        <InquiryForm initialService={selected} />
      </section>
    </>
  );
}

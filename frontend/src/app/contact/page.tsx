import type { Metadata } from "next";
import { InquiryForm } from "@/components/inquiry-form";
import { PageIntro } from "@/components/site";
import { Container, textLink } from "@/components/ui";
import { email } from "@/lib/content";

export const metadata: Metadata = {
  title: "Let’s Talk",
  description:
    "Tell Cyrus about your business website or custom application project. Start with your goals, current workflow, and what you want to improve.",
};

const nextSteps = [
  "We talk about your goals and how things work today.",
  "I suggest a practical approach.",
  "You receive a written scope and quote before any work starts.",
];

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
      <PageIntro title="Tell me a little about your business">
        <p>
          You don’t need a technical brief. A few sentences about your business
          and what you’d like to improve is enough. I’ll read it myself and
          reply by email.
        </p>
      </PageIntro>
      <Container className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-start gap-[clamp(28px,6vw,88px)] pb-[var(--section)] tablet:grid-cols-1">
        <aside aria-labelledby="next-title">
          <h2 id="next-title" className="mb-5 text-[1.75rem] leading-[1.2]">
            What happens next
          </h2>
          <ol className="mb-8">
            {nextSteps.map((step, index) => (
              <li
                key={step}
                className="grid grid-cols-[44px_1fr] items-start gap-x-4 border-t border-line py-3.5 last:border-b"
              >
                <span
                  aria-hidden="true"
                  className="grid size-9 place-items-center rounded-full bg-sage font-display text-navy"
                >
                  {index + 1}
                </span>
                <span className="pt-1 font-medium">{step}</span>
              </li>
            ))}
          </ol>
          <dl className="space-y-4 text-[1rem]">
            <div>
              <dt className="text-bark">Prefer email?</dt>
              <dd className="[overflow-wrap:anywhere]">
                <a className={textLink} href={`mailto:${email}`}>
                  {email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-bark">Or call</dt>
              <dd>
                <a className={textLink} href="tel:+639970685424">
                  +63 997 068 5424
                </a>
              </dd>
            </div>
          </dl>
        </aside>
        <InquiryForm initialService={selected} />
      </Container>
    </>
  );
}

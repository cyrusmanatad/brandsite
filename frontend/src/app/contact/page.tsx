import { pageMetadata } from "@/lib/metadata";
import { InquiryForm } from "@/components/inquiry-form";
import { PageIntro } from "@/components/site";
import { Container, textLink } from "@/components/ui";
import { email, nextSteps } from "@/lib/content";

export const metadata = pageMetadata("/contact");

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
      <PageIntro title="Tell me about your project">
        <p>
          Whether you need a website, a custom application, or improvements to
          an existing system, tell me what you’re working on and what you’d like
          to change.
        </p>
      </PageIntro>
      <Container className="grid items-start gap-[clamp(32px,6vw,96px)] pb-[var(--section)] lg:grid-cols-[minmax(0,1fr)_min(56%,624px)]">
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

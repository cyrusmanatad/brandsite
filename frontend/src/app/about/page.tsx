import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import Image from "next/image";
import { ContactBanner, PageIntro } from "@/components/site";
import { ButtonLink, Container, textLink, quietAction } from "@/components/ui";

export const metadata = pageMetadata("/about");

const roles = [
  {
    years: "2026–present",
    title: "Full Stack Developer",
    company: "FYB Technologies, Inc.",
    text: "Platform integrations and React-based back-office development, including transaction performance, user management, and access control.",
  },
  {
    years: "2019–2025",
    title: "Programmer / Analyst II",
    company: "Vertere Global Solutions Inc.",
    text: "Web application and API development, third-party integrations, containerised development environments, and deployment workflows.",
  },
  {
    years: "2018–2019",
    title: "PHP Programmer",
    company: "Diversified Technology Solutions Inc.",
    text: "Development of recruitment automation and human resource management applications.",
  },
];

export default function About() {
  return (
    <>
      <PageIntro title="About Cyrus">
        <p>
          I’m a business-focused software developer with over eight years of
          professional experience building websites, applications, and
          integrations.
        </p>
      </PageIntro>
      <section aria-labelledby="note-title" className="pb-[var(--section)]">
        <Container className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-start gap-[clamp(28px,6vw,88px)] rounded-panel bg-paper p-[clamp(24px,5vw,64px)] tablet:grid-cols-1">
          <Image
            src="/images/cyrus-portrait.jpg"
            alt="Portrait of Cyrus Manatad, smiling, in a cream jacket"
            width={896}
            height={1040}
            priority
            sizes="(max-width: 800px) 400px, 40vw"
            className="sticky top-28 aspect-[4/5] w-full rounded-card object-cover object-[50%_18%] tablet:static tablet:max-w-[400px]"
          />
          <div>
            <h2 id="note-title" className="mb-6">
              From websites to business applications
            </h2>
            <div className="max-w-[34em] space-y-5">
              <p>
                My development career has taken me from building PHP-based
                applications and{" "}
                <Link href="/#corporate-title" className={textLink}>
                  corporate websites
                </Link>{" "}
                to working on transactional systems, platform integrations, and
                business software.
              </p>
              <p>
                I’ve worked across frontend and backend development, using
                technologies including Laravel, CodeIgniter, Node.js, React,
                Vue, and relational databases. My experience also includes API
                integrations, authentication, and deployment workflows.
              </p>
              <p>
                Alongside my professional work, I build{" "}
                <Link href="/work" className={textLink}>
                  personal applications
                </Link>
                and lead the full-stack development of{" "}
                <Link href="/work/weavdash" className={textLink}>
                  WeavDash
                </Link>{" "}
                with a partner.
              </p>
              <p>
                When working with a business, I start by understanding how
                things operate today, where the difficulties are, and what the
                software needs to accomplish. From there, we can decide what
                makes sense to build.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2">
              <ButtonLink href="/contact">
                Tell me about your project
              </ButtonLink>
              <Link className={quietAction} href="/services">
                Explore my services
              </Link>
            </div>
          </div>
        </Container>
      </section>
      <section
        aria-labelledby="background-title"
        className="pb-[var(--section)]"
      >
        <Container>
          <h2 id="background-title" className="mb-[clamp(28px,4vw,48px)]">
            Professional experience
          </h2>
          <ol>
            {roles.map((role) => (
              <li
                key={role.title}
                className="grid grid-cols-[180px_1fr] gap-8 border-t border-line py-8 last:border-b tablet:grid-cols-1 tablet:gap-2"
              >
                <p className="font-semibold text-navy">{role.years}</p>
                <div className="max-w-[40em]">
                  <h3 className="mb-1">{role.title}</h3>
                  <p className="mb-2 text-bark">{role.company}</p>
                  <p>{role.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <ContactBanner />
    </>
  );
}

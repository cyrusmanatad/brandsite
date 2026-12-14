import type { Metadata } from "next";
import Image from "next/image";
import { ContactBanner, PageIntro } from "@/components/site";
import { ButtonLink, Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Cyrus Manatad, an independent full-stack developer with 8+ years of experience in websites, APIs, and business applications.",
};

const roles = [
  {
    years: "2026–present",
    title: "Full Stack Developer",
    company: "FYB Technologies, Inc.",
    text: "Platform integrations and a React back office, with work on transaction performance, user management, and access control.",
  },
  {
    years: "2019–2025",
    title: "Programmer / Analyst II",
    company: "Vertere Global Solutions Inc.",
    text: "Web applications and APIs, third-party integrations, containerized development, and deployment workflows.",
  },
  {
    years: "2018–2019",
    title: "PHP Programmer",
    company: "Diversified Technology Solutions Inc.",
    text: "Recruitment automation and HR management applications.",
  },
];

export default function About() {
  return (
    <>
      <PageIntro title="Hi, I’m Cyrus.">
        <p>
          I’m a full-stack developer helping local businesses build useful
          websites and applications. When you work with me, you talk directly
          to the person building your project.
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
              Something practical, built around you
            </h2>
            <div className="max-w-[34em] space-y-5">
              <p>
                Over the past eight years, I’ve worked on corporate websites,
                custom content management systems, transactional applications,
                and API integrations.
              </p>
              <p>
                My background spans PHP and Node.js development, with React and
                Vue on the frontend. I’ve also worked with enterprise
                authentication, databases, and deployment infrastructure.
              </p>
              <p>
                For a local business, that experience starts with a simple
                question: what would make your customers’ experience or your
                team’s working day better?
              </p>
              <p>
                I work directly with you to understand the problem, define the
                scope, and build something your business can use. Before
                anything is built, we agree in writing on what’s included.
              </p>
            </div>
            <ButtonLink href="/contact" className="mt-8">
              Tell me about your business
            </ButtonLink>
          </div>
        </Container>
      </section>
      <section aria-labelledby="background-title" className="pb-[var(--section)]">
        <Container>
          <h2 id="background-title" className="mb-[clamp(28px,4vw,48px)]">
            Where I’ve worked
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

import type { Metadata } from "next";
import { ContactBanner, PageIntro, ProjectCards } from "@/components/site";
import { TechnologySection } from "@/components/technology-section";
import { Container } from "@/components/ui";

export const metadata: Metadata = {
  title: "Work",
  description:
    "WeavDash, a co-built SaaS product in development; personal business applications; and corporate websites for GynePro, pH Care, Lactezin, and Fortima.",
};

export default function Work() {
  return (
    <>
      <PageIntro title="Things I’ve built">
        <p>
          A SaaS product I’m building with a partner, applications I built as
          personal projects, and four corporate websites I built on both the
          frontend and backend while working for an employer.
        </p>
      </PageIntro>
      <Container className="pb-[var(--section)]">
        <ProjectCards />
      </Container>
      <TechnologySection defaultOpen />
      <ContactBanner />
    </>
  );
}

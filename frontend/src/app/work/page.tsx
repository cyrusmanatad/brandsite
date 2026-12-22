import { pageMetadata } from "@/lib/metadata";
import { ContactBanner, PageIntro, ProjectCards } from "@/components/site";
import { TechnologySection } from "@/components/technology-section";
import { Container } from "@/components/ui";

export const metadata = pageMetadata("/work");

export default function Work() {
  return (
    <>
      <PageIntro title="Selected development work">
        <p>
          Explore corporate websites I built through an employer, personal
          business applications, and a SaaS product I’m developing with a
          partner. Each project includes my contribution, the functionality, and
          the technologies behind it.
        </p>
      </PageIntro>
      <Container>
        <ProjectCards />
      </Container>
      <TechnologySection />
      <ContactBanner />
    </>
  );
}

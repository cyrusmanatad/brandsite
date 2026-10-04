import type { Metadata } from "next";
import { ContactBanner, PageIntro, ProjectCards } from "@/components/site";
import { TechnologySection } from "@/components/technology-section";
export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Explore professional brand websites for GynePro, pH Care, Lactezin, and Fortima, alongside personal business applications.",
};
export default function Work() {
  return (
    <>
      <PageIntro
        eyebrow="Selected work"
        title="Brand websites. Business applications."
      >
        <p className="tablet:text-justify">
          Professional brand websites and personal applications, showing my
          experience across public-facing websites and operational tools.
        </p>
      </PageIntro>
      <section className="mx-auto w-[min(1240px,calc(100%-96px))] compact:w-[calc(100%-64px)] tablet:w-[calc(100%-40px)] pt-0 pb-24 tablet:pt-0 tablet:pb-16">
        <ProjectCards />
      </section>
      <TechnologySection />
      <ContactBanner />
    </>
  );
}

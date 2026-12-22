import type { Metadata } from "next";
import { projects } from "./content";
import { projectStories } from "./project-stories";

const pages: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Business-Focused Software Developer",
    description:
      "Cyrus Manatad is a software developer with over eight years of experience who builds websites and custom applications for businesses across the Philippines.",
  },
  "/services": {
    title: "Web Development Services",
    description:
      "Explore website development, custom applications, API integrations, and improvements to existing systems for businesses across the Philippines.",
  },
  "/work": {
    title: "Selected Development Work",
    description:
      "Explore Cyrus Manatad’s development work, including corporate websites delivered through an employer, personal applications, and a co-built SaaS product.",
  },
  "/about": {
    title: "About the Developer",
    description:
      "Learn about Cyrus Manatad’s professional experience in full-stack development, business applications, APIs, and database-backed systems.",
  },
  "/contact": {
    title: "Contact",
    description:
      "Discuss a website, custom business application, integration, or improvement to an existing system with Cyrus Manatad.",
  },
  "/privacy": {
    title: "Privacy Notice",
    description:
      "Learn how Cyrus Manatad stores project inquiries, how to request deletion, and how to manage your analytics preferences.",
  },
};

const projectTitles: Record<string, string> = {
  weavdash: "WeavDash — SaaS Development Project",
  "vendor-platform": "E-commerce Operations Platform",
  "trading-app": "Real-Time Trading Dashboard",
};

for (const project of projects) {
  pages[`/work/${project.slug}`] = {
    title: projectTitles[project.slug] ?? `${project.name} Website`,
    description: projectStories[project.slug]?.summary ?? project.description,
  };
}

export const publicPaths = Object.keys(pages);

function previewName(path: string) {
  return (path === "/" ? "home" : path.slice(1).replace("/", "-")) + ".png";
}

export const previewTitles = new Map(
  Object.entries(pages).map(([path, page]) => [previewName(path), page.title]),
);

export function pageMetadata(path: string): Metadata {
  const page = pages[path];
  if (!page) return {};
  const title =
    path === "/"
      ? `Cyrus Manatad — ${page.title}`
      : `${page.title} | Cyrus Manatad`;
  const { description } = page;
  const images = [
    {
      url: `/share/${previewName(path)}`,
      width: 1200,
      height: 630,
      alt: `${page.title} by Cyrus Manatad`,
    },
  ];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      type: "website",
      locale: "en_PH",
      siteName: "Cyrus Manatad",
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

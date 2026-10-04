import type { MetadataRoute } from "next";
import { projects } from "@/lib/content";
export default function sitemap(): MetadataRoute.Sitemap {
  const origin = process.env.SITE_URL;
  if (!origin) return [];
  return [
    "",
    "/services",
    "/work",
    "/about",
    "/contact",
    "/privacy",
    ...projects.map((project) => `/work/${project.slug}`),
  ].map((path) => ({ url: `${origin.replace(/\/$/, "")}${path}` }));
}

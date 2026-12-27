import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { siteUrl } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/work", ...projects.map((p) => `/work/${p.slug}`), "/dashboard", "/research", "/about", "/contact", "/privacy"].map((path) => ({ url: `${siteUrl}${path}` }));
}

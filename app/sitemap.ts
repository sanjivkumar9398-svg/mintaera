import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";
import { solutions, itemSlug } from "@/content/services";
import { industryList } from "@/content/site";

export const dynamic = "force-static";

/** sitemap.xml: every page, so Google and Bing can find and index them. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const u = (path: string, priority: number, changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] = "monthly") => ({
    url: `${SITE_URL}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });
  return [
    u("/", 1, "weekly"),
    u("/services", 0.9),
    ...solutions.map((s) => u(`/services/${s.id}`, 0.9)),
    ...solutions.flatMap((s) => s.includes.map((t) => u(`/services/${s.id}/${itemSlug(t)}`, 0.7))),
    u("/industries", 0.8),
    ...industryList.map((i) => u(`/industries/${i.slug}`, 0.7)),
    u("/about", 0.7),
    u("/contact", 0.8),
    u("/privacy", 0.2, "yearly"),
    u("/terms", 0.2, "yearly"),
  ];
}

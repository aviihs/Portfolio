import type { MetadataRoute } from "next";
import { SITE_PAGES, SITE_URL } from "../constants/seo";
import { getAllPostSlugs, getCategories } from "../lib/wordpress-cms/api";
import { gmtToDate } from "../lib/wordpress-cms/format";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = SITE_PAGES.map((page) => ({
    url: `${SITE_URL}${page.path}`,
    lastModified: new Date(),
    changeFrequency: page.path === "/blog" ? "weekly" : "monthly",
    priority: page.priority,
  }));

  let blogPages: MetadataRoute.Sitemap = [];
  try {
    const [posts, categories] = await Promise.all([getAllPostSlugs(), getCategories()]);
    blogPages = [
      ...posts.map((p) => ({
        url: `${SITE_URL}/blog/${p.slug}`,
        lastModified: gmtToDate(p.modifiedGmt),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
      ...categories
        .filter((c) => (c.count ?? 0) > 0)
        .map((c) => ({
          url: `${SITE_URL}/blog/category/${c.slug}`,
          lastModified: new Date(),
          changeFrequency: "weekly" as const,
          priority: 0.5,
        })),
    ];
  } catch (error) {
    console.error("Failed to generate blog sitemap:", error);
  }

  return [...staticPages, ...blogPages];
}

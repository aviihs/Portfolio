import type { Metadata } from "next";
import type { Seo } from "./types";

/** Maps the CMS `seo` object to Next.js Metadata. */
export function seoToMetadata(seo: Seo | null | undefined, fallbackTitle: string): Metadata {
  if (!seo) return { title: { absolute: fallbackTitle } };

  const robots = seo.robots ?? ["index", "follow"];
  const og = seo.openGraph;
  const tw = seo.twitter;
  const art = seo.article;
  const title = seo.title || fallbackTitle;
  const isArticle = (og?.type ?? "").toLowerCase() === "article";

  return {
    title: { absolute: title },
    description: seo.description ?? undefined,
    alternates: seo.canonicalUrl ? { canonical: seo.canonicalUrl } : undefined,
    robots: {
      index: !robots.includes("noindex"),
      follow: !robots.includes("nofollow"),
    },
    openGraph: og
      ? {
          type: isArticle ? "article" : "website",
          title: og.title ?? title,
          description: og.description ?? seo.description ?? undefined,
          url: og.url ?? seo.canonicalUrl ?? undefined,
          siteName: og.siteName ?? undefined,
          locale: og.locale ?? undefined,
          images: og.image
            ? [
                {
                  url: og.image.url,
                  width: og.image.width ?? undefined,
                  height: og.image.height ?? undefined,
                  alt: og.image.alt ?? undefined,
                },
              ]
            : undefined,
          ...(isArticle && art
            ? {
                publishedTime: art.publishedTime ?? undefined,
                modifiedTime: art.modifiedTime ?? undefined,
                authors: art.author ? [art.author] : undefined,
                section: art.section ?? undefined,
                tags: art.tags ?? undefined,
              }
            : {}),
        }
      : undefined,
    twitter: tw
      ? {
          card: (tw.card as "summary_large_image" | "summary") ?? "summary_large_image",
          title: tw.title ?? title,
          description: tw.description ?? seo.description ?? undefined,
          images: tw.image ? [tw.image] : undefined,
        }
      : undefined,
  };
}

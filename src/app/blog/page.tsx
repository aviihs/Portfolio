import type { Metadata } from "next";
import BlogIndex from "../../components/Blog/BlogIndex";
import { SITE_URL } from "../../constants/seo";
import { getSite } from "../../lib/wordpress-cms/api";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSite().catch(() => null);
  const title = "Blog - Shiva Bhusal";
  const description =
    site?.description ||
    "Notes on development, design, SEO and building digital products by Shiva Bhusal.";
  const img = site?.defaultOgImage;

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: `${SITE_URL}/blog` },
    openGraph: {
      type: "website",
      title,
      description,
      url: `${SITE_URL}/blog`,
      siteName: site?.siteName,
      locale: site?.locale ?? undefined,
      images: img ? [{ url: img.url, width: img.width ?? undefined, height: img.height ?? undefined }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: img ? [img.url] : undefined,
    },
  };
}

export default function BlogPage() {
  return <BlogIndex page={1} />;
}

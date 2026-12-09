import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "../../../../../components/Blog/JsonLd";
import TermIndex, { parsePageSegments } from "../../../../../components/Blog/TermIndex";
import { SITE_URL } from "../../../../../constants/seo";
import { getCategoryBySlug } from "../../../../../lib/wordpress-cms/api";
import { seoToMetadata } from "../../../../../lib/wordpress-cms/metadata";

export const revalidate = 3600;

type Props = { params: { slug: string; page?: string[] } };

async function load(slug: string) {
  try {
    return await getCategoryBySlug(slug);
  } catch {
    return null;
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const term = await load(params.slug);
  if (!term) return { title: "Not found" };
  const page = parsePageSegments(params.page) ?? 1;
  const meta = seoToMetadata(term.seo, `${term.name} - Shiva Bhusal`);
  if (page > 1) {
    return {
      ...meta,
      alternates: { canonical: `${SITE_URL}/blog/category/${term.slug}/page/${page}` },
    };
  }
  return meta;
}

export default async function Page({ params }: Props) {
  const page = parsePageSegments(params.page);
  if (page === null) notFound();
  const term = await load(params.slug);
  if (!term) notFound();

  return (
    <>
      {page === 1 && <JsonLd json={term.seo?.jsonLd} />}
      <TermIndex kind="category" term={term} page={page} />
    </>
  );
}

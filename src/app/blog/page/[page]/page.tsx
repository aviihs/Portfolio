import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import BlogIndex from "../../../../components/Blog/BlogIndex";
import { SITE_URL } from "../../../../constants/seo";

export const revalidate = 3600;

type Props = { params: { page: string } };

function parse(raw: string) {
  if (!/^\d+$/.test(raw)) notFound();
  return Number(raw);
}

export function generateMetadata({ params }: Props): Metadata {
  const page = parse(params.page);
  return {
    title: { absolute: `Blog - Page ${page} - Shiva Bhusal` },
    alternates: { canonical: `${SITE_URL}/blog/page/${page}` },
  };
}

export default function BlogPagedPage({ params }: Props) {
  const page = parse(params.page);
  if (page <= 1) permanentRedirect("/blog");
  return <BlogIndex page={page} />;
}

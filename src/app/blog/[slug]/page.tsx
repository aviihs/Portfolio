import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { cache } from "react";
import PostArticle from "../../../components/Blog/PostArticle";
import { getAllPostSlugs, getPostBySlug } from "../../../lib/wordpress-cms/api";
import { processContent } from "../../../lib/wordpress-cms/content";
import { formatLongDate, gmtToDate } from "../../../lib/wordpress-cms/format";
import { seoToMetadata } from "../../../lib/wordpress-cms/metadata";

export const revalidate = 3600;
export const dynamicParams = true;

type Props = { params: { slug: string } };

const loadPost = cache(async (slug: string) => {
  try {
    return await getPostBySlug(slug);
  } catch {
    return null;
  }
});

export async function generateStaticParams() {
  try {
    const slugs = await getAllPostSlugs();
    return slugs.map(({ slug }) => ({ slug }));
  } catch {
    return []; // CMS down at build time: render on demand instead
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await loadPost(params.slug);
  if (!post) return { title: "Post not found" };
  return seoToMetadata(post.seo, `${post.title} - Shiva Bhusal`);
}

export default async function PostPage({ params }: Props) {
  const post = await loadPost(params.slug);
  if (!post) notFound();

  const { html, toc } = await processContent(post.content);
  const image = (post.heroImage ?? post.featuredImage)?.node;

  return (
    <PostArticle
      title={post.title}
      subtitle={post.postDetails?.subtitle}
      author={post.author?.node}
      publishedISO={gmtToDate(post.dateGmt).toISOString()}
      publishedLabel={formatLongDate(post.dateGmt)}
      updatedLabel={formatLongDate(post.modifiedGmt)}
      readingTime={post.readingTime}
      categories={post.categories.nodes}
      tags={post.tags.nodes}
      image={image}
      contentHtml={html}
      toc={toc}
      showToc={post.postDetails?.showTableOfContents ?? false}
      jsonLd={post.seo?.jsonLd}
    />
  );
}

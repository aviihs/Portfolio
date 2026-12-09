import type { Metadata } from "next";
import { draftMode } from "next/headers";
import Link from "next/link";
import { notFound } from "next/navigation";
import PostArticle from "../../../../components/Blog/PostArticle";
import { getPreviewPost } from "../../../../lib/wordpress-cms/api";
import { processContent } from "../../../../lib/wordpress-cms/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: "Preview - Shiva Bhusal" },
  robots: { index: false, follow: false },
};

const fmt = new Intl.DateTimeFormat("en", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "Asia/Kathmandu",
});

export default async function PreviewPage({ params }: { params: { id: string } }) {
  if (!(await draftMode()).isEnabled || !/^\d+$/.test(params.id)) notFound();

  const post = await getPreviewPost(params.id).catch(() => null);
  if (!post) notFound();

  const { html, toc } = await processContent(post.content);
  // `date`/`modified` are site-local (Asia/Kathmandu) without a TZ suffix.
  const published = new Date(`${post.date}+05:45`);
  const modified = new Date(`${post.modified}+05:45`);

  return (
    <PostArticle
      banner={
        <div className="mb-6 flex items-center justify-between gap-4 rounded-2xl border border-amberSoft/40 bg-amberSoft/10 px-4 py-3 text-sm text-amberSoft">
          <span>Preview mode — this draft is not public.</span>
          <Link href="/api/preview/disable" prefetch={false} className="font-bold text-amberSoft underline">
            Exit preview
          </Link>
        </div>
      }
      title={post.title}
      subtitle={post.postDetails?.subtitle}
      author={post.author?.node}
      publishedISO={published.toISOString()}
      publishedLabel={fmt.format(published)}
      updatedLabel={fmt.format(modified)}
      readingTime={post.readingTime}
      categories={post.categories.nodes}
      tags={post.tags.nodes}
      image={post.featuredImage?.node}
      contentHtml={html}
      toc={toc}
      showToc={post.postDetails?.showTableOfContents ?? false}
    />
  );
}

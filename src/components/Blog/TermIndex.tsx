import { notFound } from "next/navigation";
import {
  getCategories,
  getPostsPage,
} from "../../lib/wordpress-cms/api";
import type { Term } from "../../lib/wordpress-cms/types";
import IndexHeader from "./IndexHeader";
import PostListView from "./PostListView";

/** Parses the optional catch-all `["page","N"]` into a page number (null = invalid). */
export function parsePageSegments(segments?: string[]): number | null {
  if (!segments || segments.length === 0) return 1;
  if (segments.length === 2 && segments[0] === "page" && /^\d+$/.test(segments[1])) {
    const n = Number(segments[1]);
    return n >= 2 ? n : null;
  }
  return null;
}

export default async function TermIndex({
  kind,
  term,
  page,
}: {
  kind: "category" | "tag";
  term: Term;
  page: number;
}) {
  const filter = kind === "category" ? { category: term.slug } : { tag: term.slug };
  const [list, categories] = await Promise.all([
    getPostsPage(page, filter),
    getCategories(),
  ]);
  if (!list && page > 1) notFound();

  return (
    <PostListView
      header={
        <IndexHeader
          eyebrow={kind === "category" ? "Category" : "Tag"}
          title={term.name}
          description={term.description || undefined}
        />
      }
      categories={categories}
      activeCategory={kind === "category" ? term.slug : undefined}
      posts={list?.nodes ?? []}
      basePath={`/blog/${kind}/${term.slug}`}
      page={page}
      hasNext={list?.pageInfo.hasNextPage ?? false}
    />
  );
}

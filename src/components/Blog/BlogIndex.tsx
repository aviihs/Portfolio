import { notFound } from "next/navigation";
import { BLOG_COPY } from "../../constants/blogs";
import {
  getCategories,
  getPostsPage,
  getStickyPosts,
} from "../../lib/wordpress-cms/api";
import type { PostList, TaxonomyTerm } from "../../lib/wordpress-cms/types";
import IndexHeader from "./IndexHeader";
import PostListView from "./PostListView";

/** Main /blog listing (page 1 shows sticky posts on top). */
export default async function BlogIndex({ page }: { page: number }) {
  let list: PostList | null = null;
  let categories: TaxonomyTerm[] = [];
  let featured: PostList["nodes"] = [];
  let cmsDown = false;

  try {
    [list, categories, featured] = await Promise.all([
      getPostsPage(page),
      getCategories(),
      page === 1 ? getStickyPosts() : Promise.resolve([]),
    ]);
  } catch (error) {
    // At build time render the empty state so the build doesn't fail. At runtime, rethrow so
    // ISR keeps serving the last good page instead of caching an empty one.
    if (process.env.NEXT_PHASE !== "phase-production-build") throw error;
    cmsDown = true;
  }

  if (!cmsDown && !list && page > 1) notFound();

  return (
    <PostListView
      header={
        <IndexHeader
          eyebrow={BLOG_COPY.journal}
          title={BLOG_COPY.title}
          accent={BLOG_COPY.titleAccent}
          description={BLOG_COPY.description}
        />
      }
      categories={categories}
      featured={featured}
      posts={list?.nodes ?? []}
      basePath="/blog"
      page={page}
      hasNext={list?.pageInfo.hasNextPage ?? false}
    />
  );
}

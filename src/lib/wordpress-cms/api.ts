import "server-only";
import { wpFetch } from "./client";
import {
  ALL_POST_SLUGS_QUERY,
  CATEGORY_BY_SLUG_QUERY,
  POST_BY_SLUG_QUERY,
  POST_CURSOR_QUERY,
  POST_LIST_QUERY,
  PREVIEW_POST_QUERY,
  SITE_QUERY,
  STICKY_POSTS_QUERY,
  TAG_BY_SLUG_QUERY,
  TAXONOMIES_QUERY,
} from "./queries";
import type {
  PageInfo,
  Post,
  PostCard,
  PostFilter,
  PostList,
  PreviewPost,
  Site,
  TaxonomyTerm,
  Term,
} from "./types";

export const POSTS_PER_PAGE = 9;
const MAX_CHUNK = 100;

export async function getPosts({
  first = POSTS_PER_PAGE,
  after,
  category,
  tag,
}: { first?: number; after?: string | null } & PostFilter = {}): Promise<PostList> {
  const data = await wpFetch<{ posts: PostList }>(
    POST_LIST_QUERY,
    { first, after: after ?? null, category: category ?? null, tag: tag ?? null },
    { tags: ["posts"] }
  );
  return data.posts;
}

/**
 * Cursor pagination -> numbered pages. Walks the (cheap, id-only) cursor chain
 * up to the page before `page`, then fetches that page. Returns null if the
 * page is out of range.
 */
export async function getPostsPage(
  page: number,
  filter: PostFilter = {},
  perPage = POSTS_PER_PAGE
): Promise<PostList | null> {
  let after: string | null = null;
  let remaining = (page - 1) * perPage;

  while (remaining > 0) {
    const first = Math.min(remaining, MAX_CHUNK);
    const data: { posts: { pageInfo: PageInfo } } = await wpFetch(
      POST_CURSOR_QUERY,
      { first, after, category: filter.category ?? null, tag: filter.tag ?? null },
      { tags: ["posts"] }
    );
    const { endCursor, hasNextPage } = data.posts.pageInfo;
    // Ran out of posts before reaching the requested page.
    if (!endCursor || (!hasNextPage && remaining > first)) return null;
    after = endCursor;
    remaining -= first;
  }

  const list = await getPosts({ first: perPage, after, ...filter });
  return list.nodes.length ? list : null;
}

export async function getStickyPosts(): Promise<PostCard[]> {
  const data = await wpFetch<{ posts: { nodes: PostCard[] } }>(
    STICKY_POSTS_QUERY,
    {},
    { tags: ["posts"] }
  );
  return data.posts.nodes;
}

export async function getAllPostSlugs(): Promise<
  { slug: string; modifiedGmt: string }[]
> {
  const all: { slug: string; modifiedGmt: string }[] = [];
  let after: string | null = null;
  for (let i = 0; i < 50; i++) {
    const data: {
      posts: { pageInfo: PageInfo; nodes: { slug: string; modifiedGmt: string }[] };
    } = await wpFetch(ALL_POST_SLUGS_QUERY, { after }, { tags: ["posts"] });
    all.push(...data.posts.nodes);
    if (!data.posts.pageInfo.hasNextPage || !data.posts.pageInfo.endCursor) break;
    after = data.posts.pageInfo.endCursor;
  }
  return all;
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  const data = await wpFetch<{ post: Post | null }>(
    POST_BY_SLUG_QUERY,
    { slug },
    { tags: [`post:${slug}`] }
  );
  return data.post;
}

export async function getTaxonomies(): Promise<{
  categories: TaxonomyTerm[];
  tags: TaxonomyTerm[];
}> {
  const data = await wpFetch<{
    categories: { nodes: TaxonomyTerm[] };
    tags: { nodes: TaxonomyTerm[] };
  }>(TAXONOMIES_QUERY, {}, { tags: ["terms"] });
  return { categories: data.categories.nodes, tags: data.tags.nodes };
}

export async function getCategories() {
  return (await getTaxonomies()).categories;
}

export async function getTags() {
  return (await getTaxonomies()).tags;
}

export async function getCategoryBySlug(slug: string): Promise<Term | null> {
  const data = await wpFetch<{ category: Term | null }>(
    CATEGORY_BY_SLUG_QUERY,
    { slug },
    { tags: ["terms"] }
  );
  return data.category;
}

export async function getTagBySlug(slug: string): Promise<Term | null> {
  const data = await wpFetch<{ tag: Term | null }>(
    TAG_BY_SLUG_QUERY,
    { slug },
    { tags: ["terms"] }
  );
  return data.tag;
}

export async function getSite(): Promise<Site | null> {
  const data = await wpFetch<{ headlessSite: Site | null }>(SITE_QUERY, {}, {
    tags: ["site"],
  });
  return data.headlessSite;
}

export async function getPreviewPost(id: number | string): Promise<PreviewPost | null> {
  const data = await wpFetch<{ post: PreviewPost | null }>(
    PREVIEW_POST_QUERY,
    { id: String(id) },
    { preview: true }
  );
  return data.post;
}

import type { ReactNode } from "react";
import { BLOG_COPY } from "../../constants/blogs";
import type { PostCard as PostCardType, TaxonomyTerm } from "../../lib/wordpress-cms/types";
import BlogShell from "./BlogShell";
import CategoryNav from "./CategoryNav";
import Pagination from "./Pagination";
import PostCard from "./PostCard";

export default function PostListView({
  header,
  categories,
  activeCategory,
  featured = [],
  posts,
  basePath,
  page,
  hasNext,
}: {
  header: ReactNode;
  categories: TaxonomyTerm[];
  activeCategory?: string;
  featured?: PostCardType[];
  posts: PostCardType[];
  basePath: string;
  page: number;
  hasNext: boolean;
}) {
  const featuredIds = new Set(featured.map((p) => p.databaseId));
  const rest = posts.filter((p) => !featuredIds.has(p.databaseId));

  return (
    <BlogShell>
      <section className="mx-auto mb-12 max-w-3xl text-center animate-fade-up">{header}</section>
      <CategoryNav categories={categories} active={activeCategory} />

      {featured.length === 0 && posts.length === 0 && (
        <p className="py-20 text-center text-white/60">{BLOG_COPY.empty}</p>
      )}

      {featured.length > 0 && (
        <section className="mb-8 grid grid-cols-1 gap-5" aria-label="Featured posts">
          {featured.map((post, i) => (
            <PostCard key={post.databaseId} post={post} large priority={i === 0} />
          ))}
        </section>
      )}

      {rest.length > 0 && (
        <section className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {rest.map((post, i) => (
            <PostCard key={post.databaseId} post={post} priority={i < 3 && featured.length === 0} />
          ))}
        </section>
      )}

      <Pagination basePath={basePath} page={page} hasNext={hasNext} />
    </BlogShell>
  );
}

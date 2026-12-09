import Link from "next/link";
import { BLOG_COPY } from "../../constants/blogs";

const btn =
  "min-w-32 rounded-full border border-white/10 bg-white/[0.055] px-5 py-3 text-center text-sm font-bold text-white no-underline transition hover:border-mintGlass/50 hover:bg-mintGlass/10";

/** `basePath` e.g. "/blog" or "/blog/category/seo"; page N lives at `${basePath}/page/N`. */
export default function Pagination({
  basePath,
  page,
  hasNext,
}: {
  basePath: string;
  page: number;
  hasNext: boolean;
}) {
  if (page <= 1 && !hasNext) return null;
  const href = (p: number) => (p <= 1 ? basePath : `${basePath}/page/${p}`);

  return (
    <nav className="mt-14 flex flex-wrap items-center justify-center gap-3" aria-label="Blog pagination">
      {page > 1 ? (
        <Link href={href(page - 1)} rel="prev" className={btn}>
          {BLOG_COPY.newer}
        </Link>
      ) : (
        <span className={`${btn} cursor-not-allowed opacity-35`}>{BLOG_COPY.newer}</span>
      )}
      <span className="min-w-24 text-center text-sm text-white/55">Page {page}</span>
      {hasNext ? (
        <Link href={href(page + 1)} rel="next" className={btn}>
          {BLOG_COPY.older}
        </Link>
      ) : (
        <span className={`${btn} cursor-not-allowed opacity-35`}>{BLOG_COPY.older}</span>
      )}
    </nav>
  );
}

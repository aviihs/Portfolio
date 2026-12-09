import Link from "next/link";
import type { TaxonomyTerm } from "../../lib/wordpress-cms/types";

export default function CategoryNav({
  categories,
  active,
}: {
  categories: TaxonomyTerm[];
  active?: string;
}) {
  if (!categories.length) return null;
  const chip = (on: boolean) =>
    `rounded-full border px-4 py-2 text-sm font-bold no-underline transition ${
      on
        ? "border-mintGlass/60 bg-mintGlass/15 text-mintGlass"
        : "border-white/10 bg-white/[0.04] text-white/70 hover:border-mintGlass/45 hover:text-mintGlass"
    }`;
  return (
    <nav aria-label="Categories" className="mb-10 flex flex-wrap justify-center gap-2">
      <Link href="/blog" className={chip(!active)}>
        All
      </Link>
      {categories.map((c) => (
        <Link key={c.slug} href={`/blog/category/${c.slug}`} className={chip(active === c.slug)}>
          {c.name}
        </Link>
      ))}
    </nav>
  );
}

import Image from "next/image";
import Link from "next/link";
import { DEFAULT_AUTHOR_NAME } from "../../constants/blogs";
import type { TocItem } from "../../lib/wordpress-cms/content";
import type { Author, Category, ImageNode } from "../../lib/wordpress-cms/types";
import { PartyPop, ShotOverlay } from "../Effects/PhotoFx";
import BlogShell from "./BlogShell";
import JsonLd from "./JsonLd";
import { TocMobile, TocSidebar } from "./Toc";

export type PostArticleProps = {
  title: string;
  subtitle?: string | null;
  author?: Author | null;
  publishedISO: string;
  publishedLabel: string;
  updatedLabel?: string | null;
  readingTime: number;
  categories: Category[];
  tags: Category[];
  image?: ImageNode | null;
  contentHtml: string;
  toc: TocItem[];
  showToc: boolean;
  jsonLd?: string | null;
  banner?: React.ReactNode;
};

export default function PostArticle(p: PostArticleProps) {
  const name = p.author?.name || DEFAULT_AUTHOR_NAME;
  const hasToc = p.showToc && p.toc.length > 0;
  const img = p.image;

  return (
    <BlogShell narrow={!hasToc}>
      <JsonLd json={p.jsonLd} />
      {p.banner}
      <article className="animate-fade-up">
        <Link
          href="/blog"
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm font-bold text-white/75 no-underline backdrop-blur transition hover:border-mintGlass/45 hover:text-mintGlass"
        >
          <span>←</span>
          <span>Back to journal</span>
        </Link>

        <header>
          {p.categories.length > 0 && (
            <div className="mb-5 flex flex-wrap gap-3">
              {p.categories.map((c) => (
                <Link
                  key={c.slug}
                  href={`/blog/category/${c.slug}`}
                  className="rounded-full border border-mintGlass/30 bg-mintGlass/10 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-mintGlass no-underline"
                >
                  {c.name}
                </Link>
              ))}
            </div>
          )}

          <h1 className="max-w-4xl text-4xl font-black leading-tight text-white sm:text-6xl">{p.title}</h1>
          {p.subtitle && (
            <p className="mt-6 max-w-3xl text-lg leading-8 text-white/65 sm:text-xl">{p.subtitle}</p>
          )}

          <div className="mt-8 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.055] p-4 shadow-2xl shadow-black/20 backdrop-blur-xl">
            {p.author?.avatar?.url ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={p.author.avatar.url}
                alt={name}
                width={48}
                height={48}
                className="h-12 w-12 rounded-full object-cover ring-1 ring-white/15"
              />
            ) : (
              <div className="grid h-12 w-12 place-items-center rounded-full bg-violetMist text-sm font-black">
                {name.charAt(0).toUpperCase()}
              </div>
            )}
            <div>
              <div className="font-bold text-white">{name}</div>
              <div className="flex flex-wrap items-center gap-x-2 text-sm text-white/55">
                <time dateTime={p.publishedISO}>{p.publishedLabel}</time>
                {p.updatedLabel && p.updatedLabel !== p.publishedLabel && (
                  <>
                    <span>•</span>
                    <span>Updated {p.updatedLabel}</span>
                  </>
                )}
                <span>•</span>
                <span>{p.readingTime} min read</span>
              </div>
            </div>
          </div>
        </header>

        {img?.sourceUrl && (
          <div className="group relative mt-10 overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[0.04] shadow-glow">
            <PartyPop />
            <Image
              src={img.sourceUrl}
              alt={img.altText || p.title}
              width={img.mediaDetails?.width || 1200}
              height={img.mediaDetails?.height || 630}
              priority
              sizes="(min-width: 1024px) 1024px, 100vw"
              className="max-h-[580px] w-full object-cover transition duration-[900ms] ease-out group-hover:scale-[1.03]"
            />
            <ShotOverlay />
          </div>
        )}

        {hasToc && <TocMobile items={p.toc} />}

        <div className={hasToc ? "mt-12 lg:grid lg:grid-cols-[1fr_260px] lg:gap-12" : "mt-12"}>
          <div
            className="blog-content min-w-0"
            dangerouslySetInnerHTML={{ __html: p.contentHtml }}
          />
          {hasToc && <TocSidebar items={p.toc} />}
        </div>

        {p.tags.length > 0 && (
          <div className="mt-12 flex flex-wrap gap-2 border-t border-white/10 pt-6">
            {p.tags.map((t) => (
              <Link
                key={t.slug}
                href={`/blog/tag/${t.slug}`}
                className="rounded-full bg-violetMist/10 px-3 py-1.5 text-sm font-bold text-violet-200 no-underline"
              >
                #{t.name}
              </Link>
            ))}
          </div>
        )}
      </article>
    </BlogShell>
  );
}

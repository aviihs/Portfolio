import Image from "next/image";
import Link from "next/link";
import { BLOG_COPY, DEFAULT_AUTHOR_NAME } from "../../constants/blogs";
import { formatDate, stripHtml } from "../../lib/wordpress-cms/format";
import { PartyPop, ShotOverlay } from "../Effects/PhotoFx";
import type { PostCard as PostCardType } from "../../lib/wordpress-cms/types";

export default function PostCard({
  post,
  priority = false,
  large = false,
}: {
  post: PostCardType;
  priority?: boolean;
  large?: boolean;
}) {
  const image = post.featuredImage?.node;
  const author = post.author?.node;
  const category = post.categories.nodes[0];
  const summary = post.postDetails?.subtitle || stripHtml(post.excerpt);

  return (
    <article className="group animate-fade-up">
      <Link
        href={`/blog/${post.slug}`}
        className={`block h-full overflow-hidden rounded-[1.35rem] border border-white/10 bg-white/[0.055] text-white no-underline shadow-2xl shadow-black/20 backdrop-blur-xl transition duration-300 hover:-translate-y-2 hover:border-mintGlass/45 hover:bg-white/[0.075] hover:shadow-glow ${
          large ? "md:grid md:grid-cols-2" : ""
        }`}
      >
        <div className={`relative overflow-hidden bg-white/5 ${large ? "h-64 md:h-full md:min-h-[320px]" : "h-60"}`}>
          {image?.sourceUrl ? (
            <Image
              src={image.sourceUrl}
              alt={image.altText || post.title}
              fill
              sizes={large ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"}
              priority={priority}
              className="object-cover transition duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="grid h-full place-items-center bg-gradient-to-br from-white/10 to-violetMist/10 text-sm text-white/40">
              {BLOG_COPY.noImage}
            </div>
          )}
          <ShotOverlay />
          <PartyPop />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
          {category && (
            <span className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-ink/70 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur">
              {category.name}
            </span>
          )}
          {post.isSticky && (
            <span className="absolute right-4 top-4 rounded-full bg-mintGlass px-3 py-1.5 text-xs font-black uppercase tracking-wider text-ink">
              {BLOG_COPY.featured}
            </span>
          )}
        </div>

        <div className={`flex flex-col p-5 ${large ? "md:p-8" : "min-h-[260px]"}`}>
          <div className="mb-4 flex flex-wrap items-center gap-2 text-xs text-white/50">
            <span className="text-white/75">{author?.name || DEFAULT_AUTHOR_NAME}</span>
            <span className="text-white/25">·</span>
            <time dateTime={post.dateGmt}>{formatDate(post.dateGmt)}</time>
            <span className="text-white/25">·</span>
            <span>{post.readingTime} min read</span>
          </div>

          <h2 className={`line-clamp-3 font-extrabold leading-snug text-white ${large ? "text-2xl md:text-3xl" : "text-xl"}`}>
            {post.title}
          </h2>
          <p className="mt-3 line-clamp-4 flex-1 text-sm leading-7 text-white/60">{summary}</p>

          <div className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-mintGlass">
            <span>{BLOG_COPY.readArticle}</span>
            <span className="transition duration-300 group-hover:translate-x-1">→</span>
          </div>
        </div>
      </Link>
    </article>
  );
}

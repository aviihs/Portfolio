import { SITE_URL } from "../../../constants/seo";
import { getPosts } from "../../../lib/wordpress-cms/api";
import { gmtToDate, stripHtml } from "../../../lib/wordpress-cms/format";

export const revalidate = 3600;

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function GET() {
  const posts = await getPosts({ first: 20 }).catch(() => null);
  const items = (posts?.nodes ?? [])
    .map((p) => {
      const url = `${SITE_URL}/blog/${p.slug}`;
      return `<item><title>${esc(p.title)}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><pubDate>${gmtToDate(p.dateGmt).toUTCString()}</pubDate><description>${esc(stripHtml(p.excerpt))}</description></item>`;
    })
    .join("");

  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>Shiva Bhusal - Blog</title><link>${SITE_URL}/blog</link><description>Notes on development, design and SEO.</description>${items}</channel></rss>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}

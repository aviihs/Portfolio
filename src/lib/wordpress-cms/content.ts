import "server-only";
import sanitizeHtml from "sanitize-html";
import { codeToHtml } from "shiki";

export type TocItem = { id: string; text: string; level: 2 | 3 };

const CMS_HOST = "cms.shiva69.com.np";
const EMBED_HOSTS = [
  "www.youtube.com",
  "www.youtube-nocookie.com",
  "player.vimeo.com",
  "codepen.io",
];

const NON_POST_PATHS = /^\/(wp-content|wp-admin|wp-includes|wp-json|graphql|category|tag|author)\b/;

function rewriteHref(href: string): string {
  try {
    const url = new URL(href);
    if (url.hostname !== CMS_HOST) return href;
    if (NON_POST_PATHS.test(url.pathname)) return href;
    const slug = url.pathname.replace(/^\/+|\/+$/g, "");
    if (!slug || slug.includes("/")) return href;
    return `/blog/${slug}${url.hash}`;
  } catch {
    return href;
  }
}

function slugify(text: string) {
  return (
    text
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^\p{L}\p{N}\s-]/gu, "")
      .trim()
      .replace(/\s+/g, "-")
      .slice(0, 80) || "section"
  );
}

function stripTags(html: string) {
  return html
    .replace(/<[^>]*>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&#8217;/g, "'")
    .replace(/&nbsp;/g, " ")
    .trim();
}

function decodeEntities(s: string) {
  return s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;/g, "'")
    .replace(/&amp;/g, "&");
}

function sanitize(html: string) {
  return sanitizeHtml(html, {
    allowedTags: [
      ...sanitizeHtml.defaults.allowedTags,
      "img", "figure", "figcaption", "iframe", "h1", "h2", "h3", "h4", "h5", "h6",
      "details", "summary", "mark", "del", "ins", "sup", "sub", "u", "s", "kbd",
      "video", "source", "picture", "caption", "colgroup", "col",
    ],
    allowedAttributes: {
      "*": ["class", "id", "title", "lang", "dir", "aria-label"],
      a: ["href", "name", "target", "rel", "title"],
      img: ["src", "srcset", "sizes", "alt", "width", "height", "loading", "decoding", "title"],
      iframe: ["src", "width", "height", "title", "allow", "allowfullscreen", "loading", "frameborder"],
      video: ["src", "controls", "poster", "width", "height", "preload"],
      source: ["src", "type", "srcset", "media"],
      td: ["colspan", "rowspan"],
      th: ["colspan", "rowspan", "scope"],
      ol: ["start", "type", "reversed"],
    },
    allowedSchemes: ["http", "https", "mailto", "tel"],
    allowedIframeHostnames: EMBED_HOSTS,
    transformTags: {
      a: (tagName, attribs) => {
        const href = attribs.href ? rewriteHref(attribs.href) : attribs.href;
        const external = href && /^https?:\/\//i.test(href);
        return {
          tagName,
          attribs: {
            ...attribs,
            ...(href ? { href } : {}),
            ...(external ? { rel: "noopener noreferrer", target: "_blank" } : {}),
          },
        };
      },
    },
  });
}

function addHeadingIds(html: string): { html: string; toc: TocItem[] } {
  const toc: TocItem[] = [];
  const used = new Map<string, number>();

  const out = html.replace(
    /<h([23])([^>]*)>([\s\S]*?)<\/h\1>/gi,
    (_m, level: string, attrs: string, inner: string) => {
      const text = stripTags(inner);
      const existing = attrs.match(/\sid="([^"]+)"/)?.[1];
      let id = existing || slugify(text);
      const n = used.get(id) ?? 0;
      used.set(id, n + 1);
      if (n > 0) id = `${id}-${n + 1}`;
      toc.push({ id, text, level: Number(level) as 2 | 3 });
      const cleanAttrs = attrs.replace(/\sid="[^"]*"/, "");
      return `<h${level}${cleanAttrs} id="${id}">${inner}</h${level}>`;
    }
  );
  return { html: out, toc };
}

async function highlightCode(html: string): Promise<string> {
  const re = /<pre([^>]*)>\s*<code([^>]*)>([\s\S]*?)<\/code>\s*<\/pre>/gi;
  const matches = [...html.matchAll(re)];
  if (!matches.length) return html;

  const replacements = await Promise.all(
    matches.map(async (m) => {
      const lang =
        (m[1] + " " + m[2]).match(/(?:language|lang)-([\w+#-]+)/i)?.[1]?.toLowerCase() ??
        "text";
      try {
        return await codeToHtml(decodeEntities(m[3]), {
          lang,
          theme: "github-dark",
        });
      } catch {
        try {
          return await codeToHtml(decodeEntities(m[3]), {
            lang: "text",
            theme: "github-dark",
          });
        } catch {
          return m[0];
        }
      }
    })
  );

  let i = 0;
  return html.replace(re, () => replacements[i++]);
}

/** Sanitize, rewrite links, add heading ids (+ TOC) and highlight code. */
export async function processContent(
  rawHtml: string | null | undefined
): Promise<{ html: string; toc: TocItem[] }> {
  const clean = sanitize(rawHtml ?? "");
  const { html, toc } = addHeadingIds(clean);
  return { html: await highlightCode(html), toc };
}

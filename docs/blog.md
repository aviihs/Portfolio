# Blog (headless WordPress)

Content lives in WordPress (`https://cms.shiva69.com.np`) and is fetched **server-side only** over GraphQL.
The public blog is at `/blog`. The old `/blogs` URLs 308-redirect to `/blog`.

## Env vars
See `.env.example`. Local values go in `.env.local` (git-ignored); production values in Vercel.

| Var | Purpose |
|---|---|
| `WORDPRESS_GRAPHQL_URL` | GraphQL endpoint (required) |
| `WORDPRESS_AUTH_USER`, `WORDPRESS_APP_PASSWORD` | Basic auth, used only for draft preview |
| `WORDPRESS_PREVIEW_SECRET` | Secret for `/api/preview` |
| `REVALIDATE_SECRET` | Secret for `/api/revalidate` |

Generate secrets with `openssl rand -hex 32` (run it twice, once per secret).

## Content flow
`src/lib/wordpress-cms/` — `client.ts` (fetch, 10s timeout, error logging), `queries.ts`, `types.ts`, `api.ts`,
`content.ts` (sanitize, link rewrite, heading ids + TOC, shiki), `metadata.ts` (CMS `seo` -> Next metadata).

- Pages are ISR (`revalidate = 3600`) with fetch tags `wordpress`, `posts`, `terms`, `post:<slug>`.
- Pagination: `/blog/page/N` (also `/blog/category/<slug>/page/N`, `/blog/tag/<slug>/page/N`). Cursor pagination is mapped
  to page numbers by walking id-only cursor queries.
- If the CMS is down at build time, `generateStaticParams` returns `[]` and pages render on demand.

## Add a post
Publish it in WordPress. It appears within an hour, or immediately once the revalidate webhook is configured.
Sticky posts are highlighted at the top of `/blog`. Tag pages are `noindex` and not in the sitemap.

## Preview
WordPress "Preview" opens `/api/preview?secret=…&id=<postId>&type=post`, which enables draft mode and redirects to
`/blog/preview/<id>` (fetched with Basic auth, `noindex`). "Exit preview" calls `/api/preview/disable`.

## Revalidation
WordPress POSTs to `/api/revalidate` with header `x-revalidate-secret`. Body `{ "event": "post", "slug": "…" }`
revalidates `wordpress`, `post:<slug>` and `/blog/<slug>`; any other event revalidates the `wordpress` tag.

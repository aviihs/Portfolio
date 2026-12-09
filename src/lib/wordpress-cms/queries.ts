export const POST_CARD_FRAGMENT = /* GraphQL */ `
  fragment PostCard on Post {
    databaseId slug title excerpt date dateGmt modifiedGmt readingTime isSticky
    postDetails { subtitle }
    featuredImage { node { sourceUrl(size: LARGE) altText mediaDetails { width height } } }
    categories { nodes { name slug } }
    author { node { name slug avatar { url } } }
  }
`;

export const SEO_FRAGMENT = /* GraphQL */ `
  fragment Seo on HeadlessSeo {
    title description canonicalUrl robots
    openGraph { title description url type siteName locale image { url width height alt } }
    twitter { card title description image }
    article { publishedTime modifiedTime author section tags }
    jsonLd
  }
`;

export const POST_LIST_QUERY = /* GraphQL */ `
  ${POST_CARD_FRAGMENT}
  query PostList($first: Int = 10, $after: String, $category: String, $tag: String) {
    posts(first: $first, after: $after, where: { status: PUBLISH, categoryName: $category, tag: $tag, orderby: { field: DATE, order: DESC } }) {
      pageInfo { hasNextPage endCursor }
      nodes { ...PostCard }
    }
  }
`;

/** Cheap query used only to find the cursor that precedes page N. */
export const POST_CURSOR_QUERY = /* GraphQL */ `
  query PostCursor($first: Int!, $after: String, $category: String, $tag: String) {
    posts(first: $first, after: $after, where: { status: PUBLISH, categoryName: $category, tag: $tag, orderby: { field: DATE, order: DESC } }) {
      pageInfo { hasNextPage endCursor }
    }
  }
`;

export const STICKY_POSTS_QUERY = /* GraphQL */ `
  ${POST_CARD_FRAGMENT}
  query StickyPosts {
    posts(first: 3, where: { isSticky: true, status: PUBLISH }) { nodes { ...PostCard } }
  }
`;

export const POST_BY_SLUG_QUERY = /* GraphQL */ `
  ${POST_CARD_FRAGMENT}
  ${SEO_FRAGMENT}
  query PostBySlug($slug: ID!) {
    post(id: $slug, idType: SLUG) {
      ...PostCard
      content
      postDetails { subtitle showTableOfContents }
      heroImage: featuredImage { node { sourceUrl altText mediaDetails { width height } } }
      author { node { name slug description avatar { url } } }
      tags { nodes { name slug } }
      seo { ...Seo }
    }
  }
`;

export const ALL_POST_SLUGS_QUERY = /* GraphQL */ `
  query AllPostSlugs($after: String) {
    posts(first: 100, after: $after, where: { status: PUBLISH }) {
      pageInfo { hasNextPage endCursor }
      nodes { slug modifiedGmt }
    }
  }
`;

export const TAXONOMIES_QUERY = /* GraphQL */ `
  query Taxonomies {
    categories(first: 100, where: { hideEmpty: true }) { nodes { name slug count description frontendUrl } }
    tags(first: 100, where: { hideEmpty: true }) { nodes { name slug count } }
  }
`;

export const CATEGORY_BY_SLUG_QUERY = /* GraphQL */ `
  ${SEO_FRAGMENT}
  query CategoryBySlug($slug: ID!) {
    category(id: $slug, idType: SLUG) { name slug description count seo { ...Seo } }
  }
`;

export const TAG_BY_SLUG_QUERY = /* GraphQL */ `
  ${SEO_FRAGMENT}
  query TagBySlug($slug: ID!) {
    tag(id: $slug, idType: SLUG) { name slug description count seo { ...Seo } }
  }
`;

export const SITE_QUERY = /* GraphQL */ `
  query Site {
    headlessSite { frontendUrl blogUrl siteName alternateName description locale personName socialProfiles twitterCard defaultOgImage { url width height } }
  }
`;

// Requires Authorization: Basic base64(user:application-password)
export const PREVIEW_POST_QUERY = /* GraphQL */ `
  query PreviewPost($id: ID!) {
    post(id: $id, idType: DATABASE_ID, asPreview: true) {
      databaseId slug title content date modified readingTime
      postDetails { subtitle showTableOfContents }
      featuredImage { node { sourceUrl altText mediaDetails { width height } } }
      author { node { name avatar { url } } }
      categories { nodes { name slug } }
      tags { nodes { name slug } }
    }
  }
`;

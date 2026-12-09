export type Category = { name: string; slug: string };

export type ImageNode = {
  sourceUrl: string;
  altText: string | null;
  mediaDetails: { width: number; height: number } | null;
};

export type Author = {
  name: string;
  slug?: string;
  description?: string | null;
  avatar: { url: string } | null;
};

export type PostCard = {
  databaseId: number;
  slug: string;
  title: string;
  excerpt: string | null;
  date: string;
  dateGmt: string;
  modifiedGmt: string;
  readingTime: number;
  isSticky: boolean;
  postDetails: { subtitle: string | null } | null;
  featuredImage: { node: ImageNode } | null;
  categories: { nodes: Category[] };
  author: { node: Author } | null;
};

export type SeoImage = {
  url: string;
  width: number | null;
  height: number | null;
  alt: string | null;
  type?: string | null;
};

export type Seo = {
  title: string | null;
  description: string | null;
  canonicalUrl: string | null;
  robots: string[] | null;
  openGraph: {
    title: string | null;
    description: string | null;
    url: string | null;
    type: string | null;
    siteName: string | null;
    locale: string | null;
    image: SeoImage | null;
  } | null;
  twitter: {
    card: string | null;
    title: string | null;
    description: string | null;
    image: string | null;
  } | null;
  article: {
    publishedTime: string | null;
    modifiedTime: string | null;
    author: string | null;
    section: string | null;
    tags: string[] | null;
  } | null;
  jsonLd: string | null;
};

export type Post = PostCard & {
  content: string | null;
  postDetails: { subtitle: string | null; showTableOfContents: boolean } | null;
  heroImage: { node: ImageNode } | null;
  author: { node: Author } | null;
  tags: { nodes: Category[] };
  seo: Seo | null;
};

export type PreviewPost = {
  databaseId: number;
  slug: string | null;
  title: string;
  content: string | null;
  date: string;
  modified: string;
  readingTime: number;
  postDetails: { subtitle: string | null; showTableOfContents: boolean } | null;
  featuredImage: { node: ImageNode } | null;
  author: { node: Author } | null;
  categories: { nodes: Category[] };
  tags: { nodes: Category[] };
};

export type PageInfo = { hasNextPage: boolean; endCursor: string | null };

export type PostList = { pageInfo: PageInfo; nodes: PostCard[] };

export type Term = {
  name: string;
  slug: string;
  description: string | null;
  count: number | null;
  seo: Seo | null;
};

export type TaxonomyTerm = {
  name: string;
  slug: string;
  count: number | null;
  description?: string | null;
  frontendUrl?: string | null;
};

export type Site = {
  frontendUrl: string;
  blogUrl: string;
  siteName: string;
  alternateName: string | null;
  description: string | null;
  locale: string | null;
  personName: string | null;
  socialProfiles: string[] | null;
  twitterCard: string | null;
  defaultOgImage: { url: string; width: number | null; height: number | null } | null;
};

export type PostFilter = { category?: string; tag?: string };

import "server-only";

const TIMEOUT_MS = 10_000;

type WpFetchOptions = {
  revalidate?: number | false;
  tags?: string[];
  preview?: boolean;
  /** Used only for logging when a request fails. */
  name?: string;
};

type GraphQLResponse<T> = {
  data?: T;
  errors?: { message: string }[];
};

function endpoint() {
  const url = process.env.WORDPRESS_GRAPHQL_URL;
  if (!url) throw new Error("WORDPRESS_GRAPHQL_URL is not set");
  return url;
}

function queryName(query: string) {
  return query.match(/\bquery\s+(\w+)/)?.[1] ?? "anonymous";
}

/**
 * Server-side GraphQL fetch against the headless WordPress CMS.
 * Throws on HTTP errors, GraphQL `errors`, and timeouts.
 */
export async function wpFetch<T>(
  query: string,
  variables: Record<string, unknown> = {},
  { revalidate = 3600, tags = [], preview = false, name }: WpFetchOptions = {}
): Promise<T> {
  const label = name ?? queryName(query);
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  };

  if (preview) {
    const user = process.env.WORDPRESS_AUTH_USER;
    const pass = process.env.WORDPRESS_APP_PASSWORD;
    if (!user || !pass) {
      throw new Error("WORDPRESS_AUTH_USER / WORDPRESS_APP_PASSWORD not set");
    }
    headers.Authorization = `Basic ${Buffer.from(`${user}:${pass}`).toString("base64")}`;
  }

  let res: Response;
  try {
    res = await fetch(endpoint(), {
      method: "POST",
      headers,
      body: JSON.stringify({ query, variables }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
      ...(preview
        ? { cache: "no-store" as const }
        : { next: { revalidate, tags: ["wordpress", ...tags] } }),
    });
  } catch (err) {
    console.error(`[wordpress] ${label} request failed:`, (err as Error).message);
    throw err;
  }

  if (!res.ok) {
    console.error(`[wordpress] ${label} HTTP ${res.status}`);
    throw new Error(`WordPress GraphQL HTTP ${res.status} (${label})`);
  }

  const json = (await res.json()) as GraphQLResponse<T>;

  if (json.errors?.length) {
    const message = json.errors.map((e) => e.message).join("; ");
    console.error(`[wordpress] ${label} GraphQL error: ${message}`);
    throw new Error(`WordPress GraphQL error (${label}): ${message}`);
  }
  if (!json.data) throw new Error(`WordPress GraphQL empty response (${label})`);

  return json.data;
}

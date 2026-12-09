import { revalidatePath, revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { safeEqual } from "../../../lib/wordpress-cms/secret";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || !safeEqual(request.headers.get("x-revalidate-secret"), secret)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let body: { event?: string; slug?: string } = {};
  try {
    body = await request.json();
  } catch {
    // an empty/invalid body still revalidates everything below
  }

  revalidateTag("wordpress");

  const slug = typeof body.slug === "string" ? body.slug : "";
  if (body.event === "post" && /^[\w-]+$/.test(slug)) {
    revalidateTag(`post:${slug}`);
    revalidatePath(`/blog/${slug}`);
  }

  return NextResponse.json({ revalidated: true, now: Date.now() });
}

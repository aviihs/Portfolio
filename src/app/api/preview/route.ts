import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { safeEqual } from "../../../lib/wordpress-cms/secret";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const secret = process.env.WORDPRESS_PREVIEW_SECRET;
  const id = searchParams.get("id");

  if (!secret || !safeEqual(searchParams.get("secret"), secret)) {
    return new Response("Unauthorized", { status: 401 });
  }
  if (!id || !/^\d+$/.test(id)) {
    return new Response("Missing or invalid id", { status: 400 });
  }

  (await draftMode()).enable();
  redirect(`/blog/preview/${id}`);
}

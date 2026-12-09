import Link from "next/link";
import BlogShell from "../../components/Blog/BlogShell";

export default function BlogNotFound() {
  return (
    <BlogShell>
      <div className="grid min-h-[50vh] place-items-center text-center">
        <div>
          <h1 className="text-4xl font-black">Post not found</h1>
          <p className="mt-4 text-white/60">That article doesn&apos;t exist or has been moved.</p>
          <Link
            href="/blog"
            className="mt-8 inline-block rounded-full border border-white/10 bg-white/[0.055] px-6 py-3 font-bold text-mintGlass no-underline hover:border-mintGlass/50"
          >
            ← Back to the blog
          </Link>
        </div>
      </div>
    </BlogShell>
  );
}

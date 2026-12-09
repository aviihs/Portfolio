import BlogShell from "../../components/Blog/BlogShell";

export default function BlogLoading() {
  return (
    <BlogShell>
      <div className="mx-auto mb-14 max-w-3xl animate-soft-pulse space-y-4 text-center">
        <div className="mx-auto h-8 w-32 rounded-full bg-white/10" />
        <div className="mx-auto h-16 w-3/4 rounded-2xl bg-white/10" />
      </div>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="h-[480px] animate-soft-pulse rounded-[1.35rem] border border-white/10 bg-white/[0.05]" />
        ))}
      </div>
    </BlogShell>
  );
}

import BlogShell from "../../../components/Blog/BlogShell";

export default function PostLoading() {
  return (
    <BlogShell narrow>
      <div className="animate-soft-pulse space-y-5">
        <div className="h-10 w-40 rounded-full bg-white/10" />
        <div className="h-16 w-4/5 rounded-2xl bg-white/10" />
        <div className="h-20 rounded-2xl bg-white/10" />
        <div className="h-96 rounded-3xl bg-white/10" />
      </div>
    </BlogShell>
  );
}

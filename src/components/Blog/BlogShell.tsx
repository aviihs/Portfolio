import type { ReactNode } from "react";
import { CMS_LOGIN_URL } from "../../constants/blogs";
import Particle from "../Particle";

export default function BlogShell({
  children,
  narrow = false,
}: {
  children: ReactNode;
  narrow?: boolean;
}) {
  return (
    <main className="min-h-screen overflow-hidden px-4 py-24 text-white sm:px-6 lg:px-8">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_20%_10%,rgba(88,230,198,0.14),transparent_28%),radial-gradient(circle_at_80%_15%,rgba(199,112,240,0.18),transparent_30%),linear-gradient(135deg,#080A12_0%,#111827_48%,#160B24_100%)]" />
      <Particle />
      <div className={`mx-auto ${narrow ? "max-w-5xl" : "max-w-7xl"}`}>
        {children}
        <div className="mt-16 flex justify-center border-t border-white/10 pt-6">
          <a
            href={CMS_LOGIN_URL}
            target="_blank"
            rel="nofollow noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-bold text-white/55 no-underline transition hover:border-mintGlass/45 hover:text-mintGlass"
          >
            <span aria-hidden="true">🔒</span>
            Author login
          </a>
        </div>
      </div>
    </main>
  );
}

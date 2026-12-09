import type { TocItem } from "../../lib/wordpress-cms/content";

function List({ items }: { items: TocItem[] }) {
  return (
    <ul className="m-0 list-none space-y-2 p-0 text-sm">
      {items.map((t) => (
        <li key={t.id} className={t.level === 3 ? "pl-4" : ""}>
          <a href={`#${t.id}`} className="text-white/65 no-underline transition hover:text-mintGlass">
            {t.text}
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Collapsible on mobile, sticky sidebar on desktop (CSS-only). */
export function TocMobile({ items }: { items: TocItem[] }) {
  if (!items.length) return null;
  return (
    <details className="mt-10 rounded-2xl border border-white/10 bg-white/[0.055] p-4 lg:hidden">
      <summary className="cursor-pointer text-sm font-bold text-white">Table of contents</summary>
      <div className="mt-3">
        <List items={items} />
      </div>
    </details>
  );
}

export function TocSidebar({ items }: { items: TocItem[] }) {
  if (!items.length) return null;
  return (
    <aside className="hidden lg:block">
      <nav
        aria-label="Table of contents"
        className="sticky top-24 max-h-[calc(100vh-8rem)] overflow-y-auto rounded-2xl border border-white/10 bg-white/[0.055] p-5 backdrop-blur-xl"
      >
        <p className="mb-3 text-xs font-black uppercase tracking-[0.22em] text-mintGlass">On this page</p>
        <List items={items} />
      </nav>
    </aside>
  );
}

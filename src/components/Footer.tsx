import { SITE_AUTHOR, SOCIAL_LINKS } from "../constants/site";

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 bg-ink/80 px-4 py-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
        <div>
          <p className="m-0 text-lg font-black">{SITE_AUTHOR}</p>
          <p className="m-0 mt-1 text-sm text-white/60">Software Engineer · Product Builder</p>
          <p className="m-0 text-sm text-white/60">Kathmandu, Nepal</p>
          <p className="m-0 mt-3 text-xs text-white/45">
            Designed and developed by {SITE_AUTHOR}. Copyright © {year} {SITE_AUTHOR}.
          </p>
        </div>
        <div className="flex flex-col items-center gap-4 md:items-end">
          <ul className="m-0 flex list-none gap-3 p-0">
            {SOCIAL_LINKS.map(({ href, icon: Icon, label }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/10 text-white transition hover:border-accent/50 hover:text-accent"
                >
                  <Icon />
                </a>
              </li>
            ))}
          </ul>
          <a href="#top" className="text-sm font-bold text-white/70 no-underline hover:text-accent">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { AiOutlineClose, AiOutlineMail } from "react-icons/ai";
import { BsGeoAlt } from "react-icons/bs";
import { CONTACT_EMAIL } from "../constants/home";
import ThemeToggle from "./Layout/ThemeToggle";
import ScrollProgress from "./Effects/ScrollProgress";
import {
  NAV_ITEMS,
  RESUME_PDF_PATH,
  SITE_AUTHOR,
  SOCIAL_LINKS,
} from "../constants/site";

const LIST: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05, delayChildren: 0.12 } },
};

const ITEM: Variants = {
  hidden: { opacity: 0, x: 16 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.45, ease: "easeOut" } },
};

const subscribeNoop = () => () => {};

/** True only after hydration, so the portal never renders on the server. */
function useIsClient() {
  return useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );
}

function isActive(path: string, pathname: string) {
  if (path.includes("#")) return false;
  return path === "/"
    ? pathname === "/"
    : pathname === path || pathname.startsWith(`${path}/`);
}

function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const isClient = useIsClient();

  const close = () => setOpen(false);

  // Close on route change.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // While open: lock scroll, close on Escape or when the viewport reaches desktop size.
  useEffect(() => {
    if (!open) return;

    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        setScrolled(window.scrollY >= 20);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-white/10 bg-ink/75 shadow-2xl shadow-black/20 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      {/* Slim info bar, desktop only; folds away once the page scrolls */}
      <div
        className={`hidden overflow-hidden border-b border-white/10 bg-ink/60 text-xs text-white/65 transition-all duration-300 md:block ${
          scrolled ? "max-h-0 border-transparent opacity-0" : "max-h-10 opacity-100"
        }`}
      >
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <p className="m-0 flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5"><BsGeoAlt className="text-accent" /> Kathmandu, Nepal</span>
            <span className="text-white/25">|</span>
            <span>Freelance / remote collaboration</span>
          </p>
          <div className="flex items-center gap-5">
            <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex items-center gap-1.5 text-white/65 no-underline transition hover:text-accent">
              <AiOutlineMail className="text-sm text-accent" /> {CONTACT_EMAIL}
            </a>
            <a href={RESUME_PDF_PATH} download className="text-white/65 no-underline transition hover:text-accent">
              Resume ↓
            </a>
            <span className="flex items-center gap-3">
              {SOCIAL_LINKS.map(({ href, label, icon: Icon }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="text-sm text-white/55 transition hover:text-accent">
                  <Icon />
                </a>
              ))}
            </span>
          </div>
        </div>
      </div>
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="/" className="inline-flex items-center gap-3 text-white no-underline">
          <span className="text-3xl font-black tracking-tight text-accent" aria-label={SITE_AUTHOR}>
            Sb<span className="text-brand">.</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-2 md:flex">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.path, pathname);
            return (
              <Link
                key={item.path}
                href={item.path}
                aria-current={active ? "page" : undefined}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold no-underline transition ${
                  active
                    ? "bg-accent text-ink"
                    : "text-white/75 hover:bg-white/[0.07] hover:text-white"
                }`}
              >
                <Icon className="translate-y-px" />
                {item.label}
              </Link>
            );
          })}
          <ThemeToggle />
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
        <ThemeToggle />
        <button
          type="button"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(true)}
          className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-full border border-white/10 bg-white/[0.05] text-white md:hidden"
        >
          <span className="h-[2px] w-5 rounded-full bg-current" />
          <span className="h-[2px] w-3 self-end rounded-full bg-current" style={{ marginRight: 12 }} />
        </button>
        </div>
      </nav>

      {/* Scroll progress sits on the nav's bottom edge */}
      <ScrollProgress />

      {isClient &&
        createPortal(
          <AnimatePresence>
            {open && (
              <motion.div key="mobile-menu" className="fixed inset-0 z-[100] md:hidden">
                <motion.div
                  aria-hidden
                  className="absolute inset-0 bg-black/55 backdrop-blur-sm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  onClick={close}
                />

                <motion.aside
                  id="mobile-menu"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Main menu"
                  className="absolute inset-y-0 right-0 flex w-[84%] max-w-sm flex-col border-l border-white/10 bg-ink shadow-2xl shadow-black/50"
                  initial={{ x: "100%" }}
                  animate={{ x: 0 }}
                  exit={{ x: "100%" }}
                  transition={{ type: "spring", stiffness: 340, damping: 36 }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={{ left: 0, right: 0.4 }}
                  onDragEnd={(_, info) => {
                    if (info.offset.x > 80 || info.velocity.x > 400) close();
                  }}
                >
                  <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
                    <span className="text-2xl font-black tracking-tight text-accent">Sb<span className="text-brand">.</span></span>
                    <button
                      type="button"
                      aria-label="Close menu"
                      autoFocus
                      onClick={close}
                      className="grid h-10 w-10 place-items-center rounded-full text-xl text-white/70 transition hover:bg-white/[0.07] hover:text-white"
                    >
                      <AiOutlineClose />
                    </button>
                  </div>

                  <motion.ul
                    className="m-0 flex-1 list-none space-y-1 overflow-y-auto px-3 py-6"
                    variants={LIST}
                    initial="hidden"
                    animate="visible"
                  >
                    <motion.li
                      variants={ITEM}
                      className="px-3 pb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-white/40"
                    >
                      Navigate
                    </motion.li>
                    {NAV_ITEMS.map((item) => {
                      const Icon = item.icon;
                      const active = isActive(item.path, pathname);
                      return (
                        <motion.li key={item.path} variants={ITEM}>
                          <Link
                            href={item.path}
                            onClick={close}
                            aria-current={active ? "page" : undefined}
                            className={`group flex items-center gap-4 rounded-2xl px-3 py-3 text-base font-bold no-underline transition-colors ${
                              active
                                ? "bg-white/[0.08] text-white"
                                : "text-white/70 hover:bg-white/[0.05] hover:text-white"
                            }`}
                          >
                            <span
                              className={`grid h-10 w-10 place-items-center rounded-xl border text-lg transition-colors ${
                                active
                                  ? "border-transparent bg-accent text-ink"
                                  : "border-white/10 bg-white/[0.04] text-accent"
                              }`}
                            >
                              <Icon />
                            </span>
                            {item.label}
                            <span className="ml-auto text-sm text-white/30 transition-transform group-hover:translate-x-0.5">
                              →
                            </span>
                          </Link>
                        </motion.li>
                      );
                    })}
                  </motion.ul>

                  <motion.div
                    className="space-y-4 border-t border-white/10 p-5"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.35, ease: "easeOut" }}
                  >
                    <div className="flex justify-center gap-3">
                      {SOCIAL_LINKS.map(({ href, label, icon: Icon }) => (
                        <a
                          key={label}
                          href={href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={label}
                          className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-lg text-white/75 transition hover:border-accent/45 hover:text-accent"
                        >
                          <Icon />
                        </a>
                      ))}
                    </div>
                  </motion.div>
                </motion.aside>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </header>
  );
}

export default NavBar;

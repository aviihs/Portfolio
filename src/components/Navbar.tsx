"use client";

import { useEffect, useRef, useState } from "react";
import logo from "../Assets/logo.png";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CgGitFork } from "react-icons/cg";
import { AiFillStar } from "react-icons/ai";
import {
  NAV_ITEMS,
  PORTFOLIO_REPO_URL,
  SITE_AUTHOR,
} from "../constants/site";

function NavBar() {
  const [expand, updateExpanded] = useState(false);
  const [navColour, updateNavbar] = useState(false);
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);

  // Close the menu on route change.
  useEffect(() => {
    updateExpanded(false);
  }, [pathname]);

  // While open: lock body scroll, close on Escape / outside click / desktop resize.
  useEffect(() => {
    if (!expand) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") updateExpanded(false);
    };
    const onPointer = (e: PointerEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) updateExpanded(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) updateExpanded(false);
    };

    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    window.addEventListener("resize", onResize);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("resize", onResize);
    };
  }, [expand]);

  useEffect(() => {
    let frameId = 0;

    function scrollHandler() {
      if (frameId) return;

      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        const shouldUseScrolledStyle = window.scrollY >= 20;
        updateNavbar(shouldUseScrolledStyle);
      });
    }

    scrollHandler();
    window.addEventListener("scroll", scrollHandler);

    return () => {
      window.removeEventListener("scroll", scrollHandler);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        navColour || expand
          ? "border-b border-white/10 bg-ink/75 shadow-2xl shadow-black/20 backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-3 text-white no-underline"
          onClick={() => updateExpanded(false)}
        >
          <Image src={logo} className="h-9 w-auto" alt={SITE_AUTHOR} priority />
        </Link>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.05] text-white md:hidden"
          aria-label={expand ? "Close navigation" : "Open navigation"}
          aria-expanded={expand}
          aria-controls="primary-navigation"
          onClick={() => updateExpanded((prev) => !prev)}
        >
          <span className="space-y-1.5">
            <span
              className={`block h-0.5 w-5 bg-white transition ${
                expand ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-white transition ${
                expand ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 bg-white transition ${
                expand ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </span>
        </button>

        {/* Backdrop (mobile only) */}
        <div
          aria-hidden="true"
          className={`fixed inset-0 top-[68px] -z-10 bg-ink/60 backdrop-blur-sm transition-opacity duration-300 md:hidden ${
            expand ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        />

        <div
          id="primary-navigation"
          className={`absolute inset-x-3 top-full mt-2 origin-top rounded-3xl border border-white/10 bg-ink/95 p-3 shadow-glow backdrop-blur-xl transition duration-300 md:static md:mt-0 md:block md:scale-100 md:rounded-none md:border-0 md:bg-transparent md:p-0 md:opacity-100 md:shadow-none ${
            expand
              ? "translate-y-0 scale-100 opacity-100"
              : "pointer-events-none -translate-y-2 scale-95 opacity-0 md:pointer-events-auto md:translate-y-0"
          }`}
        >
          <div className="flex flex-col gap-1.5 md:flex-row md:items-center md:gap-2">
            {NAV_ITEMS.map((item, index) => {
              const active =
                item.path === "/"
                  ? pathname === "/"
                  : pathname === item.path ||
                    pathname.startsWith(`${item.path}/`);
              const Icon = item.icon;

              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onClick={() => updateExpanded(false)}
                  aria-current={active ? "page" : undefined}
                  style={{ transitionDelay: expand ? `${index * 40}ms` : "0ms" }}
                  className={`inline-flex min-h-[48px] items-center gap-3 rounded-2xl px-4 py-2 text-base font-bold no-underline transition duration-300 md:min-h-0 md:rounded-full md:text-sm ${
                    expand ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
                  } md:translate-x-0 md:opacity-100 ${
                    active
                      ? "bg-mintGlass text-ink"
                      : "text-white/80 hover:bg-white/[0.07] hover:text-white"
                  }`}
                >
                  <Icon className="text-lg md:translate-y-px md:text-base" />
                  {item.label}
                </Link>
              );
            })}

            <a
              href={PORTFOLIO_REPO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-violetMist/40 bg-violetMist/15 px-4 py-2 text-sm font-bold text-white no-underline transition hover:bg-violetMist/25 md:mt-0 md:min-h-0 md:rounded-full"
              aria-label="Open Shiva Bhusal portfolio repository on GitHub"
            >
              <CgGitFork className="text-lg" />
              <AiFillStar className="text-lg" />
              <span className="md:hidden">Star on GitHub</span>
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default NavBar;

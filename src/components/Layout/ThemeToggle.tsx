"use client";

import { useSyncExternalStore } from "react";
import { BsMoonStarsFill, BsSunFill } from "react-icons/bs";

const THEME_EVENT = "theme-change";

function subscribe(callback: () => void) {
  window.addEventListener(THEME_EVENT, callback);
  return () => window.removeEventListener(THEME_EVENT, callback);
}

const isDark = () => document.documentElement.classList.contains("dark");

/** Sun/moon switch. The initial class is set by an inline script in <head> (no flash). */
export default function ThemeToggle({ className = "" }: { className?: string }) {
  const dark = useSyncExternalStore(subscribe, isDark, () => true);

  function toggle() {
    const next = !isDark();
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // storage unavailable: the choice just won't persist
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Light mode" : "Dark mode"}
      className={`grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.05] text-lg text-white transition hover:border-accent/50 hover:text-accent md:h-10 md:w-10 ${className}`}
    >
      {dark ? <BsSunFill /> : <BsMoonStarsFill />}
    </button>
  );
}

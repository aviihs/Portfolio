"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Site-wide GSAP layer, driven by data attributes so pages stay declarative:
 *  data-gsap="title"     headline wipe-in
 *  data-gsap="line-x|y"  a line that draws as it scrolls into view
 *  data-gsap="parallax"  gentle scroll parallax
 */
export default function GsapEffects() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-gsap="title"]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 38, opacity: 0, clipPath: "inset(0 0 100% 0)" },
          {
            y: 0,
            opacity: 1,
            clipPath: "inset(0 0 -20% 0)",
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
            clearProps: "clipPath",
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-gsap="line-x"]').forEach((el) => {
        gsap.fromTo(
          el,
          { scaleX: 0, transformOrigin: "left center" },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top 85%", end: "top 45%", scrub: 0.6 },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-gsap="line-y"]').forEach((el) => {
        const parent = (el.parentElement ?? el) as HTMLElement;
        gsap.fromTo(
          el,
          { scaleY: 0, transformOrigin: "center top" },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: parent, start: "top 75%", end: "bottom 65%", scrub: 0.6 },
          }
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-gsap="parallax"]').forEach((el) => {
        gsap.to(el, {
          y: -36,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    });

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => {
      window.clearTimeout(refresh);
      ctx.revert();
    };
  }, [pathname]);

  return null;
}

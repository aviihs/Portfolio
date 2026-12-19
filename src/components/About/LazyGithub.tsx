"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";

// The contribution calendar calls an external API and is heavy, so it only
// loads once the visitor scrolls near it.
const Github = dynamic(() => import("./Github"), {
  ssr: false,
  loading: () => <div className="mt-14 h-72 animate-pulse rounded-[1.35rem] bg-white/[0.04]" />,
});

export default function LazyGithub() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "300px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return <div ref={ref} className="min-h-72">{show && <Github />}</div>;
}

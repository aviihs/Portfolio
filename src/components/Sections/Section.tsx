import type { ReactNode } from "react";
import { Reveal } from "../Effects/Motion";

export const CARD =
  "rounded-2xl border border-white/10 bg-white/[0.055] shadow-xl shadow-black/10";

export default function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 px-4 py-12 text-white sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <p className="m-0 text-xs font-black uppercase tracking-[0.24em] text-accent">{eyebrow}</p>
        <h2 data-gsap="title" className="mt-3 max-w-3xl text-3xl font-black sm:text-4xl">{title}</h2>
        {intro && <p className="mt-4 max-w-2xl leading-7 text-white/60">{intro}</p>}
        <Reveal className="mt-10" delay={0.05}>{children}</Reveal>
      </div>
    </section>
  );
}

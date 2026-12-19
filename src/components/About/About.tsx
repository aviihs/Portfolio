"use client";

import { motion } from "framer-motion";
import { BsArrowUpRight, BsBoxes, BsDatabase, BsLightning, BsPalette } from "react-icons/bs";
import Particle from "../Particle";
import ProfilePhoto from "../Effects/ProfilePhoto";
import Aboutcard from "./AboutCard";
import Techstack from "./Techstack";
import Toolstack from "./Toolstack";
import LazyGithub from "./LazyGithub";
import { Reveal, Stagger, StaggerItem } from "../Effects/Motion";
import { ABOUT_COPY } from "../../constants/about";
import { fadeUp } from "../../constants/animations";

const FACTS = [
  ["Based in", "Kathmandu, Nepal"],
  ["Studying", "BSc. CSIT, Patan Multiple Campus"],
  ["Focus", "Full-stack & mobile products"],
  ["Works", "Remotely, with clients worldwide"],
];

const PRINCIPLES = [
  { icon: BsBoxes, title: "Architecture first", text: "How the pieces fit together, thought through before the first line of code." },
  { icon: BsPalette, title: "Experience matters", text: "Clear flows and interfaces that feel obvious to use on any screen." },
  { icon: BsDatabase, title: "Sensible data", text: "Database structures that stay simple as the product grows." },
  { icon: BsLightning, title: "Fast and maintainable", text: "Performance-minded builds that are still easy to change next year." },
];

const card = "rounded-2xl border border-white/10 bg-white/[0.055] shadow-xl shadow-black/10";

function About() {
  return (
    <>
      <Particle />
      <main className="min-h-screen overflow-hidden px-4 py-28 text-white sm:px-6 lg:px-8">
        <div className="pointer-events-none fixed inset-0 -z-10 page-bg" />
        <div className="mx-auto max-w-7xl">
          <section className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
            <motion.div {...fadeUp}>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-accent">
                {ABOUT_COPY.eyebrow}
              </span>
              <h1 data-gsap="title" className="mt-6 max-w-3xl text-4xl font-black leading-tight sm:text-6xl">
                {ABOUT_COPY.titleLead}{" "}
                <strong className="text-accent">{ABOUT_COPY.titleAccent}</strong>
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">{ABOUT_COPY.intro}</p>
              <p className="mt-4 max-w-2xl leading-8 text-white/65">{ABOUT_COPY.story}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="/project" className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-black text-ink no-underline transition hover:-translate-y-1">
                  {ABOUT_COPY.primaryCta} <BsArrowUpRight />
                </a>
                <a href="/contact" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-3 font-bold text-white no-underline transition hover:-translate-y-1 hover:border-accent/45 hover:text-accent">
                  Get in touch <BsArrowUpRight />
                </a>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="mx-auto w-full max-w-sm"
            >
              <ProfilePhoto />
            </motion.div>
          </section>

          <Stagger className="mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FACTS.map(([k, v]) => (
              <StaggerItem key={k} className={`${card} p-5`}>
                <p className="m-0 text-xs font-black uppercase tracking-[0.18em] text-white/45">{k}</p>
                <p className="m-0 mt-2 font-bold">{v}</p>
              </StaggerItem>
            ))}
          </Stagger>

          <section className="mt-24">
            <Reveal>
              <p className="m-0 text-xs font-black uppercase tracking-[0.24em] text-accent">How I think</p>
              <h2 data-gsap="title" className="mt-3 max-w-2xl text-3xl font-black sm:text-4xl">
                Products are more than code.
              </h2>
            </Reveal>
            <Stagger className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PRINCIPLES.map(({ icon: Icon, title, text }) => (
                <StaggerItem key={title} className={`${card} p-6 transition hover:-translate-y-1 hover:border-accent/40`}>
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-xl text-accent">
                    <Icon />
                  </span>
                  <h3 className="mt-4 text-lg font-black">{title}</h3>
                  <p className="mt-2 text-sm leading-7 text-white/60">{text}</p>
                </StaggerItem>
              ))}
            </Stagger>
          </section>

          <section className="mt-24 grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <Reveal>
              <p className="m-0 text-xs font-black uppercase tracking-[0.24em] text-accent">The person</p>
              <h2 data-gsap="title" className="mt-3 text-3xl font-black sm:text-4xl">
                A little more about me.
              </h2>
            </Reveal>
            <Reveal delay={0.05}>
              <Aboutcard />
            </Reveal>
          </section>

          <section className="mt-24">
            <Reveal>
              <p className="m-0 text-xs font-black uppercase tracking-[0.24em] text-accent">Toolbox</p>
              <h2 data-gsap="title" className="mt-3 text-3xl font-black sm:text-4xl">
                {ABOUT_COPY.skillTitleLead} {ABOUT_COPY.skillTitleAccent}
              </h2>
            </Reveal>
            <div className="mt-8">
              <Techstack />
            </div>
            <h3 className="mb-6 text-2xl font-black">
              {ABOUT_COPY.toolsTitleLead} {ABOUT_COPY.toolsTitleRest}
            </h3>
            <Toolstack />
          </section>

          <LazyGithub />
        </div>
      </main>
    </>
  );
}

export default About;

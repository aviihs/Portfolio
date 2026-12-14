"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import homeLogo from "../../Assets/home-main.svg";
import Particle from "../Particle";
import Home2 from "./Home2";
import { PartyPop } from "../Effects/PhotoFx";
import Type from "./Type";
import { fadeUp, scaleIn } from "../../constants/animations";
import { SITE_AUTHOR, RESUME_PDF_PATH } from "../../constants/site";
import { HERO } from "../../constants/home";

function Home() {
  return (
    <section className="overflow-hidden">
      <div
        className="relative min-h-screen px-4 pt-28 text-white sm:px-6 lg:px-8"
        id="home"
      >
        <div className="pointer-events-none fixed inset-0 -z-10 page-bg" />
        <Particle />
        <div className="mx-auto grid max-w-7xl items-center gap-12 py-16 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div {...fadeUp}>
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/10 px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-accent">
                <span className="h-2 w-2 rounded-full bg-accent" />
                {HERO.eyebrow}
              </div>

              <h1 data-gsap="title" className="mt-7 max-w-4xl text-5xl font-black leading-[1.05] tracking-tight sm:text-7xl">
                {HERO.headline}
              </h1>
              <p className="mt-3 text-2xl font-bold text-accent sm:text-3xl">{HERO.support}</p>

              <p className="mt-6 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
                {HERO.description}
              </p>

              <div className="mt-6 text-lg font-bold text-white/80 sm:text-xl">
                <Type />
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/project"
                  className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-base font-black text-ink no-underline transition hover:-translate-y-1"
                >
                  Explore my work <span className="ml-2">↗</span>
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/[0.06] px-6 py-3 text-base font-bold text-white no-underline transition hover:-translate-y-1 hover:border-accent/45 hover:text-accent"
                >
                  Let&apos;s talk
                </Link>
                <a
                  href={RESUME_PDF_PATH}
                  download
                  className="inline-flex items-center justify-center rounded-full px-4 py-3 text-base font-bold text-white/75 no-underline transition hover:text-accent"
                >
                  Download resume ↓
                </a>
              </div>

              <p className="mt-7 text-sm font-semibold text-white/45">
                {HERO.meta.join("  •  ")}
              </p>
          </motion.div>

          <motion.div {...scaleIn} className="group relative">
            <PartyPop />
            <div data-gsap="parallax">
            <div className="absolute inset-8 rounded-full bg-brand/20 blur-3xl" />
              <Image
                src={homeLogo}
                alt={`${SITE_AUTHOR} workspace illustration`}
                className="relative mx-auto max-h-[460px] w-full max-w-md transition duration-500 group-hover:scale-105 group-hover:-rotate-1"
                priority
              />
            </div>
          </motion.div>
        </div>
      </div>
      <Home2 />

    </section>
  );
}

export default Home;

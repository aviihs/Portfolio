"use client";

import { MORE_PRODUCTS } from "../../constants/home";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import ProjectCard from "./ProjectCards";
import Particle from "../Particle";
import ProjectLogo from "./ProjectLogo";
import { PartyPop, SHOT_IMAGE_CLASS, ShotOverlay } from "../Effects/PhotoFx";
import { FaGooglePlay, FaMusic } from "react-icons/fa";
import { BsArrowUpRight, BsStars } from "react-icons/bs";
import { fadeUp, viewportFadeUp } from "../../constants/animations";
import {
  FEATURED_PROJECT,
  MUSIC_PROJECT,
  PROJECT_COPY,
  PROJECT_ITEMS,
  PROJECT_STATS,
} from "../../constants/projects";

function Projects() {
  return (
    <main className="min-h-screen overflow-hidden px-4 py-28 text-white sm:px-6 lg:px-8">
      <div className="pointer-events-none fixed inset-0 -z-10 page-bg" />
      <Particle />
      <div className="mx-auto max-w-7xl">
        <motion.section
          {...fadeUp}
          className="mb-14 grid items-end gap-8 lg:grid-cols-[1.1fr_0.9fr]"
        >
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-warn backdrop-blur">
              <BsStars />
              {PROJECT_COPY.eyebrow}
            </span>
            <h1 data-gsap="title" className="mt-6 max-w-4xl text-5xl font-black leading-tight sm:text-7xl">
              {PROJECT_COPY.titleLead}{" "}
              <strong className="text-accent">
                {PROJECT_COPY.titleAccent}
              </strong>
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">
              {PROJECT_COPY.description}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {PROJECT_STATS.map(([value, label]) => (
              <motion.div
                key={label}
                whileHover={{ x: 6 }}
                className="rounded-[1.1rem] border border-white/10 bg-white/[0.055] p-4 backdrop-blur-xl"
              >
                <div className="text-2xl font-black text-accent">
                  {value}
                </div>
                <div className="mt-1 text-sm text-white/55">{label}</div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          {...viewportFadeUp}
          className="mb-6 rounded-[1.6rem] border border-white/10 bg-white/[0.055] p-5 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-6"
        >
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <a
              href={FEATURED_PROJECT.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${FEATURED_PROJECT.title}`}
              className="group relative block self-center no-underline"
            >
              <PartyPop />
              <div className="overflow-hidden rounded-[1.2rem] border border-white/10 bg-ink shadow-2xl shadow-black/40 transition duration-500 group-hover:-translate-y-1 group-hover:border-accent/40 group-hover:shadow-glow">
                <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.06] px-4 py-2.5">
                  <span className="flex gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-danger" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#C0952F]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-success" />
                  </span>
                  <span className="ml-2 min-w-0 flex-1 truncate rounded-md bg-white/[0.08] px-3 py-1 text-center text-xs text-white/50">
                    {FEATURED_PROJECT.urlLabel}
                  </span>
                </div>
                <div className="relative aspect-[8/5] overflow-hidden">
                  <Image
                    src={FEATURED_PROJECT.image}
                    alt={FEATURED_PROJECT.imageAlt}
                    fill
                    priority
                    className={SHOT_IMAGE_CLASS}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                  />
                  <ShotOverlay />
                </div>
              </div>
            </a>
            <div className="flex flex-col justify-center">
              <span className="mb-4 w-fit rounded-full bg-accent px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-ink">
                {PROJECT_COPY.featuredLabel}
              </span>
              <span className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-white/45">
                {FEATURED_PROJECT.eyebrow}
              </span>
              <div className="flex items-center gap-4">
                <ProjectLogo logo={FEATURED_PROJECT.logo} name={FEATURED_PROJECT.title} size="lg" />
                <h2 className="text-3xl font-black sm:text-5xl">
                  {FEATURED_PROJECT.title}
                </h2>
              </div>
              <p className="mt-4 text-sm leading-7 text-white/65 sm:text-base">
                {FEATURED_PROJECT.description}
              </p>
              <ul className="m-0 mt-5 list-none space-y-2 p-0">
                {FEATURED_PROJECT.highlights.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-white/75">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                {FEATURED_PROJECT.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1.5 text-xs font-bold text-white/70"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={FEATURED_PROJECT.demoLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-3 font-black text-ink no-underline transition hover:-translate-y-1 hover:bg-white"
                >
                  {PROJECT_COPY.viewLive} <BsArrowUpRight />
                </a>
                <a
                  href={FEATURED_PROJECT.playLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-5 py-3 font-bold text-white no-underline transition hover:border-accent/45 hover:text-accent"
                >
                  <FaGooglePlay /> Google Play
                </a>
                {FEATURED_PROJECT.designLink && FEATURED_PROJECT.designLink !== "#" && (
                  <a
                    href={FEATURED_PROJECT.designLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-brand/30 bg-brand/10 px-5 py-3 font-bold text-accent no-underline transition hover:border-brand/60 hover:bg-brand/20"
                  >
                    {PROJECT_COPY.designFile} <BsArrowUpRight />
                  </a>
                )}
              </div>
            </div>
          </div>
        </motion.section>

        <div className="grid gap-5 md:grid-cols-2">
          {PROJECT_ITEMS.map((project) => (
            <ProjectCard
              key={project.title}
              isBlog={false}
              {...project}
            />
          ))}
        </div>

      <section className="pt-16">
        <div className="rounded-2xl border border-white/10 bg-white/[0.055] p-6">
          <p className="m-0 text-xs font-black uppercase tracking-[0.2em] text-accent">Also building</p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {MORE_PRODUCTS.map((m) => (
              <div key={m.title}>
                <h3 className="m-0 text-lg font-black">{m.title}</h3>
                <p className="m-0 text-sm text-white/60">{m.category}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="pt-24">
          <motion.div
            {...viewportFadeUp}
            className="text-center"
          >
            <h2 className="text-4xl font-black sm:text-6xl">
              {PROJECT_COPY.musicTitleLead}{" "}
              <strong className="inline-flex items-center gap-3 text-warn">
                {PROJECT_COPY.musicTitleAccent} <FaMusic className="text-3xl" />
              </strong>
            </h2>

            <p className="mx-auto mt-4 max-w-3xl text-white/65">
              {PROJECT_COPY.musicDescription}
            </p>
          </motion.div>

          <div className="mx-auto mt-10 max-w-lg">
            <ProjectCard isBlog={false} {...MUSIC_PROJECT} />
          </div>
      </section>
      </div>
    </main>
  );
}

export default Projects;

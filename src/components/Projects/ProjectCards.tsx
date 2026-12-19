import type { ReactNode } from "react";
import Image, { type StaticImageData } from "next/image";
import { motion } from "framer-motion";
import { CgWebsite } from "react-icons/cg";
import { BsArrowUpRight, BsGithub } from "react-icons/bs";
import { FaApple, FaGooglePlay } from "react-icons/fa";
import ProjectLogo, { type ProjectLogoData } from "./ProjectLogo";
import { PartyPop, SHOT_IMAGE_CLASS, ShotOverlay } from "../Effects/PhotoFx";
import {
  PROJECT_CARD_ACCENT_STYLES,
  PROJECT_CARD_COPY,
} from "../../constants/project-card";

type ProjectCardProps = {
  accent?: "accent" | "brand" | "warn";
  /** Screenshot of a website/app: shown inside a browser frame. */
  browser?: boolean;
  demoLink?: string;
  description: ReactNode;
  designLink?: string;
  ghLink?: string;
  highlights?: string[];
  imgPath?: StaticImageData | { src: string } | string;
  isBlog?: boolean;
  logo?: ProjectLogoData;
  playLink?: string;
  appStoreLink?: string;
  status?: string;
  tags?: string[];
  title: string;
  /** Primary link: makes the whole card clickable. */
  url?: string;
  urlLabel?: string;
  videoLink?: string;
};

const pill =
  "relative z-10 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold no-underline transition";

function ProjectCards({
  accent = "accent",
  browser = false,
  demoLink,
  description,
  designLink,
  ghLink,
  highlights,
  imgPath,
  isBlog,
  logo,
  playLink,
  appStoreLink,
  status,
  tags,
  title,
  url,
  urlLabel,
  videoLink,
}: ProjectCardProps) {
  const isStatic = typeof imgPath === "object" && imgPath !== null && "width" in imgPath;
  const imageSrc = typeof imgPath === "string" ? imgPath : imgPath?.src;
  const liveLink = url ?? demoLink;
  const hasLive = !!liveLink && liveLink !== "#";
  // Status colours from the shared palette: live = success, client work = info.
  const tone = status?.startsWith("Client")
    ? { chip: "border-info/50 text-info-fg", dot: "bg-info-fg" }
    : status?.startsWith("Preview")
    ? { chip: "border-warn/50 text-warn", dot: "bg-warn" }
    : { chip: "border-success/50 text-success-fg", dot: "bg-success-fg" };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      whileHover={{ y: -10 }}
      className="group relative flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-white/10 bg-white/[0.055] text-white shadow-2xl shadow-black/20 backdrop-blur-xl transition-colors duration-300 hover:border-accent/40 hover:shadow-glow"
    >
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b ${PROJECT_CARD_ACCENT_STYLES[accent]} opacity-80`}
      />

      {videoLink ? (
        <div className="relative aspect-video bg-black">
          <iframe
            src={videoLink}
            title={title}
            frameBorder="0"
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="h-full w-full"
          />
        </div>
      ) : browser && isStatic ? (
        <div className="relative px-4 pt-4">
          <PartyPop />
          <div className="overflow-hidden rounded-xl border border-white/10 bg-ink shadow-xl shadow-black/40">
            <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.06] px-3 py-2">
              <span className="flex gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-danger" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#C0952F]" />
                <span className="h-2.5 w-2.5 rounded-full bg-success" />
              </span>
              <span className="ml-2 min-w-0 flex-1 truncate rounded-md bg-white/[0.08] px-3 py-1 text-center text-[0.68rem] text-white/50">
                {urlLabel ?? title}
              </span>
            </div>
            <div className="relative aspect-[8/5] overflow-hidden">
              <Image
                src={imgPath as StaticImageData}
                alt={`${title} website preview`}
                fill
                sizes="(min-width: 1280px) 400px, (min-width: 768px) 45vw, 90vw"
                className={SHOT_IMAGE_CLASS}
              />
              <ShotOverlay />
              {status && (
                <span className={`absolute bottom-3 left-3 z-10 inline-flex items-center gap-2 rounded-full border bg-ink/85 px-3 py-1 text-[0.68rem] font-black uppercase tracking-wider backdrop-blur ${tone.chip}`}>
                  <span className="relative flex h-2 w-2">
                    <span className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-60 ${tone.dot}`} />
                    <span className={`relative inline-flex h-2 w-2 rounded-full ${tone.dot}`} />
                  </span>
                  {status}
                </span>
              )}
            </div>
          </div>
        </div>
      ) : (
        <div className="relative h-56 overflow-hidden">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageSrc}
            alt={`${title} preview`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
        </div>
      )}

      <div className="relative flex flex-1 flex-col p-5">
        <div className="mb-4 flex items-center gap-3">
          {logo && <ProjectLogo logo={logo} name={title} />}
          <h3 className="min-w-0 text-xl font-black leading-snug">
            {hasLive ? (
              <a
                href={liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-white no-underline after:absolute after:inset-0 after:z-0 after:content-[''] hover:text-accent"
              >
                {title}
                <BsArrowUpRight className="text-base opacity-60 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
              </a>
            ) : (
              title
            )}
          </h3>
        </div>

        {tags && tags.length > 0 && (
          <div className="mb-4 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[0.68rem] font-bold uppercase tracking-wide text-white/55"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="text-sm leading-7 text-white/65">{description}</div>

        {highlights && highlights.length > 0 && (
          <ul className="m-0 mt-4 list-none space-y-2 p-0">
            {highlights.map((item) => (
              <li key={item} className="flex gap-2.5 text-[0.82rem] leading-6 text-white/70">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          {!isBlog && hasLive && (
            <a
              href={liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`${pill} bg-accent font-black text-ink hover:bg-white`}
            >
              <CgWebsite /> {urlLabel ? "Visit site" : PROJECT_CARD_COPY.demo}
            </a>
          )}
          {playLink && (
            <a
              href={playLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`${pill} border border-white/10 bg-white/[0.06] text-white hover:border-accent/45 hover:text-accent`}
            >
              <FaGooglePlay /> Google Play
            </a>
          )}
          {appStoreLink && (
            <a
              href={appStoreLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`${pill} border border-white/10 bg-white/[0.06] text-white hover:border-accent/45 hover:text-accent`}
            >
              <FaApple /> App Store
            </a>
          )}
          {ghLink && ghLink !== "#" && (
            <a
              href={ghLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`${pill} border border-white/10 bg-white/[0.06] text-white hover:border-accent/45 hover:text-accent`}
            >
              <BsGithub />
              {isBlog ? PROJECT_CARD_COPY.blog : PROJECT_CARD_COPY.github}
            </a>
          )}
          {!isBlog && designLink && designLink !== "#" && (
            <a
              href={designLink}
              target="_blank"
              rel="noopener noreferrer"
              className={`${pill} border border-brand/30 bg-brand/10 text-accent hover:border-brand/60 hover:bg-brand/20`}
            >
              Figma ↗
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default ProjectCards;

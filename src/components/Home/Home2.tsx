import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import myImg from "../../Assets/shiva.avif";
import Tilt from "react-parallax-tilt";
import { ABOUT_HOME } from "../../constants/home";
import { PartyPop, ShotOverlay } from "../Effects/PhotoFx";

function Home2() {
  return (
    <section className="px-4 py-20 text-white sm:px-6 lg:px-8" id="about">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="rounded-[1.5rem] border border-white/10 bg-white/[0.055] p-6 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-8"
          >
            <span className="text-xs font-black uppercase tracking-[0.24em] text-accent">
              {ABOUT_HOME.eyebrow}
            </span>
            <h2 className="mt-4 text-3xl font-black sm:text-4xl">{ABOUT_HOME.title}</h2>
            {ABOUT_HOME.paragraphs.map((t) => (
              <p key={t} className="mt-5 text-base leading-8 text-white/70">{t}</p>
            ))}
            <p className="mt-5 text-base leading-8 text-white/70">
              {ABOUT_HOME.note}{" "}
              <a
                href="https://www.youtube.com/watch?v=KwApRqUZDGc"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-accent no-underline hover:underline"
              >
                Hear Nyano Jhari
              </a>.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto w-full max-w-sm"
          >
            <Tilt
              className="group"
              tiltMaxAngleX={7}
              tiltMaxAngleY={7}
              perspective={1100}
              scale={1.02}
              glareEnable
              glareMaxOpacity={0.18}
              glareColor="#ffffff"
              glarePosition="all"
              glareBorderRadius="1.75rem"
              transitionSpeed={900}
            >
              <figure className="relative m-0">
                <PartyPop />
                {/* Glow that intensifies on hover */}
                <div
                  aria-hidden
                  className="absolute -inset-3 rounded-[2rem] bg-accent/30 opacity-50 blur-2xl transition duration-500 group-hover:opacity-90 group-hover:blur-3xl"
                />

                {/* Gradient frame */}
                <div className="relative rounded-[1.75rem] bg-accent/60 p-[2px] shadow-2xl shadow-black/40 transition duration-500 group-hover:from-accent group-hover:to-brand">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[1.65rem] bg-ink">
                    <Image
                      src={myImg}
                      alt="Shiva Bhusal"
                      fill
                      sizes="(min-width: 1024px) 384px, 90vw"
                      className="object-cover object-top transition duration-700 ease-out group-hover:scale-110 group-hover:saturate-[1.08]"
                    />

                    {/* Colour wash on hover + shine, then bottom fade */}
                    <ShotOverlay />
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/85 to-transparent" />

                    {/* Caption slides up on hover */}
                    <figcaption className="absolute inset-x-4 bottom-4 flex translate-y-2 items-center justify-between gap-3 rounded-2xl border border-white/15 bg-ink/60 px-4 py-3 backdrop-blur-md transition duration-500 group-hover:translate-y-0">
                      <span>
                        <span className="block text-sm font-black text-white">Shiva Bhusal</span>
                        <span className="block text-xs text-white/60">Full-stack developer · Nepal</span>
                      </span>
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent" />
                      </span>
                    </figcaption>
                  </div>
                </div>
              </figure>
            </Tilt>
          </motion.div>
      </div>
    </section>
  );
}
export default Home2;

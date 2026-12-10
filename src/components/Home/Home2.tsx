import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import myImg from "../../Assets/shiva.avif";
import Tilt from "react-parallax-tilt";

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
            <span className="text-xs font-black uppercase tracking-[0.24em] text-mintGlass">
              A little about my approach
            </span>
            <h2 className="mt-4 text-3xl font-black sm:text-5xl">
              Thoughtful products, built from the <span className="text-mintGlass">inside out.</span>
            </h2>
            <p className="mt-6 text-base leading-8 text-white/70">
              I enjoy taking a product from its first rough idea to a reliable thing people can use.
              That means shaping the interface, designing the data flow, building the API, and
              refining the details that make software feel effortless.
            </p>
            <p className="mt-5 text-base leading-8 text-white/70">
              My day-to-day toolkit includes <strong className="text-mintGlass">React, Next.js,
              Node.js, WordPress, React Native, and Figma</strong>. I care about performance,
              maintainability, and clean experiences that work just as well on a phone as they do
              on a large screen.
            </p>
            <p className="mt-5 text-base leading-8 text-white/70">
              Outside software, music keeps me curious. I play guitar, experiment with production,
              and share original work such as{" "}
              <a
                href="https://www.youtube.com/@avihs010"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-mintGlass no-underline hover:text-white"
              >
                Nyano Jhari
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
              <figure className="group relative m-0">
                {/* Glow that intensifies on hover */}
                <div
                  aria-hidden
                  className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-mintGlass/40 via-violetMist/30 to-amberSoft/30 opacity-50 blur-2xl transition duration-500 group-hover:opacity-90 group-hover:blur-3xl"
                />

                {/* Gradient frame */}
                <div className="relative rounded-[1.75rem] bg-gradient-to-br from-mintGlass/70 via-white/10 to-violetMist/70 p-[2px] shadow-2xl shadow-black/40 transition duration-500 group-hover:from-mintGlass group-hover:to-violetMist">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[1.65rem] bg-ink">
                    <Image
                      src={myImg}
                      alt="Shiva Bhusal"
                      fill
                      sizes="(min-width: 1024px) 384px, 90vw"
                      className="object-cover object-top grayscale-[25%] transition duration-700 ease-out group-hover:scale-110 group-hover:grayscale-0"
                    />

                    {/* Colour wash + bottom fade */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-violetMist/25 via-transparent to-mintGlass/20 mix-blend-soft-light transition-opacity duration-500 group-hover:opacity-0" />
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/85 to-transparent" />

                    {/* Caption slides up on hover */}
                    <figcaption className="absolute inset-x-4 bottom-4 flex translate-y-2 items-center justify-between gap-3 rounded-2xl border border-white/15 bg-ink/60 px-4 py-3 backdrop-blur-md transition duration-500 group-hover:translate-y-0">
                      <span>
                        <span className="block text-sm font-black text-white">Shiva Bhusal</span>
                        <span className="block text-xs text-white/60">Full-stack developer · Nepal</span>
                      </span>
                      <span className="relative flex h-2.5 w-2.5">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-mintGlass opacity-60" />
                        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-mintGlass" />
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

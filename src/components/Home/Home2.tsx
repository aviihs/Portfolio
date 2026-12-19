import React from "react";
import { motion } from "framer-motion";
import { ABOUT_HOME } from "../../constants/home";
import ProfilePhoto from "../Effects/ProfilePhoto";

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
            <ProfilePhoto />
          </motion.div>
      </div>
    </section>
  );
}
export default Home2;

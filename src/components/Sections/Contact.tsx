"use client";

import { useEffect, useState } from "react";
import { AiOutlineMail } from "react-icons/ai";
import { BsArrowUpRight, BsCheck2, BsClock, BsClipboard, BsGeoAlt } from "react-icons/bs";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { SiUpwork } from "react-icons/si";
import { Reveal, Stagger, StaggerItem } from "../Effects/Motion";
import { CONTACT_EMAIL, CONTACT_LINKS } from "../../constants/home";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Email: AiOutlineMail,
  GitHub: FaGithub,
  LinkedIn: FaLinkedinIn,
  Upwork: SiUpwork,
};

const TOPICS = ["New project", "Freelance work", "Collaboration", "Just saying hi"];

const field =
  "peer w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 pb-2.5 pt-6 text-white placeholder-transparent transition focus:border-accent focus:bg-white/[0.07] focus:outline-none";
const label =
  "pointer-events-none absolute left-4 top-2 text-xs font-semibold text-white/50 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-accent";

// Keyless Google Maps embed (works without WebGL or an API key).
const MAP_SRC = "https://maps.google.com/maps?q=Kathmandu%2C%20Nepal&z=12&output=embed";
const MAP_LINK = "https://www.google.com/maps/place/Kathmandu,+Nepal";

function KathmanduTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kathmandu",
      hour: "2-digit",
      minute: "2-digit",
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 20000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm font-semibold text-white/75">
      <BsClock className="text-accent" />
      <span className="tabular-nums">{time || "--:--"}</span> in Kathmandu (NPT)
    </span>
  );
}

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [copied, setCopied] = useState(false);
  const [subject, setSubject] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const d = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(d),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      form.reset();
      setSubject("");
    } catch {
      setStatus("error");
    }
  }

  const mailtoFallback = `mailto:${CONTACT_EMAIL}`;

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked: the mailto link still works */
    }
  }

  return (
    <section id="contact" className="px-4 pb-20 pt-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="m-0 text-xs font-black uppercase tracking-[0.24em] text-accent">Contact</p>
          <h1 data-gsap="title" className="mt-3 max-w-3xl text-4xl font-black leading-tight sm:text-6xl">
            Have an idea? Let&apos;s build it.
          </h1>
          <p className="mt-5 max-w-2xl leading-8 text-white/65 sm:text-lg">
            Whether you&apos;re planning a new product, need a developer for your next project, or simply
            want to discuss technology, I&apos;d love to hear from you.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <KathmanduTime />
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-4 py-2 text-sm font-semibold text-white/75">
              <BsGeoAlt className="text-accent" /> Freelance / remote collaboration
            </span>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_1.1fr]">
          <div className="grid content-start gap-6">
            <Stagger className="grid gap-4 sm:grid-cols-2">
              {CONTACT_LINKS.map((l) => {
                const Icon = ICONS[l.label] ?? AiOutlineMail;
                const external = l.href.startsWith("http");
                return (
                  <StaggerItem key={l.label} className={l.label === "Email" ? "sm:col-span-2" : ""}>
                    <a
                      href={l.href}
                      target={external ? "_blank" : undefined}
                      rel="noopener noreferrer"
                      className="group flex h-full items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.055] p-4 text-white no-underline transition hover:-translate-y-1 hover:border-accent/50"
                    >
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/15 text-lg text-accent transition group-hover:bg-accent group-hover:text-ink">
                        <Icon />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs font-bold uppercase tracking-wider text-white/45">{l.label}</span>
                        <span className="block break-all text-sm font-semibold">{l.value}</span>
                      </span>
                      <BsArrowUpRight className="shrink-0 text-white/30 transition group-hover:text-accent" />
                    </a>
                  </StaggerItem>
                );
              })}
            </Stagger>

            <Reveal delay={0.1} className="overflow-hidden rounded-2xl border border-white/10 bg-white/[0.055]">
              <div className="relative">
                <iframe
                  title="Map showing Kathmandu, Nepal"
                  src={MAP_SRC}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block h-72 w-full border-0 grayscale-[0.3] dark:[filter:invert(0.92)_hue-rotate(180deg)_contrast(0.9)_grayscale(0.3)]"
                />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-ink/30 to-transparent" />
              </div>
              <div className="flex items-center justify-between gap-4 p-4">
                <div>
                  <p className="m-0 flex items-center gap-2 font-black"><BsGeoAlt className="text-accent" /> Kathmandu, Nepal</p>
                  <p className="m-0 mt-0.5 text-sm text-white/55">Working with clients worldwide, remotely.</p>
                </div>
                <a href={MAP_LINK} target="_blank" rel="noopener noreferrer" className="shrink-0 text-sm font-bold text-accent no-underline hover:underline">
                  Open map ↗
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.05}>
            <form onSubmit={onSubmit} className="grid gap-4 rounded-2xl border border-white/10 bg-white/[0.055] p-6 sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h2 className="m-0 text-2xl font-black">Send a message</h2>
                  <p className="m-0 mt-1 text-sm text-white/55">Tell me a little about what you have in mind.</p>
                </div>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 px-3 py-2 text-xs font-bold text-white/75 transition hover:border-accent/50 hover:text-accent"
                >
                  {copied ? <BsCheck2 /> : <BsClipboard />} {copied ? "Copied" : "Copy email"}
                </button>
              </div>

              <div className="flex flex-wrap gap-2" role="group" aria-label="Topic">
                {TOPICS.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setSubject(t)}
                    aria-pressed={subject === t}
                    className={`rounded-full border px-3 py-1.5 text-xs font-bold transition ${
                      subject === t
                        ? "border-accent bg-accent text-ink"
                        : "border-white/15 text-white/65 hover:border-accent/50 hover:text-accent"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="relative">
                  <input id="c-name" className={field} name="name" placeholder="Name" required autoComplete="name" />
                  <label htmlFor="c-name" className={label}>Name</label>
                </div>
                <div className="relative">
                  <input id="c-email" className={field} name="email" type="email" placeholder="Email" required autoComplete="email" />
                  <label htmlFor="c-email" className={label}>Email</label>
                </div>
              </div>
              <div className="relative">
                <input
                  id="c-subject"
                  className={field}
                  name="subject"
                  placeholder="Subject"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
                <label htmlFor="c-subject" className={label}>Subject</label>
              </div>
              <div className="relative">
                <textarea id="c-msg" className={`${field} resize-y`} name="message" rows={6} placeholder="Message" required />
                <label htmlFor="c-msg" className={label}>Tell me about your project</label>
              </div>

              {/* honeypot: hidden from people, bots fill it */}
              <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="absolute -left-[9999px] h-0 w-0 opacity-0" />

              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 font-black text-ink transition hover:-translate-y-0.5 disabled:opacity-60"
              >
                {status === "sending" ? "Sending…" : <>Send message <BsArrowUpRight /></>}
              </button>
              <p className={`m-0 text-sm ${status === "error" ? "text-danger-fg" : status === "sent" ? "text-success-fg" : "text-white/45"}`} role="status">
                {status === "sent" && "Thanks! Your message is on its way. I'll reply by email."}
                {status === "error" && (
                  <>Couldn&apos;t send it just now. Please email me directly at <a className="underline" href={mailtoFallback}>{CONTACT_EMAIL}</a>.</>
                )}
                {(status === "idle" || status === "sending") && "Your message goes straight to my inbox."}
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { CONTACT_EMAIL, CONTACT_LINKS } from "../../constants/home";

const field =
  "w-full rounded-xl border border-white/15 bg-white/[0.05] px-4 py-3 text-white placeholder:text-white/40 focus:border-accent focus:outline-none";

export default function Contact() {
  const [sent, setSent] = useState(false);

  // No form backend exists, so the form opens the visitor's mail app, pre-filled.
  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const body = `${d.get("message")}\n\n— ${d.get("name")} (${d.get("email")})`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      String(d.get("subject") || "Hello from your portfolio")
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <section id="contact" className="scroll-mt-24 px-4 py-12 text-white sm:px-6 sm:py-20 lg:px-8">
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
        <div>
          <p className="m-0 text-xs font-black uppercase tracking-[0.24em] text-accent">Contact</p>
          <h2 className="mt-3 text-3xl font-black sm:text-5xl">Have an idea? Let&apos;s build it.</h2>
          <p className="mt-4 max-w-lg leading-7 text-white/65">
            Whether you&apos;re planning a new product, need a developer for your next project, or simply
            want to discuss technology, I&apos;d love to hear from you.
          </p>
          <ul className="m-0 mt-8 grid list-none gap-3 p-0">
            {CONTACT_LINKS.map((l) => (
              <li key={l.label} className="flex gap-4 text-sm">
                <span className="w-20 font-bold text-white/50">{l.label}</span>
                <a href={l.href} target={l.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer" className="font-semibold text-white no-underline hover:text-accent">{l.value}</a>
              </li>
            ))}
            <li className="flex gap-4 text-sm"><span className="w-20 font-bold text-white/50">Location</span><span>Kathmandu, Nepal</span></li>
          </ul>
        </div>
        <form onSubmit={onSubmit} className="grid gap-4 rounded-2xl border border-white/10 bg-white/[0.055] p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <input className={field} name="name" placeholder="Name" aria-label="Name" required />
            <input className={field} name="email" type="email" placeholder="Email" aria-label="Email" required />
          </div>
          <input className={field} name="subject" placeholder="Subject" aria-label="Subject" required />
          <textarea className={field} name="message" rows={5} placeholder="Tell me about your project" aria-label="Message" required />
          <button type="submit" className="rounded-full bg-accent px-6 py-3 font-black text-ink transition hover:-translate-y-0.5">
            Send message
          </button>
          {sent && <p className="m-0 text-sm text-white/60" role="status">Your email app should open with the message ready to send.</p>}
        </form>
      </div>
    </section>
  );
}

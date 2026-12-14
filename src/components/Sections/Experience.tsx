import Section, { CARD } from "./Section";
import { EXPERIENCE, EXPERIENCE_FOCUS } from "../../constants/home";

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Professional journey.">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <ol className="m-0 list-none border-l border-white/15 p-0">
          {EXPERIENCE.map((e) => (
            <li key={e.role} className="relative pb-8 pl-7 last:pb-0">
              <span className="absolute -left-[5px] top-2 h-2.5 w-2.5 rounded-full bg-accent" />
              <p className="m-0 text-xs font-black uppercase tracking-[0.18em] text-accent">{e.period}</p>
              <h3 className="mt-1 text-xl font-black">{e.role}</h3>
              <p className="m-0 text-sm font-semibold text-white/50">{e.org}</p>
              <p className="mt-2 max-w-xl text-sm leading-7 text-white/65">{e.text}</p>
            </li>
          ))}
        </ol>
        <div className={`${CARD} h-fit p-6`}>
          <h3 className="m-0 text-lg font-black">What this work involves</h3>
          <ul className="m-0 mt-4 grid list-none gap-2 p-0 text-sm text-white/70">
            {EXPERIENCE_FOCUS.map((f) => (
              <li key={f} className="flex gap-2"><span className="text-accent">✓</span>{f}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

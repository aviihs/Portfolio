import Section, { CARD } from "./Section";
import { PROCESS, SERVICES } from "../../constants/home";

export function Services() {
  return (
    <Section id="services" eyebrow="Services" title="What I can build for you.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s) => (
          <div key={s.title} className={`${CARD} p-6 transition hover:border-accent/40`}>
            <h3 className="m-0 text-lg font-black">{s.title}</h3>
            <p className="mt-3 text-sm leading-7 text-white/60">{s.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Process() {
  return (
    <Section id="process" eyebrow="Approach" title="How I bring ideas to life.">
      <ol className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {PROCESS.map((p) => (
          <li key={p.n} className={`${CARD} p-6`}>
            <span className="text-3xl font-black text-accent">{p.n}</span>
            <h3 className="mt-3 text-lg font-black">{p.title}</h3>
            <p className="mt-2 text-sm leading-7 text-white/60">{p.text}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

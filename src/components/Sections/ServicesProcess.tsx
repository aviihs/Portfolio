import { BsCodeSlash, BsPencilSquare, BsRocketTakeoff, BsSearch } from "react-icons/bs";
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

const PROCESS_ICONS = [BsSearch, BsPencilSquare, BsCodeSlash, BsRocketTakeoff];

export function Process() {
  return (
    <Section id="process" eyebrow="Approach" title="How I bring ideas to life.">
      <ol className="relative m-0 grid list-none gap-10 p-0 lg:grid-cols-4 lg:gap-6">
        {/* connecting line: vertical on mobile, horizontal on desktop */}
        <span
          aria-hidden
          className="absolute bottom-6 left-6 top-6 w-px bg-white/15 lg:bottom-auto lg:left-6 lg:right-6 lg:top-6 lg:h-px lg:w-auto"
        />
        {PROCESS.map((p, i) => {
          const Icon = PROCESS_ICONS[i];
          return (
            <li key={p.n} className="group relative flex gap-5 lg:block">
              <div className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border border-accent/40 bg-ink text-xl text-accent transition group-hover:bg-accent group-hover:text-ink">
                <Icon />
              </div>
              <div className="lg:mt-6">
                <span className="text-xs font-black tracking-[0.2em] text-accent">STEP {p.n}</span>
                <h3 className="mt-1 text-xl font-black">{p.title}</h3>
                <p className="mt-2 max-w-xs text-sm leading-7 text-white/60">{p.text}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

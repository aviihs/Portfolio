import { Stagger, StaggerItem } from "../Effects/Motion";
import Section, { CARD } from "./Section";
import { EXPERTISE } from "../../constants/home";

export default function Expertise() {
  return (
    <Section
      id="expertise"
      eyebrow="Expertise"
      title="The stack I build with."
      intro="Highlighted tools are my day-to-day stack; the lighter ones are supporting skills."
    >
      <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {EXPERTISE.map((g) => (
          <StaggerItem key={g.title} className={`${CARD} p-6 transition hover:-translate-y-1 hover:border-accent/40`}>
            <h3 className="m-0 text-lg font-black">{g.title}</h3>
            <ul className="m-0 mt-4 flex list-none flex-wrap gap-2 p-0">
              {g.primary.map((t) => (
                <li key={t} className="rounded-full bg-accent px-3 py-1 text-sm font-bold text-ink">{t}</li>
              ))}
              {g.support.map((t) => (
                <li key={t} className="rounded-full border border-white/10 px-3 py-1 text-sm text-white/65">{t}</li>
              ))}
            </ul>
          </StaggerItem>
        ))}
      </Stagger>
    </Section>
  );
}

import Section from "./Section";

export default function Beyond() {
  return (
    <Section id="beyond" eyebrow="Beyond software" title="Beyond the screen.">
      <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-4 leading-8 text-white/70">
          <p className="m-0">Software is a big part of my life, but creativity doesn&apos;t stop at code.</p>
          <p className="m-0">
            I enjoy playing guitar, exploring music production and experimenting with original musical
            ideas. Music gives me a different way to think, create and express myself.
          </p>
          <a
            href="https://www.youtube.com/watch?v=KwApRqUZDGc"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex font-bold text-accent no-underline hover:underline"
          >
            Listen to Nyano Jhari ↗
          </a>
        </div>
        <div aria-hidden className="flex h-32 items-end justify-center gap-1.5 rounded-2xl border border-white/10 bg-white/[0.04] p-6">
          {[40, 70, 50, 90, 60, 100, 45, 80, 55, 70, 35].map((h, i) => (
            <span key={i} className="w-2 rounded-full bg-accent/70" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
    </Section>
  );
}

import type { ReactNode } from "react";

export default function IndexHeader({
  eyebrow,
  title,
  accent,
  description,
}: {
  eyebrow: string;
  title: ReactNode;
  accent?: ReactNode;
  description?: ReactNode;
}) {
  return (
    <>
      <span className="inline-flex items-center rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-mintGlass shadow-glow backdrop-blur">
        {eyebrow}
      </span>
      <h1 className="mt-6 text-4xl font-black leading-tight text-white sm:text-6xl lg:text-7xl">
        {title}{" "}
        {accent && (
          <span className="bg-gradient-to-r from-mintGlass via-white to-violetMist bg-clip-text text-transparent">
            {accent}
          </span>
        )}
      </h1>
      {description && (
        <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/65 sm:text-lg">{description}</p>
      )}
    </>
  );
}

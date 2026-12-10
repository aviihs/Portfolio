import Image, { type StaticImageData } from "next/image";
import type { IconType } from "react-icons";

export type ProjectLogoData =
  | { kind: "image"; src: StaticImageData; padded?: boolean }
  | { kind: "icon"; icon: IconType; from: string; to: string }
  | { kind: "text"; text: string; from: string; to: string };

const sizes = {
  md: { box: "h-12 w-12 rounded-[14px]", icon: "text-xl", text: "text-xl", px: 48 },
  lg: { box: "h-16 w-16 rounded-[18px]", icon: "text-3xl", text: "text-3xl", px: 64 },
};

/** App-icon style tile, so logos from different brands read as one set. */
export default function ProjectLogo({
  logo,
  name,
  size = "md",
}: {
  logo: ProjectLogoData;
  name: string;
  size?: keyof typeof sizes;
}) {
  const s = sizes[size];
  const base = `relative grid shrink-0 place-items-center overflow-hidden ring-1 ring-white/25 shadow-lg shadow-black/30 transition duration-500 group-hover:scale-105 group-hover:-rotate-3 ${s.box}`;

  if (logo.kind === "image") {
    return (
      <span className={`${base} ${logo.padded ? "bg-[#ffffff] p-1.5" : "bg-ink"}`}>
        <Image
          src={logo.src}
          alt={`${name} logo`}
          width={s.px}
          height={s.px}
          className="h-full w-full object-contain"
        />
      </span>
    );
  }

  const style = { backgroundImage: `linear-gradient(135deg, ${logo.from}, ${logo.to})` };

  if (logo.kind === "icon") {
    const Icon = logo.icon;
    return (
      <span className={base} style={style} role="img" aria-label={`${name} logo`}>
        <span className="absolute inset-0 bg-gradient-to-b from-white/25 to-transparent" />
        <Icon className={`relative text-white drop-shadow ${s.icon}`} />
      </span>
    );
  }

  return (
    <span className={base} style={style} role="img" aria-label={`${name} logo`}>
      <span className="absolute inset-0 bg-gradient-to-b from-white/25 to-transparent" />
      <span className={`relative font-black leading-none tracking-tight text-white drop-shadow ${s.text}`}>
        {logo.text}
      </span>
    </span>
  );
}

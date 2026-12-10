/** Hover effects for project screenshots: confetti pop, colour wash and a shine sweep. */

const COLORS = ["#58E6C6", "#C770F0", "#F7C873", "#ffffff", "#ff7ab6", "#6ea8ff"];

// Deterministic (no Math.random) so server and client markup match.
const PIECES = Array.from({ length: 24 }, (_, i) => {
  const spread = ((i / 23) * 2 - 1) * 150; // -150 … 150 px sideways
  const jitter = ((i * 37) % 21) - 10;
  return {
    dx: Math.round(spread + jitter),
    dy: -(90 + ((i * 53) % 110)), // fly 90–200 px up
    rot: ((i * 71) % 540) - 270,
    delay: ((i * 29) % 12) / 100,
    c: COLORS[i % COLORS.length],
    w: i % 3 === 0 ? 9 : 6,
    h: i % 3 === 0 ? 9 : 13,
    br: i % 3 === 0 ? "50%" : "2px",
  };
});

export function PartyPop() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-20">
      {PIECES.map((p, i) => (
        <span
          key={i}
          className="party-piece"
          style={
            {
              "--dx": `${p.dx}px`,
              "--dy": `${p.dy}px`,
              "--rot": `${p.rot}deg`,
              "--delay": `${p.delay}s`,
              "--c": p.c,
              "--w": `${p.w}px`,
              "--h": `${p.h}px`,
              "--br": p.br,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

/** Colour wash + shine; render inside the (overflow-hidden, relative) image box. */
export function ShotOverlay() {
  return (
    <>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-mintGlass/40 via-violetMist/25 to-amberSoft/40 mix-blend-soft-light opacity-0 transition-opacity duration-500 group-hover:opacity-40" />
      <div className="shot-shine" />
    </>
  );
}

export const SHOT_IMAGE_CLASS =
  "object-cover object-top transition duration-[900ms] ease-out group-hover:scale-[1.05] group-hover:saturate-[1.08]";

import type { ReactNode } from "react";
import Particle from "../Particle";

export default function PageShell({ children }: { children: ReactNode }) {
  return (
    <main className="min-h-screen overflow-hidden pt-20">
      <div className="pointer-events-none fixed inset-0 -z-10 page-bg" />
      <Particle />
      {children}
    </main>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import Particles from "react-tsparticles";

function Particle() {
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const small = window.matchMedia("(max-width: 767px)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(!small && !reduced);
  }, []);
  if (!enabled) return null;
  return (
    <Particles
      id="tsparticles"
      params={{
        particles: {
          number: {
            value: 70,
            density: {
              enable: true,
              value_area: 1800,
            },
          },
          line_linked: {
            enable: false,
            opacity: 0.03,
          },
          move: {
            direction: "right",
            speed: 0.05,
          },
          size: {
            value: 1,
          },
          opacity: {
            anim: {
              enable: true,
              speed: 1,
              opacity_min: 0.05,
            },
          },
        },
        interactivity: {
          events: {
            onclick: {
              enable: true,
              mode: "push",
            },
          },
          modes: {
            push: {
              particles_nb: 1,
            },
          },
        },
        retina_detect: true,
      }}
    />
  );
}

export default Particle;

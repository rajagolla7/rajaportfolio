import { useEffect, useMemo, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { loadSlim } from '@tsparticles/slim';
import type { ISourceOptions } from '@tsparticles/engine';
import { useMediaQuery } from '../hooks/useMediaQuery';

export function ParticlesBackground() {
  const [ready, setReady] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useMediaQuery('(max-width: 768px)');

  useEffect(() => {
    if (prefersReducedMotion) return;
    let active = true;
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      if (active) setReady(true);
    });
    return () => {
      active = false;
    };
  }, [prefersReducedMotion]);

  const options = useMemo<ISourceOptions>(
    () => ({
      fullScreen: { enable: false },
      background: { color: { value: 'transparent' } },
      fpsLimit: isMobile ? 30 : 60,
      detectRetina: true,
      pauseOnBlur: true,
      pauseOnOutsideViewport: true,
      particles: {
        number: {
          value: isMobile ? 16 : 38,
          density: { enable: true, width: 1200, height: 800 },
        },
        color: { value: ['#22d3ee', '#67e8f9', '#94a3b8'] },
        opacity: {
          value: { min: 0.12, max: 0.36 },
        },
        size: {
          value: { min: 1, max: 2.4 },
        },
        links: {
          enable: !isMobile,
          color: '#22d3ee',
          opacity: 0.11,
          distance: 140,
          width: 1,
        },
        move: {
          enable: true,
          speed: isMobile ? 0.25 : 0.4,
          direction: 'none',
          random: true,
          straight: false,
          outModes: { default: 'out' },
        },
      },
      interactivity: {
        events: {
          onHover: {
            enable: !isMobile,
            mode: 'grab',
          },
          resize: { enable: true },
        },
        modes: {
          grab: {
            distance: 130,
            links: { opacity: 0.22 },
          },
        },
      },
    }),
    [isMobile],
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="bg-mesh absolute inset-0" />
      <div className="bg-grid absolute inset-0 opacity-60" />
      {ready && !prefersReducedMotion && (
        <Particles
          id="portfolio-particles"
          className="absolute inset-0 h-full w-full"
          options={options}
        />
      )}
    </div>
  );
}

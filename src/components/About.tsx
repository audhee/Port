import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { EASE_EDITORIAL, VIEWPORT_ONCE, fadeUp, staggerContainer, transitionBase } from '@/lib/motion';

const PHILOSOPHY_LINES = [
  {
    index: '01',
    title: 'Systems Before Spectacle',
    detail:
      'An AI model only matters when surrounded by resilient APIs, deterministic state, and clear interfaces.',
  },
  {
    index: '02',
    title: 'Agentic & Low-Latency Focus',
    detail:
      'Exploring structured tool orchestration, streaming voice pipelines, and retrieval quality under real constraints.',
  },
  {
    index: '03',
    title: 'End-to-End Ownership',
    detail:
      'Comfortable moving from OpenCV vision loops and Spring Boot / FastAPI services to tactile user experiences.',
  },
] as const;

export default function About() {
  const reduceMotion = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  });
  const parallaxY = useTransform(scrollYProgress, [0, 1], [-22, 22]);

  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-line bg-surface/40 px-6 py-24 md:py-32 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Overlapping Editorial Portrait with Studio Vignette */}
          <div className="relative lg:col-span-5">
            <div
              ref={frameRef}
              className="relative aspect-[4/5] w-full overflow-hidden rounded-lg border border-line bg-canvas"
            >
              <motion.img
                src="/about-bg.jpg"
                alt="Dheeraj A U — AI Engineer and Software Developer"
                style={reduceMotion ? undefined : { y: parallaxY, scale: 1.07 }}
                initial={reduceMotion ? false : { opacity: 0, clipPath: 'inset(14% 0% 0% 0%)' }}
                whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.9, ease: EASE_EDITORIAL }}
                className="h-full w-full object-cover object-[50%_26%] grayscale-[20%] contrast-[1.06] will-change-transform"
                loading="lazy"
              />
              {/* Atmospheric gradient vignette */}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-canvas/90 via-transparent to-canvas/20"
                aria-hidden="true"
              />
              <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between font-mono text-[11px] text-fg">
                <div>
                  <p className="text-accent">DHEERAJ A U</p>
                  <p className="mt-0.5 text-fg-muted">DSATM · Final Year AI &amp; ML</p>
                </div>
                <span className="text-fg-muted">BLR / DVG</span>
              </div>
            </div>
          </div>

          {/* Right: Editorial Manifesto + Philosophy Lines */}
          <motion.div
            initial={reduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={staggerContainer}
            className="lg:col-span-7"
          >
            <motion.span variants={fadeUp} transition={transitionBase} className="editorial-kicker">
              02 // About &amp; Philosophy
            </motion.span>
            <motion.h2
              variants={fadeUp}
              transition={transitionBase}
              className="mt-4 font-heading text-3xl font-bold leading-[1.08] tracking-tight-heading text-fg sm:text-5xl text-balance"
            >
              Software should feel deliberate, fast, and earned.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              transition={transitionBase}
              className="mt-6 max-w-2xl text-base leading-relaxed text-fg-muted sm:text-lg"
            >
              I&apos;m <strong className="font-medium text-fg">Dheeraj A U</strong>, a
              final-year AI &amp; ML engineering student at{' '}
              <span className="text-fg">DSATM</span> and Software Engineering Intern at{' '}
              <span className="text-accent">Hasprana Healthcare</span>. Based between
              Bengaluru and Davanagere, I design systems where machine intelligence and
              clean backend engineering meet practical human utility.
            </motion.p>

            {/* Hairline-Separated Philosophy List (No repetitive card grid) */}
            <motion.ul
              variants={fadeUp}
              transition={transitionBase}
              className="mt-10 divide-y divide-line border-t border-b border-line"
            >
              {PHILOSOPHY_LINES.map((item) => (
                <li
                  key={item.index}
                  className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <div className="flex items-baseline gap-3 sm:col-span-5">
                    <span className="font-mono text-xs text-accent">{item.index}</span>
                    <h3 className="font-heading text-base font-semibold text-fg">
                      {item.title}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-fg-muted sm:col-span-7">
                    {item.detail}
                  </p>
                </li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

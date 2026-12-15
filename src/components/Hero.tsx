import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';
import NeuralSculpture from '@/components/NeuralSculpture';
import { EASE_EDITORIAL } from '@/lib/motion';

const NAME_TOKENS = ['DHEERAJ', 'A', 'U'] as const;

export default function Hero({ onOpenResume }: { onOpenResume: () => void }) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const leftY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const rightY = useTransform(scrollYProgress, [0, 1], [0, -28]);
  const fadeOut = useTransform(scrollYProgress, [0, 0.7, 1], [1, 0.92, 0.25]);

  const scrollToWork = () => {
    document.getElementById('work')?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
    window.history.pushState(null, '', '#work');
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[calc(100svh-4.5rem)] flex-col justify-between overflow-hidden bg-canvas studio-spotlight-bg px-6 pt-8 pb-8 md:pt-12 md:pb-10 lg:px-10"
    >
      {/* Subtle Top Studio Bar */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE_EDITORIAL }}
        className="mx-auto flex w-full max-w-7xl items-center justify-between border-b border-line/80 pb-4 font-mono text-[11px] tracking-[0.16em] text-fg-muted"
      >
        <span className="inline-flex items-center gap-2 uppercase">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
          Bengaluru · Davanagere
        </span>
        <span className="hidden sm:inline">PORTFOLIO · EDITION 2026</span>
        <span className="text-accent">OPEN TO ROLES</span>
      </motion.div>

      {/* Main Asymmetric Split Composition */}
      <div className="mx-auto my-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 py-10 lg:grid-cols-12 lg:gap-12 lg:py-12">
        {/* LEFT SIDE: Controlled Typography, Positioning & CTAs */}
        <motion.div
          style={reduceMotion ? undefined : { y: leftY, opacity: fadeOut }}
          className="lg:col-span-6"
        >
          {/* Cinematic Staggered Name Reveal */}
          <div className="flex flex-wrap items-baseline gap-x-3 overflow-hidden">
            {NAME_TOKENS.map((word, idx) => (
              <span key={word} className="inline-block overflow-hidden">
                <motion.span
                  initial={reduceMotion ? false : { y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: 0.65,
                    delay: reduceMotion ? 0 : 0.1 + idx * 0.08,
                    ease: EASE_EDITORIAL,
                  }}
                  className="inline-block font-heading text-sm font-semibold tracking-[0.26em] text-fg sm:text-base"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </div>

          {/* Positioning Strip */}
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: reduceMotion ? 0 : 0.34,
              ease: EASE_EDITORIAL,
            }}
            className="mt-3 font-mono text-[11px] tracking-[0.18em] text-accent sm:text-xs"
          >
            AI ENGINEER / SOFTWARE DEVELOPER / BUILDER
          </motion.p>

          {/* Controlled Sculptural Headline */}
          <h1 className="mt-6 font-heading text-[clamp(2.35rem,4.5vw,4rem)] font-bold leading-[1.04] tracking-tight-display text-fg text-balance">
            <span className="block overflow-hidden">
              <motion.span
                initial={reduceMotion ? false : { y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.72,
                  delay: reduceMotion ? 0 : 0.44,
                  ease: EASE_EDITORIAL,
                }}
                className="block"
              >
                Engineering intelligence.
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                initial={reduceMotion ? false : { y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.72,
                  delay: reduceMotion ? 0 : 0.56,
                  ease: EASE_EDITORIAL,
                }}
                className="block text-accent"
              >
                Building what comes next.
              </motion.span>
            </span>
          </h1>

          {/* Supporting Copy */}
          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: reduceMotion ? 0 : 0.7,
              ease: EASE_EDITORIAL,
            }}
            className="mt-6 max-w-xl font-sans text-base leading-relaxed text-fg-muted sm:text-lg"
          >
            I build intelligent applications, AI agents and software systems that solve
            meaningful problems.
          </motion.p>

          {/* Primary + Secondary CTAs */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.65,
              delay: reduceMotion ? 0 : 0.84,
              ease: EASE_EDITORIAL,
            }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault();
                scrollToWork();
              }}
              className="studio-btn-primary"
            >
              Explore Selected Work
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="https://github.com/audhee"
              target="_blank"
              rel="noopener noreferrer"
              className="studio-btn-ghost"
            >
              GitHub
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onOpenResume}
              className="studio-btn-ghost"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Resume
            </button>
          </motion.div>
        </motion.div>

        {/* RIGHT SIDE: Abstract 3D Computational Manifold */}
        <motion.div
          style={reduceMotion ? undefined : { y: rightY, opacity: fadeOut }}
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            duration: 0.85,
            delay: reduceMotion ? 0 : 0.35,
            ease: EASE_EDITORIAL,
          }}
          className="lg:col-span-6"
        >
          <NeuralSculpture />
        </motion.div>
      </div>

      {/* Bottom Scroll Invitation */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: reduceMotion ? 0 : 1.0, ease: EASE_EDITORIAL }}
        className="mx-auto flex w-full max-w-7xl items-center justify-between border-t border-line/80 pt-4"
      >
        <span className="hidden font-mono text-[11px] text-fg-muted sm:inline">
          00 // INTRODUCTION
        </span>

        <button
          type="button"
          onClick={scrollToWork}
          className="group mx-auto inline-flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-fg-muted transition-colors hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent sm:mx-0"
          aria-label="Scroll to explore selected projects"
        >
          <span
            className="relative flex h-6 w-[16px] justify-center rounded-full border border-fg-muted/60 transition-colors group-hover:border-accent"
            aria-hidden="true"
          >
            <span className="scroll-mouse-wheel mt-1 h-1.5 w-0.5 rounded-full bg-accent" />
          </span>
          <span>Scroll to explore</span>
        </button>
      </motion.div>
    </section>
  );
}

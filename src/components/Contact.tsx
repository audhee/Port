import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Download, Github, Instagram, Linkedin, Mail } from 'lucide-react';
import { VIEWPORT_ONCE, fadeUp, staggerContainer, transitionBase } from '@/lib/motion';

const EMAIL = 'audheeraj875@gmail.com';

const CHANNELS = [
  {
    label: 'GitHub',
    handle: '@audhee',
    href: 'https://github.com/audhee',
    icon: Github,
  },
  {
    label: 'LinkedIn',
    handle: 'dheeraj-a-u',
    href: 'https://www.linkedin.com/in/dheeraj-a-u-05bbba334/',
    icon: Linkedin,
  },
  {
    label: 'Instagram',
    handle: '@dheeraj_a_u',
    href: 'https://instagram.com/dheeraj_a_u/',
    icon: Instagram,
  },
] as const;

export default function Contact({ onOpenResume }: { onOpenResume: () => void }) {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-line bg-gradient-to-b from-surface/70 to-canvas px-6 pt-24 pb-12 md:pt-32 lg:px-10"
    >
      {/* Subtle bottom studio glow */}
      <div
        className="pointer-events-none absolute right-1/4 top-0 h-80 w-80 rounded-full bg-accent/10 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-7xl">
        <motion.div
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerContainer}
        >
          <motion.span variants={fadeUp} transition={transitionBase} className="editorial-kicker">
            06 // Initiate Conversation
          </motion.span>

          <motion.h2
            variants={fadeUp}
            transition={transitionBase}
            className="mt-5 max-w-4xl font-heading text-4xl font-bold leading-[1.03] tracking-tight-display text-fg sm:text-5xl md:text-6xl text-balance"
          >
            Let&apos;s engineer what comes next.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            transition={transitionBase}
            className="mt-6 max-w-xl text-base leading-relaxed text-fg-muted sm:text-lg"
          >
            Open to AI engineering internships, full-stack software roles, and ambitious
            collaborations.
          </motion.p>

          {/* Oversized Direct Email Link */}
          <motion.div variants={fadeUp} transition={transitionBase} className="mt-10">
            <a
              href={`mailto:${EMAIL}`}
              className="group inline-flex flex-wrap items-center gap-3 font-heading text-xl font-semibold text-accent underline decoration-line decoration-1 underline-offset-8 transition-colors hover:text-fg hover:decoration-accent sm:text-3xl"
            >
              <Mail className="h-6 w-6 shrink-0" aria-hidden="true" />
              <span className="break-all">{EMAIL}</span>
              <ArrowUpRight
                className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </motion.div>

          {/* Horizontal Socials + Resume Strip */}
          <motion.div
            variants={fadeUp}
            transition={transitionBase}
            className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-10"
          >
            <div className="flex flex-wrap items-center gap-3">
              {CHANNELS.map((c) => {
                const Icon = c.icon;
                return (
                  <a
                    key={c.label}
                    href={c.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="studio-btn-ghost !px-4 !py-2.5 !text-xs"
                  >
                    <Icon className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>{c.label}</span>
                    <span className="font-mono text-fg-muted">{c.handle}</span>
                  </a>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onOpenResume}
              className="studio-btn-primary"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download Resume
            </button>
          </motion.div>
        </motion.div>

        {/* Footer */}
        <footer className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-line/80 pt-8 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-line bg-surface font-heading text-[10px] font-semibold text-accent">
              DAU
            </span>
            <p className="font-mono text-xs text-fg-muted">
              © {new Date().getFullYear()} Dheeraj A U · AI Engineer &amp; Software Developer
            </p>
          </div>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
              window.history.pushState(null, '', window.location.pathname);
            }}
            className="font-mono text-xs uppercase tracking-wider text-fg-muted transition-colors hover:text-accent"
          >
            Back to top ↑
          </a>
        </footer>
      </div>
    </section>
  );
}

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  ExpenseArtwork,
  HospitalArtwork,
  SentinelArtwork,
  SignalburnArtwork,
} from '@/components/ProjectArtworks';
import { EASE_EDITORIAL, VIEWPORT_ONCE, fadeUp, staggerContainer, transitionBase } from '@/lib/motion';

const ARCHIVE_PROJECTS = [
  {
    index: '05',
    title: 'IntelliMed',
    category: 'Longitudinal Health Intelligence',
    description:
      'Transforms static medical reports into normalized biomarkers, trend analysis, and plain-language insights via OCR and Gemini Vision.',
    tech: ['React Native', 'FastAPI', 'Gemini Vision', 'Celery', 'PostgreSQL'],
    link: 'https://github.com/audhee/IntelliMed',
  },
  {
    index: '06',
    title: 'PG Decoded',
    category: 'Client Full-Stack System',
    description:
      'Full-stack operational web platform built for a Delhi-based client with React views, Spring Boot services, and Grok AI workflows.',
    tech: ['Java', 'Spring Boot', 'React', 'Grok AI API'],
    link: 'https://github.com/audhee/PG_decoded',
  },
] as const;

export default function SelectedWork() {
  const reduceMotion = useReducedMotion();

  const scrollToPatent = (e: React.MouseEvent) => {
    e.preventDefault();
    document.getElementById('experience')?.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });
    window.history.pushState(null, '', '#experience');
  };

  return (
    <section
      id="work"
      className="relative border-t border-line bg-canvas px-6 py-24 md:py-32 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section Title Header */}
        <motion.div
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerContainer}
          className="mb-20 grid grid-cols-1 gap-6 border-b border-line pb-10 lg:grid-cols-12 lg:items-end"
        >
          <div className="lg:col-span-7">
            <motion.span variants={fadeUp} transition={transitionBase} className="editorial-kicker">
              01 // Selected Projects
            </motion.span>
            <motion.h2
              variants={fadeUp}
              transition={transitionBase}
              className="mt-4 font-heading text-3xl font-bold tracking-tight-heading text-fg sm:text-5xl"
            >
              Crafted systems with real-world consequence.
            </motion.h2>
          </div>
          <motion.p
            variants={fadeUp}
            transition={transitionBase}
            className="max-w-md text-sm leading-relaxed text-fg-muted lg:col-span-5 lg:justify-self-end"
          >
            Four distinct engineering stories spanning real-time computer vision,
            emergency voice AI, intelligent finance, and clinical operations.
          </motion.p>
        </motion.div>

        <div className="space-y-28 md:space-y-36">
          {/* ── PROJECT 01: SENTINEL AI (Overlapping Editorial Plaque Layout) ── */}
          <motion.article
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
            className="relative grid grid-cols-1 items-center lg:grid-cols-12"
          >
            <div className="lg:col-span-7" data-cursor="INSPECT">
              <div className="group overflow-hidden rounded-lg transition-transform duration-500 ease-editorial hover:scale-[1.01]">
                <SentinelArtwork />
              </div>
            </div>

            <div className="relative z-10 mt-6 rounded-lg border border-line bg-surface/95 p-7 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] sm:p-9 lg:col-span-6 lg:-ml-16 lg:mt-16">
              <div className="flex items-center justify-between font-mono text-xs text-accent">
                <span>01 · COMPUTER VISION / MONITORING</span>
                <span>PATENT ACCEPTED</span>
              </div>
              <h3 className="mt-3 font-heading text-3xl font-bold tracking-tight text-fg sm:text-4xl">
                SENTINEL AI
              </h3>

              <div className="mt-5 space-y-3 text-sm leading-relaxed text-fg-muted">
                <p>
                  <strong className="font-medium text-fg">Problem:</strong> Manual CCTV
                  monitoring misses subtle loitering and unattended objects across
                  multi-feed environments.
                </p>
                <p>
                  <strong className="font-medium text-fg">Engineering Approach:</strong>{' '}
                  Fused real-time object detection with multi-object tracking and spatial
                  dwell-time analysis to isolate persistent anomalies with low false
                  positives.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  'Python',
                  'Computer Vision',
                  'OpenCV',
                  'Detector-Tracker Fusion',
                  'Dwell-Time Analysis',
                ].map((t) => (
                  <span key={t} className="editorial-chip">
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex items-center gap-6 border-t border-line pt-5">
                <a
                  href="#experience"
                  onClick={scrollToPatent}
                  className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-accent transition-colors hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                >
                  Patent &amp; Architecture Details
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.article>

          {/* ── PROJECT 02: SIGNALBURN (Reversed Asymmetric Magazine Spread) ── */}
          <motion.article
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
            className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12"
          >
            <div className="order-2 lg:order-1 lg:col-span-5">
              <span className="font-mono text-xs text-accent">
                02 · AI EMERGENCY CARE APPLICATION
              </span>
              <h3 className="mt-3 font-heading text-3xl font-bold tracking-tight text-fg sm:text-4xl">
                SIGNALBURN
              </h3>

              <div className="mt-5 space-y-4 text-sm leading-relaxed text-fg-muted">
                <p>
                  <strong className="font-medium text-fg">Problem:</strong> During medical
                  or personal emergencies, high-friction UI slows down help and leaves
                  responders without context.
                </p>
                <p>
                  <strong className="font-medium text-fg">Engineering Approach:</strong>{' '}
                  Built a cross-platform React Native client paired with a FastAPI and Redis
                  orchestration layer that dispatches Twilio alerts, streams live location,
                  and delivers calm AI voice guidance via Google Gemini.
                </p>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {[
                  'React Native',
                  'TypeScript',
                  'FastAPI',
                  'Google Gemini',
                  'Twilio',
                  'PostgreSQL',
                  'Redis',
                ].map((t) => (
                  <span key={t} className="editorial-chip">
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-8">
                <a
                  href="https://github.com/audhee/Signalburn"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-btn-primary"
                >
                  View on GitHub
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-7 lg:mt-8" data-cursor="VIEW">
              <a
                href="https://github.com/audhee/Signalburn"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Signalburn repository on GitHub"
                className="block overflow-hidden rounded-lg transition-transform duration-500 ease-editorial hover:scale-[1.015]"
              >
                <SignalburnArtwork />
              </a>
            </div>
          </motion.article>

          {/* ── PROJECT 03: SMART EXPENSE TRACKER (Widescreen Panorama Feature) ── */}
          <motion.article
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
            className="space-y-8"
          >
            <a
              href="https://github.com/audhee/Smart_Expense_Tracker"
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="VIEW"
              aria-label="Open Smart Expense Tracker repository on GitHub"
              className="block overflow-hidden rounded-lg transition-transform duration-500 ease-editorial hover:scale-[1.01]"
            >
              <ExpenseArtwork />
            </a>

            <div className="grid grid-cols-1 gap-8 border-t border-line pt-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <span className="font-mono text-xs text-accent">
                  03 · SPRING BOOT / MYSQL
                </span>
                <h3 className="mt-2 font-heading text-3xl font-bold tracking-tight text-fg">
                  SMART EXPENSE TRACKER
                </h3>
                <div className="mt-5">
                  <a
                    href="https://github.com/audhee/Smart_Expense_Tracker"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-heading text-sm font-semibold text-accent transition-colors hover:text-fg"
                  >
                    GitHub Repository
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="text-sm leading-relaxed text-fg-muted lg:col-span-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-fg">
                  Problem &amp; Engineering Approach
                </p>
                <p className="mt-2">
                  Raw expense logs rarely explain behavioral drift. Engineered a Spring Boot
                  and Spring Data JPA backend over MySQL for transactional integrity, coupled
                  with Groq AI inference to synthesize spending history into concrete next
                  actions.
                </p>
              </div>

              <div className="lg:col-span-4">
                <p className="font-mono text-[11px] uppercase tracking-wider text-fg">
                  Technology Stack
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {[
                    'Java',
                    'Spring Boot',
                    'Spring Data JPA',
                    'MySQL',
                    'Groq AI',
                    'JavaScript',
                    'HTML / CSS',
                  ].map((t) => (
                    <span key={t} className="editorial-chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.article>

          {/* ── PROJECT 04: HOSPITAL MANAGEMENT SYSTEM (Split-Screen Architectural Diptych) ── */}
          <motion.article
            initial={reduceMotion ? false : { opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.7, ease: EASE_EDITORIAL }}
            className="grid grid-cols-1 overflow-hidden rounded-lg border border-line bg-surface lg:grid-cols-12"
          >
            <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
              <div>
                <span className="font-mono text-xs text-accent">
                  04 · FULL STACK CLINICAL OPERATIONS
                </span>
                <h3 className="mt-3 font-heading text-3xl font-bold tracking-tight text-fg sm:text-4xl">
                  HOSPITAL MANAGEMENT SYSTEM
                </h3>

                <div className="mt-6 space-y-4 text-sm leading-relaxed text-fg-muted">
                  <p>
                    <strong className="font-medium text-fg">Problem:</strong> Fragmented
                    patient registration, doctor schedules, and ward logs introduce
                    administrative bottlenecks.
                  </p>
                  <p>
                    <strong className="font-medium text-fg">Engineering Approach:</strong>{' '}
                    Architected a modular Python and relational SQL system separating
                    patient intake, roster scheduling, and clinical record lookups for
                    predictable, structured operations.
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2">
                  {['Python', 'SQL', 'Relational Schema', 'Clinical Workflows'].map((t) => (
                    <span key={t} className="editorial-chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8 border-t border-line pt-6">
                <a
                  href="https://github.com/audhee/Hospital_Managment_System"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="studio-btn-ghost"
                >
                  Explore Repository
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            <div className="border-t border-line lg:col-span-6 lg:border-t-0 lg:border-l" data-cursor="VIEW">
              <a
                href="https://github.com/audhee/Hospital_Managment_System"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Hospital Management System repository on GitHub"
                className="block h-full p-4 transition-transform duration-500 ease-editorial hover:scale-[1.01]"
              >
                <HospitalArtwork />
              </a>
            </div>
          </motion.article>
        </div>

        {/* Additional Verified Builds Strip */}
        <div className="mt-24 border-t border-line pt-12">
          <div className="mb-8 flex items-center justify-between">
            <span className="editorial-kicker">Additional Engineering Archive</span>
            <span className="font-mono text-xs text-fg-muted">05 — 06</span>
          </div>
          <div className="divide-y divide-line border-t border-b border-line">
            {ARCHIVE_PROJECTS.map((item) => (
              <a
                key={item.title}
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid grid-cols-1 items-center gap-4 py-6 transition-colors duration-200 hover:bg-surface/60 sm:px-4 lg:grid-cols-12"
              >
                <div className="flex items-baseline gap-4 lg:col-span-4">
                  <span className="font-mono text-xs text-accent">{item.index}</span>
                  <div>
                    <h3 className="font-heading text-xl font-semibold text-fg transition-colors group-hover:text-accent">
                      {item.title}
                    </h3>
                    <p className="font-mono text-[11px] text-fg-muted">{item.category}</p>
                  </div>
                </div>
                <p className="text-sm text-fg-muted lg:col-span-5">{item.description}</p>
                <div className="flex flex-wrap items-center justify-between gap-2 lg:col-span-3 lg:justify-end">
                  <span className="font-mono text-xs text-accent-secondary">
                    {item.tech.slice(0, 3).join(' · ')}
                  </span>
                  <ArrowUpRight
                    className="h-4 w-4 text-fg-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

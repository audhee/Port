import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import {
  VIEWPORT_ONCE,
  chipItem,
  fadeUp,
  staggerContainer,
  transitionBase,
} from '@/lib/motion';

type Project = {
  title: string;
  subtitle: string;
  description: string;
  caseStudy: string;
  tech: string[];
  link: string;
  signal: string;
  metrics: string[];
};

const PROJECTS: Project[] = [
  {
    title: 'PG Decoded',
    subtitle: 'Freelancing project',
    description:
      'A full-stack business solution for a Delhi-based client, blending operational workflows with AI-powered functionality in a modern web application.',
    caseStudy:
      'Built around practical client needs: structured data flows, responsive React views, Spring Boot services, and AI-assisted interactions that make the product feel useful instead of ornamental.',
    tech: ['Java', 'Spring Boot', 'React', 'Grok AI API'],
    link: 'https://github.com/audhee/PG_decoded',
    signal: 'Client system',
    metrics: ['AI workflow', 'Business ops', 'Full stack'],
  },
  {
    title: 'Smart Expense Tracker',
    subtitle: 'Personal finance app',
    description:
      'A personal finance application for tracking income, expenses, spending behavior, and AI-powered recommendations.',
    caseStudy:
      'Designed as a finance cockpit: clean data modeling, MySQL persistence, category-level tracking, and recommendation flows that turn spending history into clearer next actions.',
    tech: ['Java', 'Spring Boot', 'Spring Data JPA', 'MySQL', 'Groq AI', 'HTML', 'CSS', 'JavaScript'],
    link: 'https://github.com/audhee/Smart_Expense_Tracker',
    signal: 'Finance intelligence',
    metrics: ['Insights', 'MySQL', 'Recommendations'],
  },
  {
    title: 'Arohan',
    subtitle: 'AI emergency care app',
    description:
      'An emergency-care mobile app with SOS functionality, contact alerts, location sharing, and AI-powered voice guidance.',
    caseStudy:
      'The interface prioritizes speed and trust under pressure, while the backend coordinates location-aware alerts, communication services, and voice guidance for critical moments.',
    tech: ['React Native', 'TypeScript', 'FastAPI', 'Python', 'Google Gemini', 'Twilio', 'PostgreSQL', 'Redis'],
    link: 'https://github.com/audhee/Signalburn',
    signal: 'Emergency mesh',
    metrics: ['SOS', 'Voice guide', 'Realtime'],
  },
  {
    title: 'IntelliMed',
    subtitle: 'AI-powered longitudinal health intelligence',
    description:
      'A platform that transforms medical reports into structured health data, normalized biomarkers, trend analysis, and intelligent insights.',
    caseStudy:
      'Combines OCR, vision models, asynchronous processing, and longitudinal data design to turn static health reports into an evolving clinical timeline.',
    tech: ['React Native', 'FastAPI', 'Python', 'Gemini Vision', 'Celery', 'Redis', 'PostgreSQL'],
    link: 'https://github.com/audhee/IntelliMed',
    signal: 'Health timeline',
    metrics: ['OCR', 'Trends', 'Async AI'],
  },
];

export default function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start start'],
  });

  const titleOpacity = useTransform(scrollYProgress, [0.04, 0.28, 0.7, 1], [0, 1, 0.82, 0]);
  const titleScale = useTransform(scrollYProgress, [0.04, 0.62, 1], [0.68, 1.08, 0.9]);
  const titleY = useTransform(scrollYProgress, [0.04, 0.62, 1], [48, 0, -72]);
  const progressScaleX = useTransform(scrollYProgress, [0.02, 0.95], [0, 1]);

  return (
    <section id="work" ref={sectionRef} className="relative overflow-hidden bg-canvas text-fg">
      <div className="relative h-[100vh]">
        <div className="sticky top-0 flex h-screen items-center justify-center overflow-hidden px-6">
          <motion.div
            className="relative z-10 text-center"
            style={reduceMotion ? undefined : { opacity: titleOpacity, scale: titleScale, y: titleY }}
          >
            <span className="kicker">
              <span className="kicker-dot" />
              Team and freelance
            </span>
            <h2 className="mt-5 font-light text-xl tracking-tight text-fg md:text-display">
              Selected work
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base text-fg-muted">
              Products I have shipped for clients and for myself.
            </p>
          </motion.div>

          <div
            className="absolute bottom-10 left-1/2 z-10 h-px w-28 -translate-x-1/2 overflow-hidden rounded-xl bg-line sm:w-36"
            aria-hidden="true"
          >
            <motion.div
              className="h-full origin-left bg-accent"
              style={reduceMotion ? undefined : { scaleX: progressScaleX }}
            />
          </div>
        </div>
      </div>

      <div className="relative z-10 -mt-[28vh] pb-24 md:pb-32">
        {PROJECTS.map((project, index) => (
          <ProjectStory
            key={project.title}
            project={project}
            index={index}
            align={index % 2 === 0 ? 'left' : 'right'}
          />
        ))}
      </div>
    </section>
  );
}

function ProjectStory({
  project,
  index,
  align,
}: {
  project: Project;
  index: number;
  align: 'left' | 'right';
}) {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const isDesktop = useIsDesktop();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [36, -36]);
  const textX = useTransform(
    scrollYProgress,
    [0.12, 0.45],
    [align === 'left' ? -48 : 48, 0]
  );
  const textOpacity = useTransform(scrollYProgress, [0.12, 0.42], [0, 1]);

  const visual = (
    <motion.div className="relative" style={reduceMotion || !isDesktop ? undefined : { y: imageY }}>
      <ProjectVisual project={project} index={index} />
    </motion.div>
  );

  const copy = (
    <motion.div
      className="relative flex flex-col justify-center"
      style={reduceMotion || !isDesktop ? undefined : { opacity: textOpacity, x: textX }}
    >
      <div
        className="pointer-events-none absolute -top-10 right-0 font-light text-display text-fg/10"
        aria-hidden="true"
      >
        {String(index + 1).padStart(2, '0')}
      </div>

      <motion.div
        initial={reduceMotion ? false : 'hidden'}
        whileInView="visible"
        viewport={VIEWPORT_ONCE}
        variants={staggerContainer}
      >
        <motion.span className="kicker" variants={fadeUp} transition={transitionBase}>
          <span className="kicker-dot" />
          {project.subtitle}
        </motion.span>
        <motion.h3
          className="mt-5 font-light text-xl tracking-tight text-fg md:text-display"
          variants={fadeUp}
          transition={transitionBase}
        >
          {project.title}
        </motion.h3>
        <motion.p className="mt-5 max-w-xl text-base text-fg-muted" variants={fadeUp} transition={transitionBase}>
          {project.description}
        </motion.p>
        <motion.p
          className="mt-4 max-w-xl border-l border-line pl-5 text-sm text-fg-muted"
          variants={fadeUp}
          transition={transitionBase}
        >
          {project.caseStudy}
        </motion.p>

        <motion.div className="mt-7 flex flex-wrap gap-2" variants={staggerContainer}>
          {project.tech.map((tech) => (
            <motion.span key={tech} variants={chipItem} className="chip">
              {tech}
            </motion.span>
          ))}
        </motion.div>

        <motion.div className="mt-8 flex flex-wrap items-center gap-5" variants={fadeUp} transition={transitionBase}>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            View project
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-text"
          >
            GitHub
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </motion.div>
      </motion.div>
    </motion.div>
  );

  return (
    <article
      ref={ref}
      className="relative mx-auto grid min-h-[88svh] max-w-7xl items-center gap-10 px-6 py-20 md:grid-cols-2 md:gap-14 md:px-10 md:py-28"
    >
      {align === 'left' ? (
        <>
          {copy}
          {visual}
        </>
      ) : (
        <>
          <div className="md:order-2">{copy}</div>
          <div className="md:order-1">{visual}</div>
        </>
      )}
    </article>
  );
}

function ProjectVisual({ project, index }: { project: Project; index: number }) {
  return (
    <div className="group relative mx-auto aspect-[1.06] w-full max-w-[34rem]">
      <div className="relative flex h-full flex-col overflow-hidden rounded-md border border-line bg-surface p-5 sm:p-6">
        <div className="flex items-center justify-between border-b border-line pb-4">
          <div className="flex items-center gap-2">
            {[0, 1, 2].map((dot) => (
              <span
                key={dot}
                className={`h-2.5 w-2.5 rounded-full ${dot === 0 ? 'bg-accent' : 'bg-line'}`}
              />
            ))}
          </div>
          <span className="chip">{project.signal}</span>
        </div>

        <div className="grid flex-1 grid-cols-1 gap-4 pt-5 sm:grid-cols-[1fr_0.78fr]">
          <div className="relative overflow-hidden rounded-md border border-line bg-canvas p-4">
            <p className="text-xs text-accent-text">System focus</p>
            <p className="mt-2 text-lg font-normal text-fg">{project.title}</p>
            <p className="mt-3 text-sm text-fg-muted">{project.metrics.join(' · ')}</p>
          </div>

          <div className="hidden flex-col gap-3 sm:flex">
            {project.metrics.map((metric, metricIndex) => (
              <div key={metric} className="rounded-md border border-line p-3">
                <div className="mb-3 flex items-center justify-between text-xs text-fg-muted">
                  <span>{metric}</span>
                  <span>{String(metricIndex + 1).padStart(2, '0')}</span>
                </div>
                <div className="h-1.5 overflow-hidden rounded-xl bg-canvas">
                  <div
                    className="h-full rounded-xl bg-accent"
                    style={{ width: `${64 + metricIndex * 12}%` }}
                  />
                </div>
              </div>
            ))}
            <div className="mt-auto rounded-md border border-line p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs text-fg-muted">Open repo</span>
                <ArrowUpRight className="h-4 w-4 text-accent-light transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
              <div className="mt-4 grid grid-cols-5 gap-1.5">
                {Array.from({ length: 15 }).map((_, cell) => (
                  <span
                    key={cell}
                    className="aspect-square rounded-none"
                    style={{
                      backgroundColor:
                        (cell + index) % 4 === 0 ? 'var(--accent)' : 'var(--line)',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(min-width: 768px)');
    const sync = () => setIsDesktop(query.matches);
    sync();
    query.addEventListener('change', sync);
    return () => query.removeEventListener('change', sync);
  }, []);

  return isDesktop;
}

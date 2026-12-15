import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useCountUp } from '@/hooks/useCountUp';
import { EASE_EDITORIAL, VIEWPORT_ONCE, fadeUp, staggerContainer, transitionBase } from '@/lib/motion';

const TIMELINE_ITEMS = [
  {
    tag: 'INTERNSHIP · HASPRANA HEALTHCARE',
    title: 'Software Engineering Intern — Project Arohan',
    meta: 'Best Performing Intern · Retained with Paid Offer',
    description:
      'Engineered software systems and AI-powered emergency response workflows for Arohan, prioritizing low-latency alert dispatch, location sharing, and resilient mobile-to-API coordination.',
    highlights: ['FastAPI & Python', 'Emergency Voice Workflows', 'Paid Retention Offer'],
  },
  {
    tag: 'PATENT · COMPUTER VISION',
    title: 'Patent Application Accepted — Real-Time AI-Based Surveillance System',
    meta: 'SENTINEL AI Architecture',
    description:
      'Designed loitering and unattended object detection using detector-tracker fusion and spatial dwell-time analysis for automated real-time monitoring.',
    highlights: ['Detector-Tracker Fusion', 'Dwell-Time Analysis', 'OpenCV'],
  },
  {
    tag: 'RESEARCH PUBLICATION',
    title: '"Transforming Public Administration Through Smart Civic Engagement in the Digital Age"',
    meta: 'Published Paper',
    description:
      'Authored and published research examining intelligent civic workflows and technology-enabled public administration systems.',
    highlights: ['Applied Systems Research', 'Civic Engagement'],
  },
  {
    tag: 'COMPETITION · 1ST PLACE',
    title: '1st Place — The Bug Hunt',
    meta: 'Multi-Language Debugging Challenge',
    description:
      'Secured first place diagnosing and resolving algorithmic and runtime defects across C, Python, and Java under competitive time pressure.',
    highlights: ['C', 'Python', 'Java'],
  },
  {
    tag: 'R&D PROGRAM',
    title: 'Maker Space Innovation Program',
    meta: 'Institutional R&D Selection',
    description:
      'Selected for an institution-backed R&D cohort supporting rapid prototyping, hardware-software ideation, and applied engineering builds.',
    highlights: ['R&D Prototyping', 'Applied Engineering'],
  },
] as const;

const CODING_STATS = [
  {
    platform: 'GeeksforGeeks',
    prefix: '#',
    value: 101,
    suffix: '',
    caption: 'Institute Rank across DSATM',
    link: 'https://www.geeksforgeeks.org',
  },
  {
    platform: 'LeetCode',
    prefix: '',
    value: 200,
    suffix: '+',
    caption: 'Data Structures & Algorithms Solved',
    link: 'https://leetcode.com',
  },
] as const;

export default function Achievements() {
  const reduceMotion = useReducedMotion();

  return (
    <section
      id="experience"
      className="border-t border-line bg-canvas px-6 py-24 md:py-32 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left Sticky Column: Narrative Anchor + Typographic Stats */}
          <motion.div
            initial={reduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={staggerContainer}
            className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start"
          >
            <motion.span variants={fadeUp} transition={transitionBase} className="editorial-kicker">
              03 // Experience &amp; Milestones
            </motion.span>
            <motion.h2
              variants={fadeUp}
              transition={transitionBase}
              className="mt-4 font-heading text-3xl font-bold tracking-tight-heading text-fg sm:text-5xl"
            >
              Proven in production, research, and competition.
            </motion.h2>
            <motion.p
              variants={fadeUp}
              transition={transitionBase}
              className="mt-5 max-w-md text-sm leading-relaxed text-fg-muted sm:text-base"
            >
              From retained software engineering internship delivery on Project Arohan to
              patent-accepted surveillance research and algorithmic problem solving.
            </motion.p>

            {/* Pure Typographic Coding Stats (No card wrappers) */}
            <div className="mt-12 grid grid-cols-2 gap-8 border-t border-line pt-8">
              {CODING_STATS.map((stat) => (
                <TypographicStat key={stat.platform} stat={stat} />
              ))}
            </div>
          </motion.div>

          {/* Right Column: Vertical Chronological Timeline Spine */}
          <div className="lg:col-span-7">
            <ol className="relative space-y-12 border-l border-line pl-7 sm:pl-10">
              {TIMELINE_ITEMS.map((item, idx) => (
                <motion.li
                  key={item.title}
                  initial={reduceMotion ? false : { opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={VIEWPORT_ONCE}
                  transition={{ duration: 0.55, delay: idx * 0.05, ease: EASE_EDITORIAL }}
                  className="relative"
                >
                  {/* Timeline Node */}
                  <span
                    className={`absolute -left-[34px] top-1.5 h-3 w-3 rounded-full border border-canvas sm:-left-[46px] ${
                      idx === 0
                        ? 'bg-accent shadow-[0_0_14px_rgba(180,197,186,0.75)]'
                        : 'bg-elevated ring-1 ring-accent/60'
                    }`}
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] tracking-[0.14em] text-accent">
                      {item.tag}
                    </span>
                    <span className="font-mono text-[11px] text-fg-muted">
                      {item.meta}
                    </span>
                  </div>

                  <h3 className="mt-2 font-heading text-xl font-bold tracking-tight text-fg sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-fg-muted">
                    {item.description}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {item.highlights.map((h) => (
                      <span key={h} className="editorial-chip">
                        {h}
                      </span>
                    ))}
                  </div>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}

function TypographicStat({ stat }: { stat: (typeof CODING_STATS)[number] }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const count = useCountUp({
    end: stat.value,
    enabled: inView,
    duration: 1.25,
  });

  return (
    <a
      ref={ref}
      href={stat.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
    >
      <div className="flex items-center gap-1.5 font-mono text-xs text-fg-muted group-hover:text-accent">
        <span>{stat.platform}</span>
        <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </div>
      <p className="mt-1 font-heading text-4xl font-bold tracking-tight text-fg tabular-nums sm:text-5xl">
        {stat.prefix}
        {count}
        <span className="text-accent">{stat.suffix}</span>
      </p>
      <p className="mt-1 text-xs text-fg-muted">{stat.caption}</p>
    </a>
  );
}

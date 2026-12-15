import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { EASE_EDITORIAL, VIEWPORT_ONCE, fadeUp, staggerContainer, transitionBase } from '@/lib/motion';

const CAPABILITIES = [
  {
    index: '01',
    title: 'Languages',
    summary: 'Core systems, backend, and web languages',
    items: ['Python', 'Java', 'TypeScript', 'JavaScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    index: '02',
    title: 'AI / ML & Agentic AI',
    summary: 'Computer vision, LLM pipelines, and autonomous tooling',
    items: [
      'Machine Learning',
      'Deep Learning',
      'Computer Vision',
      'OpenCV',
      'Scikit-learn',
      'NumPy',
      'Pandas',
      'LLMs',
      'RAG',
      'AI Agents',
      'Agentic AI',
      'Prompt Engineering',
      'Google Gemini',
      'Groq AI',
    ],
  },
  {
    index: '03',
    title: 'Backend Engineering',
    summary: 'High-integrity APIs, queues, and relational persistence',
    items: [
      'Spring Boot',
      'FastAPI',
      'REST APIs',
      'JPA / Hibernate',
      'PostgreSQL',
      'MySQL',
      'Redis',
      'Celery',
      'JWT Authentication',
    ],
  },
  {
    index: '04',
    title: 'Frontend Engineering',
    summary: 'Responsive interactive web and mobile interfaces',
    items: ['React', 'React Native', 'Tailwind CSS', 'Framer Motion', 'Accessibility'],
  },
  {
    index: '05',
    title: 'Infrastructure & Tools',
    summary: 'Containerization, version control, and service integration',
    items: ['Docker', 'Git', 'GitHub', 'Postman', 'Linux', 'VS Code', 'Twilio'],
  },
] as const;

export default function Skills() {
  const reduceMotion = useReducedMotion();
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  return (
    <section
      id="skills"
      className="border-t border-line bg-surface/35 px-6 py-24 md:py-32 lg:px-10"
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerContainer}
          className="mb-14 flex flex-col justify-between gap-6 border-b border-line pb-8 md:flex-row md:items-end"
        >
          <div>
            <motion.span variants={fadeUp} transition={transitionBase} className="editorial-kicker">
              04 // Technical Capabilities
            </motion.span>
            <motion.h2
              variants={fadeUp}
              transition={transitionBase}
              className="mt-4 font-heading text-3xl font-bold tracking-tight-heading text-fg sm:text-5xl"
            >
              Engineering Matrix
            </motion.h2>
          </div>
          <motion.p
            variants={fadeUp}
            transition={transitionBase}
            className="max-w-md text-sm text-fg-muted"
          >
            Full-spectrum stack across vision models, agent orchestration, Java/Python
            backends, and responsive frontends.
          </motion.p>
        </motion.div>

        {/* Interactive Full-Width Capability Bands */}
        <div
          onMouseLeave={() => setHoveredIdx(null)}
          className="divide-y divide-line border-b border-line"
        >
          {CAPABILITIES.map((band, idx) => {
            const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;
            return (
              <motion.div
                key={band.index}
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT_ONCE}
                transition={{ duration: 0.45, delay: idx * 0.04, ease: EASE_EDITORIAL }}
                onMouseEnter={() => setHoveredIdx(idx)}
                className={`grid grid-cols-1 gap-6 py-8 transition-all duration-300 lg:grid-cols-12 lg:items-center lg:px-4 ${hoveredIdx === idx ? 'bg-elevated/60' : ''
                  } ${isDimmed ? 'opacity-45' : 'opacity-100'}`}
              >
                <div className="flex items-baseline gap-4 lg:col-span-4">
                  <span className="font-mono text-xs text-accent">{band.index}</span>
                  <div>
                    <h3 className="font-heading text-2xl font-bold tracking-tight text-fg">
                      {band.title}
                    </h3>
                    <p className="mt-1 text-xs text-fg-muted">{band.summary}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 lg:col-span-8 lg:justify-end">
                  {band.items.map((item) => (
                    <span key={item} className="editorial-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

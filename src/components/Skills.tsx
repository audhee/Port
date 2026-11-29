import { motion, useReducedMotion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import {
  Settings2,
  Server,
  Bot,
  Brain,
  Layout,
  Wrench,
} from 'lucide-react';
import {
  EASE_PREMIUM,
  VIEWPORT_ONCE,
  fadeUp,
  fadeUpScale,
  staggerContainer,
  transitionBase,
} from '@/lib/motion';

type SkillCategory = {
  index: string;
  title: string;
  icon: LucideIcon;
  description: string;
  skills: string[];
};

const CATEGORIES: SkillCategory[] = [
  {
    index: '01',
    title: 'Software engineering',
    icon: Settings2,
    description: 'Core programming fundamentals and engineering practices.',
    skills: ['Java', 'Python', 'Data structures & algorithms', 'OOP', 'Git', 'GitHub', 'Docker'],
  },
  {
    index: '02',
    title: 'Backend development',
    icon: Server,
    description: 'Building REST APIs and backend services with Java and Python.',
    skills: ['Spring Boot', 'FastAPI', 'REST APIs', 'JPA / Hibernate', 'SQL', 'MySQL', 'PostgreSQL', 'API integration', 'JWT authentication'],
  },
  {
    index: '03',
    title: 'AI / ML',
    icon: Bot,
    description: 'Machine learning, deep learning, and computer vision applications.',
    skills: ['Machine learning', 'Deep learning', 'Computer vision', 'OpenCV', 'Scikit-learn', 'NumPy', 'Pandas'],
  },
  {
    index: '04',
    title: 'GenAI / automation',
    icon: Brain,
    description: 'Large language models, RAG systems, and AI automation workflows.',
    skills: ['LLMs', 'RAG', 'AI agents', 'Agentic AI', 'AI automation', 'Prompt engineering'],
  },
  {
    index: '05',
    title: 'Frontend development',
    icon: Layout,
    description: 'Modern web applications with React and core web technologies.',
    skills: ['React', 'JavaScript', 'HTML', 'CSS'],
  },
  {
    index: '06',
    title: 'Tools & deployment',
    icon: Wrench,
    description: 'Development tools, version control, and deployment infrastructure.',
    skills: ['Git', 'GitHub', 'Docker', 'Postman', 'Linux', 'VS Code'],
  },
];

export default function Skills() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="skills" className="relative overflow-hidden bg-canvas px-6 py-24 md:px-10 md:py-32">
      <div className="relative z-10 mx-auto max-w-[1280px]">
        <motion.div
          className="mb-16 md:mb-20"
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerContainer}
        >
          <motion.span className="kicker" variants={fadeUp} transition={transitionBase}>
            <span className="kicker-dot" />
            Usually on the same product
          </motion.span>
          <motion.h2
            className="mt-4 max-w-3xl font-light text-xl tracking-tight text-fg md:text-display"
            variants={fadeUp}
            transition={transitionBase}
          >
            From the first model to the last API call.
          </motion.h2>
          <motion.p
            className="mt-4 max-w-2xl text-base text-fg-muted"
            variants={fadeUp}
            transition={transitionBase}
          >
            Tools and technologies I use to build intelligent, production-ready systems.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3"
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerContainer}
        >
          {CATEGORIES.map((category) => (
            <SkillCard key={category.title} category={category} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function SkillCard({ category }: { category: SkillCategory }) {
  const Icon = category.icon;

  return (
    <motion.article
      variants={fadeUpScale}
      transition={{ duration: 0.5, ease: EASE_PREMIUM }}
      className="card group relative flex flex-col p-6"
    >
      <div className="mb-5 flex items-start gap-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-line text-accent-light">
          <Icon className="h-5 w-5" strokeWidth={1.5} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs text-fg-muted">{category.index}</p>
          <h3 className="mt-1 text-lg font-normal tracking-tight text-fg">{category.title}</h3>
          <p className="mt-2 text-sm text-fg-muted">{category.description}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {category.skills.map((skill) => (
          <span key={skill} className="chip">
            {skill}
          </span>
        ))}
      </div>
    </motion.article>
  );
}

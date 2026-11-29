import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import {
  Trophy,
  Star,
  FlaskConical,
  FileText,
  ShieldCheck,
  Code2,
  Target,
  ExternalLink,
} from 'lucide-react';
import { useCountUp } from '@/hooks/useCountUp';
import {
  EASE_PREMIUM,
  VIEWPORT_ONCE,
  fadeUp,
  fadeUpScale,
  staggerContainer,
  transitionBase,
  staggerFast,
} from '@/lib/motion';

type AchievementCategory = 'Publication' | 'Patent' | 'Award' | 'Program' | 'Competition';

type Achievement = {
  title: string;
  description: string;
  icon: LucideIcon;
  featured: boolean;
  category: AchievementCategory;
};

const ACHIEVEMENTS: Achievement[] = [
  {
    title: '1st place — The Bug Hunt (C, Python, Java debugging)',
    description:
      'Secured 1st place in The Bug Hunt, a competitive debugging challenge involving Python, Java, and C.',
    icon: Trophy,
    featured: false,
    category: 'Competition',
  },
  {
    title: 'Best performing intern',
    description:
      'Recognized as the Best Performing Intern and retained with a paid internship offer based on performance.',
    icon: Star,
    featured: false,
    category: 'Award',
  },
  {
    title: 'Maker Space program',
    description:
      'Selected for an institution-backed R&D program supporting innovation, ideation, and project development.',
    icon: FlaskConical,
    featured: false,
    category: 'Program',
  },
  {
    title: 'Research publication',
    description:
      'Published the research paper "Transforming Public Administration Through Smart Civic Engagement in the Digital Age."',
    icon: FileText,
    featured: true,
    category: 'Publication',
  },
  {
    title: 'Patent application accepted — real-time AI-based surveillance system',
    description:
      'Loitering and unattended object detection using detector-tracker fusion and dwell-time analysis.',
    icon: ShieldCheck,
    featured: true,
    category: 'Patent',
  },
];

type CodingProfile = {
  platform: string;
  description: string;
  icon: LucideIcon;
  link: string;
  prefix: string;
  value: number;
  suffix: string;
};

const CODING_PROFILES: CodingProfile[] = [
  {
    platform: 'GeeksforGeeks',
    prefix: 'Institute rank #',
    value: 101,
    suffix: '',
    description: 'Ranked #101 among students across the institute.',
    icon: Code2,
    link: 'https://www.geeksforgeeks.org',
  },
  {
    platform: 'LeetCode',
    prefix: '',
    value: 200,
    suffix: '+ problems solved',
    description: 'Solved 200+ problems across data structures and algorithms.',
    icon: Target,
    link: 'https://leetcode.com',
  },
];

export default function Achievements() {
  const reduceMotion = useReducedMotion();
  const featured = ACHIEVEMENTS.filter((a) => a.featured);
  const standard = ACHIEVEMENTS.filter((a) => !a.featured);

  return (
    <section id="achievements" className="relative bg-canvas px-6 py-16 md:px-10 md:py-20">
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mb-8 md:mb-10"
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerContainer}
        >
          <motion.span className="kicker" variants={fadeUp} transition={transitionBase}>
            <span className="kicker-dot" />
            Proof of work
          </motion.span>
          <motion.h2
            className="mt-4 font-light text-xl tracking-tight text-fg md:text-display"
            variants={fadeUp}
            transition={transitionBase}
          >
            Achievements
          </motion.h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 gap-4 md:grid-cols-6 md:gap-5"
          initial={reduceMotion ? false : 'hidden'}
          whileInView="visible"
          viewport={VIEWPORT_ONCE}
          variants={staggerFast}
        >
          {featured.map((a) => (
            <AchievementCard key={a.title} achievement={a} featured />
          ))}
          {standard.map((a) => (
            <AchievementCard key={a.title} achievement={a} />
          ))}
        </motion.div>

        <div className="mt-12 md:mt-16">
          <motion.h3
            className="font-light text-lg tracking-tight text-fg md:text-xl"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={transitionBase}
          >
            Coding profiles
          </motion.h3>
          <motion.div
            className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2"
            initial={reduceMotion ? false : 'hidden'}
            whileInView="visible"
            viewport={VIEWPORT_ONCE}
            variants={staggerFast}
          >
            {CODING_PROFILES.map((p) => (
              <CodingProfileCard key={p.platform} profile={p} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function AchievementCard({
  achievement,
  featured = false,
}: {
  achievement: Achievement;
  featured?: boolean;
}) {
  const Icon = achievement.icon;

  return (
    <motion.article
      variants={fadeUpScale}
      transition={{ duration: 0.65, ease: EASE_PREMIUM }}
      className={`card group relative flex flex-col p-6 md:p-7 ${
        featured ? 'col-span-1 md:col-span-3' : 'col-span-1 md:col-span-2'
      }`}
    >
      <div className="relative">
        <span className="mb-3 inline-block text-xs text-accent-text">{achievement.category}</span>

        <div className="flex h-12 w-12 items-center justify-center rounded-md border border-line text-accent-light">
          <Icon className="h-6 w-6" />
        </div>

        <h3 className={`mt-5 font-normal tracking-tight text-fg ${featured ? 'text-lg' : 'text-base'}`}>
          {achievement.title}
        </h3>

        <p className="mt-2.5 text-sm text-fg-muted">{achievement.description}</p>
      </div>
    </motion.article>
  );
}

function CodingProfileCard({ profile }: { profile: CodingProfile }) {
  const Icon = profile.icon;
  const ref = useRef<HTMLAnchorElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const count = useCountUp({
    end: profile.value,
    enabled: inView,
    duration: 1.35,
  });

  return (
    <motion.a
      ref={ref}
      href={profile.link}
      target="_blank"
      rel="noopener noreferrer"
      variants={fadeUpScale}
      transition={{ duration: 0.65, ease: EASE_PREMIUM }}
      className="card group relative flex items-center gap-5 p-6 focus-visible:shadow-focus md:p-7"
    >
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md border border-line text-accent-light">
        <Icon className="h-6 w-6" />
      </div>

      <div className="flex-1">
        <div className="flex items-center gap-2">
          <h4 className="text-lg font-normal tracking-tight text-fg">{profile.platform}</h4>
          <ExternalLink className="h-4 w-4 text-fg-muted transition-colors duration-300 group-hover:text-accent-light" />
        </div>
        <p className="mt-1 text-base text-accent-text tabular-nums">
          {profile.prefix}
          {count}
          {profile.suffix}
        </p>
        <p className="mt-1.5 text-sm text-fg-muted">{profile.description}</p>
      </div>
    </motion.a>
  );
}

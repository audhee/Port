import { useRef } from 'react';
import { GraduationCap, Briefcase, MapPin } from 'lucide-react';

const FACTS = [
  {
    label: 'AI/ML student',
    detail: 'DSATM · Final year',
    icon: GraduationCap,
  },
  {
    label: 'SWE intern @ Hasprana Healthcare',
    detail: 'Software engineering',
    icon: Briefcase,
  },
  {
    label: 'Bengaluru / Davanagere',
    detail: 'Based between both',
    icon: MapPin,
  },
] as const;

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-canvas px-6 py-24 md:px-10 md:py-32"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col justify-center lg:col-span-7">
            <span className="kicker">
              <span className="kicker-dot" />
              About me
            </span>
            <h2 className="mt-4 font-light text-xl tracking-tight text-fg md:text-display">
              Who I am
            </h2>

            <p className="mt-8 max-w-xl text-lg text-fg-muted">
              I'm <span className="text-fg">Dheeraj</span> — a final-year AI &amp; ML student at{' '}
              <span className="text-fg">DSATM</span>, currently interning as a software engineer at{' '}
              <span className="text-accent-text">Hasprana Healthcare</span>. Based between Bengaluru
              and Davanagere, I'm building across AI/ML, backend systems, and automation — with a
              growing focus on shipping intelligent, real-world applications.
            </p>

            <ul className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              {FACTS.map((fact) => {
                const Icon = fact.icon;
                return (
                  <li key={fact.label}>
                    <div className="flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line text-accent-light">
                        <Icon className="h-3.5 w-3.5" strokeWidth={2} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm text-fg">{fact.label}</span>
                        <span className="block text-xs text-fg-muted">{fact.detail}</span>
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-10 flex items-center gap-3 border-t border-line pt-8">
              <span className="kicker-dot" />
              <p className="text-sm text-fg-muted">
                Open to building useful software and AI products
              </p>
            </div>
          </div>

          <div className="relative flex items-center justify-center lg:col-span-5 lg:justify-end">
            <div className="relative w-full max-w-[430px]">
              <img
                src="/about-bg.jpg"
                alt="Dheeraj — AI/ML student and software engineer"
                className="portrait-dither h-[440px] w-full object-cover object-[50%_32%] sm:h-[500px] lg:h-[560px]"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

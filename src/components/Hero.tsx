import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import TechMarquee from '@/components/TechMarquee';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.55, 0.95], [1, 0.9, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.95], [0, -48]);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-canvas pt-28 pb-16 md:pt-32 md:pb-24"
    >
      <motion.div
        className="relative z-10"
        style={reduceMotion ? undefined : { opacity: heroOpacity, y: heroY }}
      >
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-12 lg:gap-8 lg:px-10">
          <div className="relative lg:col-span-6">
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/15 blur-3xl"
              aria-hidden
            />
            <img
              src="/about-bg.jpg"
              alt="Dheeraj"
              className="portrait-dither relative mx-auto h-[52vh] w-full max-w-xl object-cover object-[50%_22%] sm:h-[62vh] lg:h-[72vh]"
            />
          </div>

          <div className="lg:col-span-6 lg:pl-6">
            <p className="kicker">
              <span className="kicker-dot" aria-hidden />
              Bengaluru / Davanagere
            </p>
            <h1 className=" text-balance font-light text-xl leading-[1.15] tracking-tight text-fg md:text-display">
              Building intelligent systems that solve real-world problems.
            </h1>
            <p className="mt-6 max-w-lg text-base text-fg-muted">
              I'm Dheeraj, an AI/ML engineering student focused on software,
              automation, and agents that create practical impact.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-5">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  });
                  window.history.pushState(null, '', '#contact');
                }}
                className="btn btn-primary"
              >
                Let's talk
              </a>
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('work')?.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start',
                  });
                  window.history.pushState(null, '', '#work');
                }}
                className="btn-text"
              >
                See the work
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>

        <div className="w-full">
          <TechMarquee />
        </div>
      </motion.div>
    </section>
  );
}

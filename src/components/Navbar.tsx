import { useEffect, useId, useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import { Download, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { index: '01', label: 'Work', href: '#work' },
  { index: '02', label: 'About', href: '#about' },
  { index: '03', label: 'Experience', href: '#experience' },
  { index: '04', label: 'Skills', href: '#skills' },
  { index: '05', label: 'Contact', href: '#contact' },
] as const;

function scrollToSection(href: string) {
  const id = href.replace('#', '');
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  window.history.pushState(null, '', href);
}

export default function Navbar({ onOpenResume }: { onOpenResume: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState('');
  const menuId = useId();
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((link) => link.href.slice(1));

    const update = () => {
      setScrolled(window.scrollY > 24);
      const marker = 140;
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top <= marker) {
          current = `#${id}`;
        }
      }
      setActiveHref(current);
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-300 ${scrolled || mobileOpen
          ? 'border-line bg-canvas/95'
          : 'border-transparent bg-canvas'
        }`}
    >
      <nav
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:h-[4.5rem] lg:px-10"
        aria-label="Primary navigation"
      >
        {/* Studio Monogram */}
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
            window.history.pushState(null, '', window.location.pathname);
          }}
          className="group inline-flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label="Dheeraj A U — Back to top"
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-line bg-surface font-heading text-[11px] font-semibold tracking-wider text-accent transition-colors duration-200 group-hover:border-accent group-hover:bg-elevated">
            DAU
          </span>
          <span className="hidden font-heading text-sm font-medium tracking-tight text-fg sm:inline">
            Dheeraj A U
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-7 md:flex">
          <ul className="flex items-center gap-6">
            {NAV_LINKS.map((link) => {
              const isActive = activeHref === link.href;
              return (
                <li key={link.label}>
                  <a
                    href={link.href}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className={`group inline-flex items-baseline gap-1.5 text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${isActive ? 'font-medium text-fg' : 'text-fg-muted hover:text-fg'
                      }`}
                  >
                    <span
                      className={`font-mono text-[10px] transition-colors ${isActive ? 'text-accent' : 'text-accent-secondary/60 group-hover:text-accent'
                        }`}
                    >
                      {link.index}
                    </span>
                    <span
                      className={
                        isActive ? 'underline decoration-accent decoration-1 underline-offset-8' : ''
                      }
                    >
                      {link.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider text-fg transition-colors duration-200 hover:border-accent hover:bg-elevated hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Download className="h-3 w-3" aria-hidden="true" />
            Resume
          </button>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-surface text-fg transition-colors hover:border-accent md:hidden"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls={menuId}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id={menuId}
          className="border-t border-line bg-canvas px-6 py-8 md:hidden"
        >
          <ul className="flex flex-col gap-5">
            {NAV_LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileOpen(false);
                    scrollToSection(link.href);
                  }}
                  className="flex items-baseline justify-between border-b border-line pb-3 font-heading text-2xl font-medium text-fg transition-colors hover:text-accent"
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-xs text-accent-secondary">
                    {link.index}
                  </span>
                </a>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenResume();
            }}
            className="studio-btn-primary mt-8 w-full"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download Resume
          </button>
        </div>
      )}

      {/* Subtle Top Scroll Progress */}
      {!reduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX }}
          className="h-[1px] w-full origin-left bg-accent/70"
        />
      )}
    </header>
  );
}

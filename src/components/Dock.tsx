import { useEffect, useState } from 'react';
import { Sun, Moon, ArrowUp } from 'lucide-react';

const DOCK_LINKS = [
  { label: 'Work', href: '#work' },
  { label: 'Proof', href: '#achievements' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
] as const;

export default function Dock() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [activeHref, setActiveHref] = useState('');

  useEffect(() => {
    const currentTheme =
      (document.documentElement.getAttribute('data-theme') as 'dark' | 'light') || 'dark';
    setTheme(currentTheme);

    const updateActive = () => {
      const sectionIds = DOCK_LINKS.map((l) => l.href.slice(1));
      let current = '';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) {
          current = `#${id}`;
        }
      }
      setActiveHref(current);
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    return () => window.removeEventListener('scroll', updateActive);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  const scrollToHash = (href: string) => {
    const id = href.replace('#', '');
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.pushState(null, '', href);
  };

  return (
    <nav
      aria-label="Dock navigation"
      className="floating-dock hidden sm:inline-flex"
      role="navigation"
    >
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            window.history.pushState(null, '', window.location.pathname);
          }}
          className="dock-item"
          aria-label="Scroll to top"
          title="Scroll to top"
        >
          <ArrowUp className="h-3.5 w-3.5" />
        </button>

        <span className="mx-1 h-3 w-px bg-line" aria-hidden="true" />

        <ul className="flex items-center gap-1">
          {DOCK_LINKS.map((link) => {
            const isActive = activeHref === link.href;
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToHash(link.href);
                  }}
                  className={`dock-item${isActive ? ' dock-item--active' : ''}`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        <span className="mx-1 h-3 w-px bg-line" aria-hidden="true" />

        <div className="flex items-center gap-2 px-2 text-xs text-fg-muted">
          <span className="h-2 w-2 rounded-full bg-accent dock-pulse-ring" aria-hidden="true" />
          <span className="hidden md:inline">Open to work</span>
        </div>

        <button
          type="button"
          onClick={toggleTheme}
          className="dock-item"
          aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? (
            <Sun className="h-3.5 w-3.5 text-accent-light" />
          ) : (
            <Moon className="h-3.5 w-3.5 text-accent-text" />
          )}
        </button>
      </div>
    </nav>
  );
}

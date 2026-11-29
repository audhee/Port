import { useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Github, Linkedin, Instagram, Mail, ArrowRight, Check } from 'lucide-react';

type SocialLink = {
  label: string;
  href: string;
  icon: LucideIcon;
};

const SOCIALS: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/audhee', icon: Github },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/dheeraj-a-u-05bbba334/',
    icon: Linkedin,
  },
  { label: 'Instagram', href: 'https://instagram.com/dheeraj_a_u/', icon: Instagram },
];

const EMAIL = 'audheeraj875@gmail.com';

export default function Contact() {
  const [inquiry, setInquiry] = useState('');
  const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = inquiry.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setFormStatus('error');
      setStatusMessage('Please enter a valid email address.');
      return;
    }

    setFormStatus('loading');
    setTimeout(() => {
      setFormStatus('success');
      setStatusMessage("Message sent. I will get back to you shortly.");
      setInquiry('');
    }, 600);
  };

  return (
    <section id="contact" className="relative bg-canvas px-6 pt-24 pb-16 md:px-10 md:pt-32">
      <div className="mx-auto max-w-6xl">
        <div className="h-px w-full bg-line" />
      </div>

      <div className="mx-auto max-w-4xl pt-20 md:pt-28">
        <div className="text-center">
          <span className="kicker">
            <span className="kicker-dot" />
            Contact
          </span>
          <h2 className="mt-5 font-light text-xl tracking-tight text-fg text-balance md:text-display">
            Let's build something useful.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-fg-muted text-balance">
            Have an idea, project, or workflow that could be improved with software or AI? I'd love
            to hear about it.
          </p>
        </div>

        {/* Interactive input field (Inputs: 1 detected) */}
        <form onSubmit={handleSubmit} className="mx-auto mt-10 max-w-md">
          <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center">
            <label htmlFor="inquiry-input" className="sr-only">
              Your email address
            </label>
            <input
              id="inquiry-input"
              type="email"
              required
              value={inquiry}
              onChange={(e) => {
                setInquiry(e.target.value);
                if (formStatus !== 'idle') setFormStatus('idle');
              }}
              placeholder="Enter your email to connect..."
              aria-describedby="inquiry-status"
              aria-invalid={formStatus === 'error'}
              disabled={formStatus === 'loading'}
              className="input-field flex-1"
            />
            <button
              type="submit"
              disabled={formStatus === 'loading'}
              className="btn btn-primary whitespace-nowrap"
              aria-label="Send inquiry"
            >
              {formStatus === 'loading' ? (
                'Sending...'
              ) : formStatus === 'success' ? (
                <>
                  Sent
                  <Check className="h-4 w-4" />
                </>
              ) : (
                <>
                  Connect
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
          {statusMessage && (
            <p
              id="inquiry-status"
              role="status"
              aria-live="polite"
              className={`mt-3 text-center text-xs ${
                formStatus === 'error' ? 'text-accent-text' : 'text-fg-muted'
              }`}
            >
              {statusMessage}
            </p>
          )}
        </form>

        <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
          {SOCIALS.map((s) => (
            <ContactIconLink key={s.label} social={s} />
          ))}
          <ContactIconLink
            social={{
              label: 'Email',
              href: `mailto:${EMAIL}`,
              icon: Mail,
            }}
          />
        </div>
      </div>

      <footer className="mx-auto mt-24 max-w-6xl md:mt-32">
        <div className="h-px w-full bg-line" />
        <div className="flex flex-col items-center gap-8 pt-12 pb-10 md:pt-16">
          <div className="text-center">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                window.history.pushState(null, '', window.location.pathname);
              }}
              className="text-lg font-normal tracking-tight text-fg transition-colors duration-300 hover:text-accent-light"
            >
              Dheeraj
            </a>
            <p className="mt-2 text-sm text-fg-muted">
              AI/ML engineering student · Builder · Problem solver
            </p>
          </div>

          <div className="flex items-center gap-5">
            {SOCIALS.map((s) => {
              const Icon = s.icon;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="text-fg-muted transition-colors duration-300 hover:text-accent-light focus-visible:shadow-focus rounded-xl"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>

          <p className="text-center text-xs text-fg-muted">
            © 2026 Dheeraj. Built with curiosity and code.
          </p>
        </div>
      </footer>
    </section>
  );
}

function ContactIconLink({ social }: { social: SocialLink }) {
  const Icon = social.icon;
  const isExternal = !social.href.startsWith('mailto:');

  return (
    <a
      href={social.href}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="group inline-flex items-center gap-2.5 rounded-xl border border-line px-5 py-2.5 text-sm text-fg-muted transition-colors duration-300 hover:border-accent-text hover:text-fg focus-visible:shadow-focus"
    >
      <Icon className="h-4 w-4" />
      {social.label}
    </a>
  );
}

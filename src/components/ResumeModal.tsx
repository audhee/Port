import { useEffect } from 'react';
import { Printer, X, ExternalLink } from 'lucide-react';

export default function ResumeModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!open) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-canvas/85 p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-md border border-line bg-surface"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Action Bar */}
        <div className="flex items-center justify-between border-b border-line bg-elevated px-6 py-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
              Curriculum Vitae
            </p>
            <h2
              id="resume-modal-title"
              className="font-heading text-lg font-semibold text-fg"
            >
              Dheeraj A U — Resume
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.print()}
              className="editorial-btn-primary !px-3.5 !py-2 !text-xs"
            >
              <Printer className="h-3.5 w-3.5" aria-hidden="true" />
              Print / Save PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume"
              className="inline-flex h-8 w-8 items-center justify-center rounded border border-line bg-surface text-fg-muted transition-colors hover:border-accent hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Printable Sheet */}
        <div
          id="resume-print-sheet"
          className="overflow-y-auto p-6 text-sm leading-relaxed text-fg sm:p-8"
        >
          <header className="border-b border-line pb-5">
            <h3 className="font-heading text-2xl font-bold tracking-tight">
              Dheeraj A U
            </h3>
            <p className="mt-1 text-fg-muted">
              AI/ML Engineering Student &amp; Software Developer · Bengaluru / Davanagere
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 font-mono text-xs text-fg-muted">
              <span>audheeraj875@gmail.com</span>
              <a
                href="https://github.com/audhee"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline decoration-line underline-offset-4 hover:text-accent"
              >
                github.com/audhee
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href="https://www.linkedin.com/in/dheeraj-a-u-05bbba334/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline decoration-line underline-offset-4 hover:text-accent"
              >
                linkedin.com/in/dheeraj-a-u-05bbba334
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>
          </header>

          <div className="mt-6 space-y-6">
            <section>
              <h4 className="font-mono text-xs uppercase tracking-wider text-accent">
                Education
              </h4>
              <p className="mt-2 font-medium">
                Dayananda Sagar Academy of Technology and Management (DSATM)
              </p>
              <p className="text-xs text-fg-muted">
                B.E. in Artificial Intelligence &amp; Machine Learning · Final Year
              </p>
            </section>

            <section>
              <h4 className="font-mono text-xs uppercase tracking-wider text-accent">
                Experience
              </h4>
              <div className="mt-2">
                <p className="font-medium">
                  Software Engineering Intern — Hasprana Healthcare (Arohan)
                </p>
                <p className="mt-1 text-xs text-fg-muted">
                  Built software and AI-assisted emergency response systems; recognized as Best
                  Performing Intern and retained with a paid internship offer.
                </p>
              </div>
            </section>

            <section>
              <h4 className="font-mono text-xs uppercase tracking-wider text-accent">
                Selected Engineering Systems
              </h4>
              <ul className="mt-2 space-y-2.5 text-xs text-fg-muted">
                <li>
                  <strong className="text-fg">SENTINEL AI:</strong> Real-time AI-based surveillance
                  system for loitering and unattended object detection using detector-tracker fusion
                  and dwell-time analysis (Patent application accepted).
                </li>
                <li>
                  <strong className="text-fg">Signalburn (Arohan):</strong> Emergency-care mobile
                  app with SOS triggers, emergency-contact alerts, location sharing, and AI voice
                  guidance (React Native, TypeScript, FastAPI, Gemini, Twilio, PostgreSQL, Redis).
                </li>
                <li>
                  <strong className="text-fg">Smart Expense Tracker:</strong> Full-stack finance
                  cockpit with income/expense tracking and AI recommendations (Java, Spring Boot,
                  Spring Data JPA, MySQL, Groq AI).
                </li>
                <li>
                  <strong className="text-fg">Hospital Management System:</strong> Structured
                  clinical operations and patient management system built with Python.
                </li>
                <li>
                  <strong className="text-fg">IntelliMed &amp; PG Decoded:</strong> Longitudinal
                  health OCR/trend analysis platform and full-stack business workflow system.
                </li>
              </ul>
            </section>

            <section>
              <h4 className="font-mono text-xs uppercase tracking-wider text-accent">
                Research, Patent &amp; Achievements
              </h4>
              <ul className="mt-2 space-y-1.5 text-xs text-fg-muted">
                <li>
                  • Patent Application Accepted — Real-Time AI-Based Surveillance System
                </li>
                <li>
                  • Research Publication — &ldquo;Transforming Public Administration Through Smart
                  Civic Engagement in the Digital Age&rdquo;
                </li>
                <li>
                  • 1st Place — The Bug Hunt (C, Python, Java competitive debugging)
                </li>
                <li>• Selected for Maker Space R&amp;D Program</li>
                <li>
                  • Coding Profiles: GeeksforGeeks Institute Rank #101 · LeetCode 200+ Problems
                  Solved
                </li>
              </ul>
            </section>

            <section>
              <h4 className="font-mono text-xs uppercase tracking-wider text-accent">
                Technical Capabilities
              </h4>
              <p className="mt-2 text-xs text-fg-muted">
                <strong className="text-fg">Languages:</strong> Python, Java, TypeScript,
                JavaScript, SQL, HTML, CSS
                <br />
                <strong className="text-fg">AI/ML &amp; Agentic AI:</strong> Machine Learning,
                Deep Learning, Computer Vision, OpenCV, Scikit-learn, NumPy, Pandas, LLMs, RAG, AI
                Agents, Google Gemini, Groq AI
                <br />
                <strong className="text-fg">Backend &amp; Frontend:</strong> Spring Boot, FastAPI,
                REST APIs, JPA/Hibernate, PostgreSQL, MySQL, Redis, Celery, React, React Native
                <br />
                <strong className="text-fg">Infrastructure &amp; Tools:</strong> Docker, Git,
                GitHub, Postman, Linux, VS Code, Twilio
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

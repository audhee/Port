import { motion, useReducedMotion } from 'framer-motion';

/**
 * Art-directed interactive project visuals built with atmospheric lighting,
 * architectural framing, and authentic engineering motifs (no fabricated UI screenshots).
 */

export function SentinelArtwork() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative h-full min-h-[340px] w-full overflow-hidden rounded-lg border border-line bg-canvas sm:min-h-[420px]">
      {/* Volumetric studio lighting */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 60% at 38% 42%, rgba(180, 197, 186, 0.16), rgba(27, 36, 30, 0.5) 52%, rgba(14, 18, 15, 0.96) 88%)',
        }}
        aria-hidden="true"
      />

      {/* Concentric optical lens rings */}
      <svg
        viewBox="0 0 640 420"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
        aria-hidden="true"
      >
        <circle cx="280" cy="200" r="165" fill="none" stroke="#29352D" strokeWidth="1" />
        <circle
          cx="280"
          cy="200"
          r="118"
          fill="none"
          stroke="#899C91"
          strokeOpacity="0.35"
          strokeDasharray="4 6"
        />
        <circle cx="280" cy="200" r="68" fill="none" stroke="#B4C5BA" strokeOpacity="0.28" />
        <line x1="60" y1="200" x2="580" y2="200" stroke="#29352D" strokeWidth="1" />
        <line x1="280" y1="24" x2="280" y2="396" stroke="#29352D" strokeWidth="1" />
        {/* Perspective spatial floor lines */}
        <path d="M 40 370 L 210 250 L 350 250 L 560 370" fill="none" stroke="#29352D" />
        <path d="M 110 370 L 240 250" fill="none" stroke="#29352D" />
        <path d="M 460 370 L 320 250" fill="none" stroke="#29352D" />
      </svg>

      {/* Moving optical tracking reticle */}
      <motion.div
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, 32, -16, 0],
                y: [0, -14, 12, 0],
              }
        }
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="relative z-10 mx-auto mt-20 flex h-36 w-52 flex-col justify-between border border-accent/70 bg-elevated/40 p-3 backdrop-blur-[2px] sm:mt-24"
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-accent">
          <span>OPTICAL_FUSION</span>
          <span>ID:04</span>
        </div>
        <div className="flex items-center justify-center">
          <span className="h-2.5 w-2.5 rounded-full bg-accent shadow-[0_0_16px_rgba(180,197,186,0.9)]" />
        </div>
        <div className="flex items-center justify-between font-mono text-[10px] text-fg-muted">
          <span>DWELL_WINDOW</span>
          <span className="text-fg">ACTIVE</span>
        </div>
      </motion.div>

      {/* Bottom studio telemetry caption */}
      <div className="absolute right-5 bottom-5 left-5 z-10 flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-fg-muted">
        <span>DETECTOR-TRACKER FUSION</span>
        <span className="text-accent">PATENT ACCEPTED</span>
      </div>
    </div>
  );
}

export function SignalburnArtwork() {
  const reduceMotion = useReducedMotion();
  const bars = [18, 36, 28, 62, 88, 54, 96, 44, 78, 34, 68, 92, 48, 72, 32, 58, 24, 42, 20];

  return (
    <div className="relative h-full min-h-[340px] w-full overflow-hidden rounded-lg border border-line bg-canvas sm:min-h-[400px]">
      {/* Atmospheric horizon glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 55% at 50% 55%, rgba(180, 197, 186, 0.16), rgba(21, 27, 23, 0.7) 55%, rgba(14, 18, 15, 0.98) 90%)',
        }}
        aria-hidden="true"
      />

      {/* Concentric emergency beacon ripples */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center" aria-hidden="true">
        <div className="h-64 w-64 rounded-full border border-accent/15" />
        <div className="absolute h-44 w-44 rounded-full border border-accent/25" />
        <div className="absolute h-24 w-24 rounded-full border border-accent/40" />
      </div>

      {/* Top telemetry */}
      <div className="relative z-10 flex items-center justify-between px-6 pt-5 font-mono text-[10px] tracking-[0.16em] text-fg-muted">
        <span className="inline-flex items-center gap-2 text-accent">
          <span
            className={`h-2 w-2 rounded-full bg-accent ${reduceMotion ? '' : 'animate-ping'}`}
          />
          EMERGENCY ACOUSTIC LINK
        </span>
        <span>GEMINI VOICE · TWILIO</span>
      </div>

      {/* Sculptural acoustic waveform */}
      <div className="relative z-10 flex h-56 items-center justify-center gap-2 px-6 sm:h-64 sm:gap-2.5">
        {bars.map((height, idx) => (
          <motion.span
            key={idx}
            className="w-1.5 rounded-full bg-gradient-to-t from-accent-secondary/40 via-accent to-fg"
            style={{ height: `${height}%` }}
            animate={
              reduceMotion
                ? undefined
                : {
                    scaleY: [0.45, 1, 0.6, 0.9, 0.45],
                    opacity: [0.6, 1, 0.75, 0.95, 0.6],
                  }
            }
            transition={{
              duration: 2.2,
              delay: idx * 0.08,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-line/70 px-6 py-4 font-mono text-[10px] tracking-[0.14em] text-fg-muted">
        <span>FASTAPI + REDIS STREAM</span>
        <span className="text-accent">SOS · LOCATION · VOICE</span>
      </div>
    </div>
  );
}

export function ExpenseArtwork() {
  const reduceMotion = useReducedMotion();
  const monoliths = [
    { label: 'INGEST', height: '42%', delay: 0.05 },
    { label: 'JPA', height: '64%', delay: 0.12 },
    { label: 'MYSQL', height: '54%', delay: 0.18 },
    { label: 'GROQ AI', height: '86%', delay: 0.24 },
    { label: 'INSIGHT', height: '72%', delay: 0.3 },
    { label: 'LEDGER', height: '60%', delay: 0.36 },
  ];

  return (
    <div className="relative h-[280px] w-full overflow-hidden rounded-lg border border-line bg-canvas sm:h-[340px]">
      {/* Chiaroscuro directional studio light */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 75% at 62% 20%, rgba(180, 197, 186, 0.16), rgba(21, 27, 23, 0.6) 55%, rgba(14, 18, 15, 0.98) 92%)',
        }}
        aria-hidden="true"
      />

      {/* Stepped architectural monoliths */}
      <div className="relative z-10 mx-auto flex h-full max-w-4xl items-end justify-center gap-4 px-6 pb-12 pt-10 sm:gap-8 sm:px-12">
        {monoliths.map((m) => (
          <div key={m.label} className="flex h-full flex-1 flex-col items-center justify-end gap-3">
            <motion.div
              initial={reduceMotion ? false : { scaleY: 0.2, opacity: 0 }}
              whileInView={{ scaleY: 1, opacity: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.75, delay: m.delay, ease: [0.22, 1, 0.36, 1] }}
              style={{ height: m.height }}
              className="w-full origin-bottom rounded-t border border-accent/35 bg-gradient-to-b from-accent/35 via-elevated to-surface shadow-[0_-12px_32px_-8px_rgba(180,197,186,0.18)]"
            />
            <span className="font-mono text-[10px] tracking-wider text-fg-muted">
              {m.label}
            </span>
          </div>
        ))}
      </div>

      {/* Subtle horizon line */}
      <div className="pointer-events-none absolute right-0 bottom-12 left-0 h-px bg-line" aria-hidden="true" />
    </div>
  );
}

export function HospitalArtwork() {
  const chambers = [
    { code: '01', name: 'Patient Intake' },
    { code: '02', name: 'Clinical Records' },
    { code: '03', name: 'Doctor Roster' },
    { code: '04', name: 'Ward Logistics' },
  ];

  return (
    <div className="relative flex h-full min-h-[340px] w-full flex-col justify-between overflow-hidden rounded-lg border border-line bg-canvas p-6 sm:min-h-[400px]">
      {/* Serene architectural light beam */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, rgba(180, 197, 186, 0.14) 0%, rgba(27, 36, 30, 0.45) 45%, rgba(14, 18, 15, 0.96) 90%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex items-center justify-between font-mono text-[10px] tracking-[0.16em] text-fg-muted">
        <span>ARCHITECTURAL SYMMETRY</span>
        <span className="text-accent">PYTHON · SQL</span>
      </div>

      {/* Monolithic architectural glass planes */}
      <div className="relative z-10 my-auto grid grid-cols-2 gap-3 py-6">
        {chambers.map((c) => (
          <div
            key={c.code}
            className="flex flex-col justify-between rounded border border-accent/20 bg-surface/80 p-4 backdrop-blur-[2px]"
          >
            <span className="font-mono text-[10px] text-accent">{c.code}</span>
            <p className="mt-5 font-heading text-sm font-medium text-fg">{c.name}</p>
          </div>
        ))}
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-line/70 pt-4 font-mono text-[10px] tracking-[0.14em] text-fg-muted">
        <span>STRUCTURED WORKFLOWS</span>
        <span className="text-accent">FULL STACK SYSTEM</span>
      </div>
    </div>
  );
}

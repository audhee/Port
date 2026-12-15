import { useEffect, useRef, useState } from 'react';

/**
 * Studio desktop custom cursor + subtle radial spotlight.
 * Automatically disabled on touch devices or when reduced motion is preferred.
 */
export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hoverLabel, setHoverLabel] = useState<string | null>(null);
  const [isInteractive, setIsInteractive] = useState(false);

  const ringRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const target = useRef({ x: -300, y: -300 });
  const ringPos = useRef({ x: -300, y: -300 });
  const spotPos = useRef({ x: -300, y: -300 });
  const isVisRef = useRef(false);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (!fine.matches || reduced.matches) return;

    setEnabled(true);
    let rafId = 0;

    const onMove = (e: MouseEvent) => {
      target.current.x = e.clientX;
      target.current.y = e.clientY;
      if (!isVisRef.current) {
        isVisRef.current = true;
        ringPos.current = { x: e.clientX, y: e.clientY };
        spotPos.current = { x: e.clientX, y: e.clientY };
        setVisible(true);
      }

      const el = e.target as HTMLElement | null;
      const cursorTarget = el?.closest<HTMLElement>('[data-cursor]');
      const interactive = !!el?.closest('a, button, [role="button"]');
      setHoverLabel(cursorTarget?.dataset.cursor || null);
      setIsInteractive(interactive);
    };

    const onLeave = () => {
      isVisRef.current = false;
      setVisible(false);
    };

    const tick = () => {
      rafId = requestAnimationFrame(tick);
      ringPos.current.x += (target.current.x - ringPos.current.x) * 0.2;
      ringPos.current.y += (target.current.y - ringPos.current.y) * 0.2;
      spotPos.current.x += (target.current.x - spotPos.current.x) * 0.1;
      spotPos.current.y += (target.current.y - spotPos.current.y) * 0.1;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }
      if (spotlightRef.current) {
        spotlightRef.current.style.transform = `translate3d(${spotPos.current.x - 280}px, ${spotPos.current.y - 280}px, 0)`;
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 z-50 overflow-hidden transition-opacity duration-300 ${
        visible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      {/* Atmospheric Spotlight */}
      <div
        ref={spotlightRef}
        className="h-[560px] w-[560px] rounded-full will-change-transform"
        style={{
          background:
            'radial-gradient(circle, rgba(180, 197, 186, 0.06) 0%, rgba(137, 156, 145, 0.02) 40%, transparent 70%)',
        }}
      />

      {/* Precision Trailing Studio Ring */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 will-change-transform"
      >
        <div
          className={`flex items-center justify-center rounded-full border transition-all duration-200 ease-editorial ${
            hoverLabel
              ? 'h-16 w-16 border-accent bg-accent text-canvas shadow-lg'
              : isInteractive
              ? 'h-10 w-10 border-accent/80 bg-accent/10'
              : 'h-7 w-7 border-accent/40 bg-transparent'
          }`}
        >
          {hoverLabel && (
            <span className="font-mono text-[9px] font-bold uppercase tracking-wider">
              {hoverLabel}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

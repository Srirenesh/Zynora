import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface BootScreenProps {
  onComplete: () => void;
}

const BOOT_LINES = [
  '> mounting zynora_core v2.0...',
  '> loading visual_theme [zynora/emerald]...',
  '> verifying modules: web, apps, automation, academic...',
  '> ready — ideas in, code out.',
];

export function BootScreen({ onComplete }: BootScreenProps) {
  const prefersReducedMotion = useReducedMotion();
  const [visibleLines, setVisibleLines] = useState(prefersReducedMotion ? BOOT_LINES.length : 1);

  useEffect(() => {
    if (prefersReducedMotion) {
      const quickTimer = window.setTimeout(onComplete, 200);
      return () => window.clearTimeout(quickTimer);
    }

    const timers: number[] = [];
    BOOT_LINES.forEach((_, idx) => {
      if (idx > 0) {
        timers.push(
          window.setTimeout(() => {
            setVisibleLines(idx + 1);
          }, idx * 280),
        );
      }
    });

    timers.push(window.setTimeout(onComplete, 1450));
    return () => timers.forEach((t) => window.clearTimeout(t));
  }, [onComplete, prefersReducedMotion]);

  return (
    <motion.div
      key="zynora-boot"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.35, ease: 'easeOut' } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[var(--zynora-bg)] px-4 sm:px-6"
      aria-label="ZYNORA terminal initialization"
    >
      <div className="w-full max-w-md rounded-xl border border-[var(--zynora-border)] bg-[var(--zynora-surface)] p-5 sm:p-8 zynora-glow-soft">
        <div className="flex flex-col items-center text-center">
          <motion.img
            src="/zynora-logo.png"
            alt="ZYNORA official logo"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="h-24 w-auto object-contain sm:h-28"
          />

          <div className="mt-6 w-full space-y-2 border-t border-[var(--zynora-border)]/70 pt-5 text-left font-mono text-xs sm:text-sm">
            {BOOT_LINES.slice(0, visibleLines).map((line, index) => {
              const isLast = index === BOOT_LINES.length - 1;
              return (
                <motion.div
                  key={line}
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -6 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.2 }}
                  className={
                    isLast
                      ? 'flex items-center gap-2 pt-1 font-semibold text-[var(--zynora-neon)]'
                      : 'text-[var(--zynora-text-secondary)]'
                  }
                >
                  <span>{line}</span>
                  {index === visibleLines - 1 && !isLast && (
                    <span className="terminal-cursor inline-block h-3.5 w-2 bg-[var(--zynora-neon)]" />
                  )}
                </motion.div>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onComplete}
            className="mt-6 self-end font-mono text-xs text-[var(--zynora-text-muted)] transition-colors hover:text-[var(--zynora-neon)]"
          >
            [ skip_boot → ]
          </button>
        </div>
      </div>
    </motion.div>
  );
}

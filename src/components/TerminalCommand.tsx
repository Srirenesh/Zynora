import { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

interface TerminalCommandProps {
  command: string;
  className?: string;
  speedMs?: number;
  showCursor?: boolean;
}

export function TerminalCommand({
  command,
  className = '',
  speedMs = 28,
  showCursor = true,
}: TerminalCommandProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const prefersReducedMotion = useReducedMotion();
  const [displayedCount, setDisplayedCount] = useState(
    prefersReducedMotion ? command.length : 0,
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      setDisplayedCount(command.length);
      return;
    }
    if (!inView) return;

    let current = 0;
    const timer = window.setInterval(() => {
      current += 1;
      setDisplayedCount(current);
      if (current >= command.length) {
        window.clearInterval(timer);
      }
    }, speedMs);

    return () => window.clearInterval(timer);
  }, [command, inView, prefersReducedMotion, speedMs]);

  const text = command.slice(0, displayedCount);
  const isDone = displayedCount >= command.length;

  return (
    <div ref={ref} className={`inline-flex max-w-full flex-wrap items-center font-mono ${className}`}>
      <span>{text}</span>
      {showCursor && (
        <span
          aria-hidden="true"
          className={`ml-1 inline-block h-[1em] w-[0.55em] bg-[var(--zynora-neon)] ${
            isDone ? 'terminal-cursor opacity-80' : 'opacity-100'
          }`}
        />
      )}
    </div>
  );
}

import { useEffect, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';

/**
 * Subtle desktop-only terminal reticle follower.
 * Automatically disabled on touch devices and when prefers-reduced-motion is active.
 */
export function DesktopCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  const smoothX = useSpring(cursorX, { damping: 28, stiffness: 380, mass: 0.35 });
  const smoothY = useSpring(cursorY, { damping: 28, stiffness: 380, mass: 0.35 });

  useEffect(() => {
    if (prefersReducedMotion) {
      setEnabled(false);
      return;
    }
    const mq = window.matchMedia('(pointer: fine)');
    const updatePointer = () => setEnabled(mq.matches);
    updatePointer();
    mq.addEventListener('change', updatePointer);
    return () => mq.removeEventListener('change', updatePointer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (!enabled) return;

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const isClickable = Boolean(
        target?.closest('a, button, input, select, textarea, [role="button"]'),
      );
      setInteractive(isClickable);
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [enabled, cursorX, cursorY]);

  if (!enabled || !visible) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        scale: interactive ? 1.45 : 1,
        opacity: interactive ? 0.85 : 0.45,
      }}
      transition={{ duration: 0.15 }}
      className="pointer-events-none fixed left-0 top-0 z-40 hidden h-6 w-6 rounded-full border border-[var(--zynora-neon)] md:block"
    >
      <span className="absolute left-1/2 top-1/2 h-1 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--zynora-neon)]" />
    </motion.div>
  );
}

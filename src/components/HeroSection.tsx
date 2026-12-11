import { motion, useReducedMotion } from 'framer-motion';
import { Terminal } from 'lucide-react';
import { HeroVisualShowcase } from './HeroVisualShowcase';
import { TerminalCommand } from './TerminalCommand';

interface HeroSectionProps {
  onExploreServices: () => void;
  onStartProject: () => void;
}

export function HeroSection({ onExploreServices, onStartProject }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative overflow-x-clip border-b border-[var(--zynora-border-soft)] bg-[var(--zynora-bg)] py-12 sm:py-20 lg:py-28"
    >
      {/* Animated minimal terminal grid */}
      <div
        aria-hidden="true"
        className="zynora-grid-bg zynora-grid-animated pointer-events-none absolute inset-0 opacity-60"
      />

      {/* Restrained soft green ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[var(--zynora-neon)]/[0.06] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[var(--zynora-green)]/[0.05] blur-[130px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left: Poster-inspired Hero Typography & CTAs */}
          <div className="min-w-0 lg:col-span-7">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
            >
              <div className="mb-4 inline-flex items-center gap-2 rounded-md border border-[var(--zynora-border)] bg-[var(--zynora-surface)] px-3 py-1.5 text-xs font-medium text-[var(--zynora-neon)] sm:mb-5 sm:text-sm">
                <Terminal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <TerminalCommand command="$ whoami" speedMs={45} showCursor={false} />
              </div>

              <h1 className="font-mono text-4xl font-bold tracking-tight text-[var(--zynora-text)] sm:text-6xl lg:text-7xl">
                Zynora
              </h1>

              <p className="mt-2.5 font-mono text-[1.45rem] font-bold tracking-tight text-[var(--zynora-neon)] sm:mt-3 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
                ideas in, code out
                <span
                  aria-hidden="true"
                  className="terminal-cursor ml-0.5 inline-block text-[var(--zynora-neon)]"
                >
                  _
                </span>
              </p>

              <p className="mt-5 font-['Space_Grotesk',sans-serif] text-lg font-semibold text-[var(--zynora-text)] sm:mt-7 sm:text-2xl">
                We turn ideas into digital experiences.
              </p>

              <p className="mt-3 max-w-xl font-mono text-sm leading-relaxed text-[var(--zynora-text-secondary)] sm:text-base">
                From business websites and intelligent applications to automation and academic
                projects, we build technology that makes ideas real.
              </p>

              {/* CTA Buttons */}
              <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
                <motion.button
                  type="button"
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  onClick={onStartProject}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--zynora-btn-bg)] px-6 py-3.5 font-mono text-sm font-bold text-[var(--zynora-btn-text)] transition-colors hover:bg-[var(--zynora-btn-hover)] sm:w-auto"
                >
                  <span>[ &gt; Start a Project ]</span>
                </motion.button>

                <motion.button
                  type="button"
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                  onClick={onExploreServices}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--zynora-border)] bg-[var(--zynora-surface)] px-6 py-3.5 font-mono text-sm font-semibold text-[var(--zynora-text)] transition-colors hover:border-[var(--zynora-neon)] hover:text-[var(--zynora-neon)] sm:w-auto"
                >
                  <span>[ &gt; Explore Services ]</span>
                </motion.button>
              </div>
            </motion.div>
          </div>

          {/* Right: Interactive Live Code & 3D ZYNORA Showcase */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="min-w-0 lg:col-span-5"
          >
            <HeroVisualShowcase />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

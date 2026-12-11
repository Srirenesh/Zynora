import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, GraduationCap, ShieldCheck } from 'lucide-react';
import { COLLEGE_SERVICES, DEGREE_BADGES } from '../data/studioData';
import { TerminalCommand } from './TerminalCommand';

interface CollegeProjectsSectionProps {
  onEnquireAcademic: (selectedDegree: string | null) => void;
}

export function CollegeProjectsSection({ onEnquireAcademic }: CollegeProjectsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedDegree, setSelectedDegree] = useState<string | null>(null);

  return (
    <section
      id="college-projects"
      className="relative overflow-x-clip border-b border-[var(--zynora-border-soft)] bg-[var(--zynora-bg)] py-14 sm:py-20 lg:py-24"
    >
      {/* Subtle focused ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-3/4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--zynora-neon)]/[0.04] blur-[140px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="rounded-2xl border border-[var(--zynora-neon)]/80 bg-[var(--zynora-surface)] p-4 sm:p-10 lg:p-12 zynora-glow-soft"
        >
          {/* Terminal Heading */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--zynora-border-soft)] pb-6">
            <div>
              <TerminalCommand
                command="$ ./college_projects --ug --pg"
                className="text-sm font-medium text-[var(--zynora-neon)] sm:text-base"
              />
              <h2 className="mt-3 font-mono text-2xl font-bold tracking-tight text-[var(--zynora-text)] sm:text-4xl">
                Your academic ideas. Our technical execution.
              </h2>
            </div>

            <div className="flex items-center gap-2 rounded-lg border border-[var(--zynora-border)] bg-[var(--zynora-inset)] px-3.5 py-2 font-mono text-xs text-[var(--zynora-neon)]">
              <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>MENTORING &amp; BUILD SUPPORT</span>
            </div>
          </div>

          {/* Degree Badges (Interactive Selector) */}
          <div className="mt-7">
            <p className="mb-3 font-mono text-xs text-[var(--zynora-text-muted)]">
              // Select your program track (optional):
            </p>
            <div className="flex flex-wrap gap-2.5" role="group" aria-label="Academic degree programs">
              {DEGREE_BADGES.map((badge) => {
                const isSelected = selectedDegree === badge;
                return (
                  <button
                    key={badge}
                    type="button"
                    onClick={() => setSelectedDegree(isSelected ? null : badge)}
                    aria-pressed={isSelected}
                    className={`rounded-lg border px-4 py-2 font-mono text-xs font-bold tracking-wide transition-all duration-150 sm:text-sm ${
                      isSelected
                        ? 'border-[var(--zynora-neon)] bg-[var(--zynora-btn-bg)] text-[var(--zynora-btn-text)] shadow-[0_0_16px_var(--zynora-glow-hover)]'
                        : 'border-[var(--zynora-green)] bg-[var(--zynora-inset)] text-[var(--zynora-neon)] hover:border-[var(--zynora-neon)] hover:bg-[var(--zynora-surface-elevated)]'
                    }`}
                  >
                    {badge}
                  </button>
                );
              })}
            </div>
          </div>

          {/* 10 Academic Services Checklist */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:gap-x-8">
            {COLLEGE_SERVICES.map((item, idx) => (
              <motion.div
                key={item}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.25, delay: prefersReducedMotion ? 0 : idx * 0.03 }}
                className="flex items-start gap-3 rounded-lg border border-[var(--zynora-border-soft)] bg-[var(--zynora-inset-soft)] px-4 py-3 transition-colors hover:border-[var(--zynora-neon)]/70"
              >
                <Check
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--zynora-neon)]"
                  aria-hidden="true"
                />
                <span className="font-mono text-xs leading-relaxed text-[var(--zynora-text)] sm:text-sm">
                  {item}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Highlight Callout & Responsible Guidance Positioning */}
          <div className="mt-8 grid gap-5 rounded-xl border border-[var(--zynora-border)] bg-[var(--zynora-inset)] p-4 sm:gap-6 sm:p-6 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 lg:col-span-8">
              <p className="font-['Space_Grotesk',sans-serif] text-lg font-semibold text-[var(--zynora-neon)] sm:text-xl">
                “From project selection to final demonstration, we help bring your academic ideas
                to life.”
              </p>
              <p className="mt-2.5 flex items-start gap-2 font-mono text-xs leading-relaxed text-[var(--zynora-text-secondary)]">
                <ShieldCheck
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--zynora-green)]"
                  aria-hidden="true"
                />
                <span>
                  Structured as hands-on development support, technical mentoring, documentation
                  formatting, and viva preparation guidance so you understand and present your
                  implementation with confidence.
                </span>
              </p>
            </div>

            <div className="flex min-w-0 flex-col items-stretch justify-end lg:col-span-4 lg:items-end">
              <motion.button
                type="button"
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                onClick={() => onEnquireAcademic(selectedDegree)}
                className="inline-flex w-full items-center justify-center rounded-xl bg-[var(--zynora-btn-bg)] px-4 py-3.5 text-center font-mono text-xs font-bold text-[var(--zynora-btn-text)] transition-colors hover:bg-[var(--zynora-btn-hover)] sm:px-6 sm:text-sm lg:w-auto"
              >
                <span>
                  [ &gt; Enquire{selectedDegree ? ` (${selectedDegree})` : ' Academic Project'} ]
                </span>
              </motion.button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Layers, Terminal } from 'lucide-react';
import { TECH_STACK_GROUPS, WORKFLOW_STEPS } from '../data/studioData';
import { TerminalCommand } from './TerminalCommand';

interface ProcessSectionProps {
  onStartProject: () => void;
}

export function ProcessSection({ onStartProject }: ProcessSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  const activeStep = WORKFLOW_STEPS[activeIndex];

  return (
    <section
      id="process"
      className="relative overflow-x-clip border-b border-[var(--zynora-border-soft)] bg-[var(--zynora-bg)] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="mb-8 flex flex-col justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end"
        >
          <div className="min-w-0">
            <TerminalCommand
              command="$ ./workflow --pipeline"
              className="text-sm font-medium text-[var(--zynora-neon)] sm:text-base"
            />
            <h2 className="mt-3 font-mono text-2xl font-bold tracking-tight text-[var(--zynora-text)] sm:text-4xl">
              From Idea to Execution
            </h2>
            <p className="mt-2 max-w-2xl font-mono text-sm text-[var(--zynora-text-secondary)]">
              A transparent 4-stage engineering workflow built for business launches and guided
              academic delivery.
            </p>
          </div>

          <span className="self-start rounded-md border border-[var(--zynora-border)] bg-[var(--zynora-surface)] px-3 py-1.5 font-mono text-[11px] text-[var(--zynora-neon)] sm:self-auto">
            // milestone_driven: true
          </span>
        </motion.div>

        {/* 4-Stage Pipeline Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {WORKFLOW_STEPS.map((item, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <motion.button
                key={item.step}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-pressed={isSelected}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: prefersReducedMotion ? 0 : idx * 0.05 }}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                className={`flex flex-col justify-between rounded-xl border p-5 text-left transition-all duration-200 ${
                  isSelected
                    ? 'border-[var(--zynora-neon)] bg-[var(--zynora-surface-elevated)] shadow-[0_0_24px_var(--zynora-glow-hover)]'
                    : 'border-[var(--zynora-border)] bg-[var(--zynora-surface)] hover:border-[var(--zynora-neon)]/80'
                }`}
              >
                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span
                      className={`rounded-md border px-2.5 py-1 font-mono text-xs font-bold ${
                        isSelected
                          ? 'border-[var(--zynora-neon)] bg-[var(--zynora-btn-bg)] text-[var(--zynora-btn-text)]'
                          : 'border-[var(--zynora-border)] bg-[var(--zynora-inset)] text-[var(--zynora-neon)]'
                      }`}
                    >
                      {item.step}
                    </span>
                    <span className="font-mono text-[10px] tracking-widest text-[var(--zynora-text-muted)]">
                      {item.phase}
                    </span>
                  </div>

                  <h3
                    className={`font-mono text-base font-bold ${
                      isSelected ? 'text-[var(--zynora-neon)]' : 'text-[var(--zynora-text)]'
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p className="mt-2 font-mono text-xs leading-relaxed text-[var(--zynora-text-secondary)]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-4 border-t border-[var(--zynora-border-soft)] pt-3 font-mono text-[11px] text-[var(--zynora-text-muted)]">
                  {isSelected ? (
                    <span className="font-semibold text-[var(--zynora-neon)]">
                      &gt; inspecting stage
                    </span>
                  ) : (
                    <span>click to inspect →</span>
                  )}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Active Stage Output Console */}
        <motion.div
          key={activeStep.step}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="mt-6 rounded-xl border border-[var(--zynora-border)] bg-[var(--zynora-surface)] p-4 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--zynora-border-soft)] pb-4">
            <div className="flex min-w-0 items-center gap-2 font-mono text-xs text-[var(--zynora-neon)] sm:text-sm">
              <Terminal className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{activeStep.command}</span>
            </div>
            <span className="font-mono text-[11px] text-[var(--zynora-text-muted)] sm:text-xs">
              Stage {activeStep.step} / 04 — {activeStep.phase}
            </span>
          </div>

          <div className="mt-5 grid gap-5 lg:grid-cols-12 lg:items-center lg:gap-6">
            <div className="grid min-w-0 gap-3 sm:grid-cols-3 lg:col-span-9">
              {activeStep.outputs.map((output) => (
                <div
                  key={output}
                  className="flex items-start gap-2.5 rounded-lg border border-[var(--zynora-border)] bg-[var(--zynora-inset)] p-3.5 font-mono text-xs text-[var(--zynora-text)]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--zynora-neon)]"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{output}</span>
                </div>
              ))}
            </div>

            <div className="flex justify-start lg:col-span-3 lg:justify-end">
              <button
                type="button"
                onClick={onStartProject}
                className="w-full rounded-xl bg-[var(--zynora-btn-bg)] px-5 py-3 font-mono text-xs font-bold text-[var(--zynora-btn-text)] transition-colors hover:bg-[var(--zynora-btn-hover)] lg:w-auto"
              >
                [ &gt; Start Your Build ]
              </button>
            </div>
          </div>
        </motion.div>

        {/* Core Technical Stack Strip */}
        <div className="mt-6 rounded-xl border border-[var(--zynora-border)] bg-[var(--zynora-surface)] p-4 sm:mt-8 sm:p-6">
          <div className="mb-4 flex items-center gap-2 font-mono text-xs text-[var(--zynora-text-muted)]">
            <Layers className="h-4 w-4 text-[var(--zynora-neon)]" aria-hidden="true" />
            <span>$ cat core_stack.json</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {TECH_STACK_GROUPS.map((group) => (
              <div
                key={group.category}
                className="rounded-lg border border-[var(--zynora-border-soft)] bg-[var(--zynora-inset)] p-4"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--zynora-neon)]">
                  {group.category}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[var(--zynora-border)] bg-[var(--zynora-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--zynora-text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

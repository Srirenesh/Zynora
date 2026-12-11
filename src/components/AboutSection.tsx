import { motion, useReducedMotion } from 'framer-motion';
import { ABOUT_HIGHLIGHTS } from '../data/studioData';
import { TerminalCommand } from './TerminalCommand';

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-x-clip border-b border-[var(--zynora-border-soft)] bg-[var(--zynora-bg)] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left: Minimal Editorial Copy */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="min-w-0 lg:col-span-6"
          >
            <TerminalCommand
              command="$ cat about.txt"
              className="text-sm font-medium text-[var(--zynora-neon)] sm:text-base"
            />

            <h2 className="mt-4 font-mono text-2xl font-bold tracking-tight text-[var(--zynora-text)] sm:text-4xl">
              Built on Code, Clarity &amp; Craft.
            </h2>

            <div className="mt-5 rounded-xl border border-[var(--zynora-border)] bg-[var(--zynora-surface)] p-5 sm:mt-6 sm:p-6">
              <p className="font-mono text-sm leading-relaxed text-[var(--zynora-text)] sm:text-base sm:leading-loose">
                ZYNORA is a technology-driven digital studio focused on turning creative ideas
                into practical digital solutions. We build websites, applications, automation
                systems, and academic project solutions with a focus on quality, usability, and
                innovation.
              </p>
            </div>
          </motion.div>

          {/* Right: Three Terminal-Style Highlights */}
          <div className="min-w-0 space-y-4 lg:col-span-6 lg:pt-8">
            {ABOUT_HIGHLIGHTS.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: prefersReducedMotion ? 0 : idx * 0.08 }}
                className="group rounded-xl border border-[var(--zynora-border)] bg-[var(--zynora-surface)] p-5 transition-colors duration-200 hover:border-[var(--zynora-neon)]"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-sm font-bold text-[var(--zynora-neon)]">
                    {item.number} —
                  </span>
                  <h3 className="font-mono text-lg font-bold text-[var(--zynora-text)] transition-colors group-hover:text-[var(--zynora-neon)]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2 font-mono text-xs leading-relaxed text-[var(--zynora-text-secondary)] sm:text-sm">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

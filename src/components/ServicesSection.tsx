import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Code2,
  Globe,
  Layout,
  Palette,
  Smartphone,
  Workflow,
  Wrench,
  X,
} from 'lucide-react';
import { SERVICES_LIST, type ServiceItem } from '../data/studioData';
import { TerminalCommand } from './TerminalCommand';

interface ServicesSectionProps {
  onSelectServiceForEnquiry: (serviceLabel: string) => void;
}

const ICON_MAP = {
  globe: Globe,
  layout: Layout,
  code: Code2,
  wrench: Wrench,
  workflow: Workflow,
  palette: Palette,
  smartphone: Smartphone,
} as const;

export function ServicesSection({ onSelectServiceForEnquiry }: ServicesSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const handleEnquireService = (service: ServiceItem) => {
    setSelectedService(null);
    onSelectServiceForEnquiry(`${service.number}. ${service.title}`);
  };

  return (
    <section
      id="services"
      className="relative overflow-x-clip border-b border-[var(--zynora-border-soft)] bg-[var(--zynora-bg)] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="mb-8 sm:mb-12"
        >
          <TerminalCommand
            command="$ ./services --list"
            className="text-sm font-medium text-[var(--zynora-neon)] sm:text-base"
          />
          <h2 className="mt-3 font-mono text-2xl font-bold tracking-tight text-[var(--zynora-text)] sm:text-4xl">
            What We Build
          </h2>
          <p className="mt-2 max-w-2xl font-mono text-sm text-[var(--zynora-text-secondary)]">
            Focused technical capabilities engineered for clarity, performance, and practical
            delivery.
          </p>
        </motion.div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_LIST.map((service, index) => {
            const IconComponent = ICON_MAP[service.iconName];
            const isLast = index === SERVICES_LIST.length - 1;
            return (
              <motion.article
                key={service.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: prefersReducedMotion ? 0 : index * 0.04 }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className={`group relative flex flex-col justify-between rounded-xl border border-[var(--zynora-border)] bg-[var(--zynora-surface)] p-5 transition-all duration-200 hover:border-[var(--zynora-neon)] sm:p-6 zynora-glow-hover ${
                  isLast ? 'md:col-span-2 lg:col-span-3' : ''
                }`}
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <span className="rounded-md border border-[var(--zynora-border)] bg-[var(--zynora-inset)] px-2.5 py-1 font-mono text-xs font-bold text-[var(--zynora-neon)] transition-colors group-hover:border-[var(--zynora-neon)]">
                      {service.number}
                    </span>

                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--zynora-border)] bg-[var(--zynora-inset)] text-[var(--zynora-green)] transition-colors group-hover:border-[var(--zynora-neon)] group-hover:text-[var(--zynora-neon)]">
                      <IconComponent className="h-4 w-4" aria-hidden="true" />
                    </div>
                  </div>

                  <h3 className="font-mono text-lg font-bold text-[var(--zynora-text)] transition-colors group-hover:text-[var(--zynora-neon)]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 font-mono text-xs leading-relaxed text-[var(--zynora-text-secondary)] sm:text-sm">
                    {service.shortDesc}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[var(--zynora-border-soft)] pt-4">
                  <span className="truncate font-mono text-[11px] text-[var(--zynora-text-muted)]">
                    {service.commandHint}
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedService(service)}
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-[var(--zynora-green)] transition-all group-hover:text-[var(--zynora-neon)] hover:underline"
                  >
                    <span>Explore</span>
                    <ArrowRight
                      className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Interactive Service Detail Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--zynora-modal-backdrop)] p-4 backdrop-blur-xs"
            onClick={() => setSelectedService(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-xl border border-[var(--zynora-neon)] bg-[var(--zynora-surface)] p-6 shadow-[0_0_40px_var(--zynora-glow-hover)]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[var(--zynora-border-soft)] pb-4">
                <div>
                  <span className="font-mono text-xs text-[var(--zynora-neon)]">
                    {selectedService.commandHint}
                  </span>
                  <h3
                    id="service-modal-title"
                    className="mt-1 font-mono text-xl font-bold text-[var(--zynora-text)]"
                  >
                    {selectedService.number}. {selectedService.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  aria-label="Close service details"
                  className="rounded-lg border border-[var(--zynora-border)] p-1.5 text-[var(--zynora-text-secondary)] transition-colors hover:border-[var(--zynora-neon)] hover:text-[var(--zynora-neon)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 space-y-4 font-mono text-xs sm:text-sm">
                <p className="leading-relaxed text-[var(--zynora-text-secondary)]">
                  {selectedService.shortDesc}
                </p>

                <div>
                  <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--zynora-text-muted)]">
                    Included Scope
                  </p>
                  <ul className="space-y-2">
                    {selectedService.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2 text-[var(--zynora-text)]">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--zynora-neon)]"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-lg border border-[var(--zynora-border)] bg-[var(--zynora-inset)] p-3.5">
                  <p className="text-[11px] uppercase tracking-wider text-[var(--zynora-text-muted)]">
                    Ideal For
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--zynora-text-secondary)]">
                    {selectedService.idealFor}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="rounded-lg border border-[var(--zynora-border)] px-4 py-2.5 font-mono text-xs text-[var(--zynora-text-secondary)] transition-colors hover:border-[var(--zynora-neon)] hover:text-[var(--zynora-text)]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleEnquireService(selectedService)}
                  className="rounded-lg bg-[var(--zynora-btn-bg)] px-5 py-2.5 font-mono text-xs font-bold text-[var(--zynora-btn-text)] transition-colors hover:bg-[var(--zynora-btn-hover)]"
                >
                  [ &gt; Request This Service ]
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

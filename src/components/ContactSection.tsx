import { useEffect, useState, type FormEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle2,
  Copy,
  ExternalLink,
  Loader2,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { CONTACT_SERVICE_OPTIONS } from '../data/studioData';
import { TerminalCommand } from './TerminalCommand';

interface ContactSectionProps {
  preselectedService: string;
  prefillNote: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  service?: string;
  description?: string;
}

type SubmitState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; message: string }
  | { status: 'error'; message: string; needsActivation?: boolean }
  | { status: 'unconfigured'; message: string };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({ preselectedService, prefillNote }: ContactSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState<string>(CONTACT_SERVICE_OPTIONS[0]);
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>({ status: 'idle' });
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setService(preselectedService);
      setErrors((prev) => ({ ...prev, service: undefined }));
    }
  }, [preselectedService]);

  useEffect(() => {
    if (prefillNote) {
      setDescription((prev) => {
        const trimmed = prev.trim();
        if (!trimmed || trimmed.startsWith('Degree Track')) {
          return prefillNote;
        }
        return prev;
      });
    }
  }, [prefillNote]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!email.trim() || !EMAIL_REGEX.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!service.trim()) {
      next.service = 'Please select a service.';
    }
    if (!description.trim() || description.trim().length < 15) {
      next.description = 'Please describe your project idea (at least 15 characters).';
    }
    return next;
  };

  const buildFormattedEnquiry = () =>
    [
      `ZYNORA Project Enquiry`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Service: ${service}`,
      `Description: ${description.trim()}`,
    ].join('\n');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    const endpoint = SITE_CONFIG.contactEndpoint;

    if (!endpoint) {
      setSubmitState({
        status: 'unconfigured',
        message:
          'No form backend endpoint (VITE_CONTACT_ENDPOINT) is configured in this deployment yet. Direct delivery could not be completed automatically — please use one of the direct channels below with your prepared enquiry.',
      });
      return;
    }

    setSubmitState({ status: 'submitting' });

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          service,
          description: description.trim(),
          _subject: `[ZYNORA Enquiry] ${service} — ${name.trim()}`,
          _replyto: email.trim(),
          _template: 'table',
          source: 'zynora-website',
        }),
      });

      let responseData: { success?: boolean | string; error?: string; message?: string } | null =
        null;
      try {
        responseData = (await response.json()) as {
          success?: boolean | string;
          error?: string;
          message?: string;
        };
      } catch {
        responseData = null;
      }

      if (!response.ok || responseData?.success === false || responseData?.success === 'false') {
        const detail =
          responseData?.error ||
          responseData?.message ||
          `Server responded with status ${response.status}.`;
        throw new Error(detail);
      }

      setSubmitState({
        status: 'success',
        message: `Enquiry delivered to ${SITE_CONFIG.contact.email}. ZYNORA will review and respond shortly.`,
      });
      setName('');
      setEmail('');
      setDescription('');
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Network error while sending enquiry. Please try again or use WhatsApp / Gmail.';
      const needsActivation = /activat|confirm|verify/i.test(message);
      setSubmitState({ status: 'error', message, needsActivation });
    }
  };

  const handleCopyPayload = async () => {
    try {
      await navigator.clipboard.writeText(buildFormattedEnquiry());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleTriggerActivation = () => {
    const form = document.createElement('form');
    form.method = 'POST';
    form.action = `https://formsubmit.co/${SITE_CONFIG.contact.email}`;
    form.target = '_blank';
    const fields: Record<string, string> = {
      name: name.trim() || 'ZYNORA Studio Activation',
      email: email.trim() || SITE_CONFIG.contact.email,
      service,
      description: description.trim() || 'One-time FormSubmit activation test.',
      _subject: `[ZYNORA Enquiry] ${service}`,
    };
    Object.entries(fields).forEach(([key, val]) => {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = key;
      input.value = val;
      form.appendChild(input);
    });
    document.body.appendChild(form);
    form.submit();
    document.body.removeChild(form);
  };

  const gmailComposeHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    SITE_CONFIG.contact.email,
  )}&su=${encodeURIComponent(`[ZYNORA Enquiry] ${service}`)}&body=${encodeURIComponent(
    buildFormattedEnquiry(),
  )}`;

  const whatsappDirectHref = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    buildFormattedEnquiry(),
  )}`;

  const fallbackActions = (
    <div className="flex flex-wrap gap-2 pt-1">
      <a
        href={gmailComposeHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-md border border-[var(--zynora-neon)] bg-[var(--zynora-surface-elevated)] px-3 py-1.5 text-[11px] font-semibold text-[var(--zynora-neon)] hover:bg-[var(--zynora-btn-bg)] hover:text-[var(--zynora-btn-text)]"
      >
        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Compose in Gmail</span>
      </a>

      <a
        href={whatsappDirectHref}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1.5 rounded-md border border-[var(--zynora-border)] bg-[var(--zynora-surface)] px-3 py-1.5 text-[11px] text-[var(--zynora-text)] hover:border-[var(--zynora-neon)] hover:text-[var(--zynora-neon)]"
      >
        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Send via WhatsApp</span>
      </a>

      <button
        type="button"
        onClick={handleCopyPayload}
        className="inline-flex items-center gap-1.5 rounded-md border border-[var(--zynora-border)] bg-[var(--zynora-surface)] px-3 py-1.5 text-[11px] text-[var(--zynora-text-secondary)] hover:border-[var(--zynora-neon)] hover:text-[var(--zynora-neon)]"
      >
        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{copied ? 'Copied!' : 'Copy Enquiry'}</span>
      </button>
    </div>
  );

  return (
    <section
      id="contact"
      className="relative overflow-x-clip bg-[var(--zynora-bg)] py-14 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="mb-8 sm:mb-12"
        >
          <TerminalCommand
            command="$ ./contact --connect"
            className="text-sm font-medium text-[var(--zynora-neon)] sm:text-base"
          />
          <h2 className="mt-3 font-mono text-2xl font-bold tracking-tight text-[var(--zynora-text)] sm:text-4xl">
            Have an idea? Let&apos;s build it.
          </h2>
          <p className="mt-2 max-w-2xl font-mono text-sm text-[var(--zynora-text-secondary)]">
            Tell us what you&apos;re imagining. We&apos;ll help turn it into reality.
          </p>
        </motion.div>

        <div className="grid gap-6 sm:gap-8 lg:grid-cols-12">
          {/* Left: Enquiry Form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4 }}
            className="min-w-0 rounded-xl border border-[var(--zynora-border)] bg-[var(--zynora-surface)] p-4 sm:p-8 lg:col-span-7"
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-5 font-mono">
              {/* Name */}
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--zynora-text-secondary)]"
                >
                  01. Name <span className="text-[var(--zynora-neon)]">*</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'contact-name-error' : undefined}
                  className="w-full rounded-lg border border-[var(--zynora-border)] bg-[var(--zynora-inset)] px-4 py-3 text-base text-[var(--zynora-text)] placeholder-[var(--zynora-text-muted)] transition-colors focus:border-[var(--zynora-neon)] focus:outline-none sm:text-sm"
                />
                {errors.name && (
                  <p id="contact-name-error" className="mt-1.5 text-xs text-[var(--zynora-neon)]">
                    ! {errors.name}
                  </p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--zynora-text-secondary)]"
                >
                  02. Email <span className="text-[var(--zynora-neon)]">*</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="you@example.com"
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'contact-email-error' : undefined}
                  className="w-full rounded-lg border border-[var(--zynora-border)] bg-[var(--zynora-inset)] px-4 py-3 text-base text-[var(--zynora-text)] placeholder-[var(--zynora-text-muted)] transition-colors focus:border-[var(--zynora-neon)] focus:outline-none sm:text-sm"
                />
                {errors.email && (
                  <p id="contact-email-error" className="mt-1.5 text-xs text-[var(--zynora-neon)]">
                    ! {errors.email}
                  </p>
                )}
              </div>

              {/* Service Required */}
              <div>
                <label
                  htmlFor="contact-service"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--zynora-text-secondary)]"
                >
                  03. Service Required <span className="text-[var(--zynora-neon)]">*</span>
                </label>
                <select
                  id="contact-service"
                  name="service"
                  value={service}
                  onChange={(e) => {
                    setService(e.target.value);
                    if (errors.service) setErrors((prev) => ({ ...prev, service: undefined }));
                  }}
                  aria-invalid={Boolean(errors.service)}
                  aria-describedby={errors.service ? 'contact-service-error' : undefined}
                  className="w-full rounded-lg border border-[var(--zynora-border)] bg-[var(--zynora-inset)] px-4 py-3 text-base text-[var(--zynora-text)] transition-colors focus:border-[var(--zynora-neon)] focus:outline-none sm:text-sm"
                >
                  {CONTACT_SERVICE_OPTIONS.map((option) => (
                    <option
                      key={option}
                      value={option}
                      className="bg-[var(--zynora-surface)] text-[var(--zynora-text)]"
                    >
                      {option}
                    </option>
                  ))}
                </select>
                {errors.service && (
                  <p id="contact-service-error" className="mt-1.5 text-xs text-[var(--zynora-neon)]">
                    ! {errors.service}
                  </p>
                )}
              </div>

              {/* Project Description */}
              <div>
                <label
                  htmlFor="contact-description"
                  className="mb-2 block text-xs font-semibold uppercase tracking-wider text-[var(--zynora-text-secondary)]"
                >
                  04. Project Description <span className="text-[var(--zynora-neon)]">*</span>
                </label>
                <textarea
                  id="contact-description"
                  name="description"
                  rows={5}
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    if (errors.description)
                      setErrors((prev) => ({ ...prev, description: undefined }));
                  }}
                  placeholder="Share your goals, key features, timeline, or academic domain..."
                  aria-invalid={Boolean(errors.description)}
                  aria-describedby={errors.description ? 'contact-description-error' : undefined}
                  className="w-full resize-y rounded-lg border border-[var(--zynora-border)] bg-[var(--zynora-inset)] px-4 py-3 text-base text-[var(--zynora-text)] placeholder-[var(--zynora-text-muted)] transition-colors focus:border-[var(--zynora-neon)] focus:outline-none sm:text-sm"
                />
                {errors.description && (
                  <p
                    id="contact-description-error"
                    className="mt-1.5 text-xs text-[var(--zynora-neon)]"
                  >
                    ! {errors.description}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={submitState.status === 'submitting'}
                whileHover={
                  prefersReducedMotion || submitState.status === 'submitting'
                    ? undefined
                    : { y: -2 }
                }
                whileTap={
                  prefersReducedMotion || submitState.status === 'submitting'
                    ? undefined
                    : { scale: 0.98 }
                }
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--zynora-btn-bg)] px-6 py-3.5 text-sm font-bold text-[var(--zynora-btn-text)] transition-colors hover:bg-[var(--zynora-btn-hover)] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {submitState.status === 'submitting' ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>[ &gt; Transmitting Enquiry... ]</span>
                  </>
                ) : (
                  <span>[ &gt; Send Project Enquiry ]</span>
                )}
              </motion.button>

              {/* Status Feedback Regions */}
              {submitState.status === 'success' && (
                <div
                  role="status"
                  className="flex items-start gap-3 rounded-lg border border-[var(--zynora-neon)] bg-[var(--zynora-inset)] p-4 text-xs text-[var(--zynora-neon)]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-bold">status: 200 // ENQUIRY_SENT</p>
                    <p className="mt-1 text-[var(--zynora-text)]">{submitState.message}</p>
                  </div>
                </div>
              )}

              {submitState.status === 'error' && (
                <div
                  role="alert"
                  className="space-y-3 rounded-lg border border-[var(--zynora-neon)] bg-[var(--zynora-inset)] p-4 text-xs text-[var(--zynora-text)]"
                >
                  <div className="flex items-start gap-3">
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--zynora-neon)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-bold text-[var(--zynora-neon)]">
                        {submitState.needsActivation
                          ? 'status: ACTIVATION_REQUIRED'
                          : 'status: DELIVERY_FAILED'}
                      </p>
                      <p className="mt-1 leading-relaxed text-[var(--zynora-text-secondary)]">
                        {submitState.message}
                      </p>
                    </div>
                  </div>

                  {submitState.needsActivation && (
                    <button
                      type="button"
                      onClick={handleTriggerActivation}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[var(--zynora-btn-bg)] px-3 py-1.5 text-[11px] font-bold text-[var(--zynora-btn-text)] hover:bg-[var(--zynora-btn-hover)]"
                    >
                      <span>[ &gt; Trigger 1-Time Email Activation ]</span>
                    </button>
                  )}

                  {fallbackActions}
                </div>
              )}

              {submitState.status === 'unconfigured' && (
                <div
                  role="alert"
                  className="space-y-3 rounded-lg border border-[var(--zynora-neon)] bg-[var(--zynora-inset)] p-4 text-xs"
                >
                  <div className="flex items-start gap-3">
                    <AlertTriangle
                      className="mt-0.5 h-4 w-4 shrink-0 text-[var(--zynora-neon)]"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-bold text-[var(--zynora-neon)]">
                        status: ENDPOINT_NOT_CONFIGURED
                      </p>
                      <p className="mt-1 leading-relaxed text-[var(--zynora-text-secondary)]">
                        {submitState.message}
                      </p>
                    </div>
                  </div>

                  {fallbackActions}
                </div>
              )}
            </form>
          </motion.div>

          {/* Right: Direct Channels (Email, WhatsApp, Studio Info) */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="flex min-w-0 flex-col justify-between gap-5 lg:col-span-5"
          >
            <div className="space-y-4">
              {/* Email Card */}
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                  SITE_CONFIG.contact.email,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-xl border border-[var(--zynora-border)] bg-[var(--zynora-surface)] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--zynora-neon)] zynora-glow-hover"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--zynora-border)] bg-[var(--zynora-inset)] text-[var(--zynora-neon)] group-hover:border-[var(--zynora-neon)]">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-xs text-[var(--zynora-text-muted)]">
                        // direct_email
                      </p>
                      <h3 className="font-mono text-base font-bold text-[var(--zynora-text)] group-hover:text-[var(--zynora-neon)]">
                        Email
                      </h3>
                    </div>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 text-[var(--zynora-text-muted)] group-hover:text-[var(--zynora-neon)]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-3 font-mono text-xs text-[var(--zynora-text-secondary)]">
                  All project enquiries are routed directly to our studio inbox.
                </p>
                <p className="mt-2 font-mono text-[11px] font-semibold text-[var(--zynora-neon)]">
                  {SITE_CONFIG.contact.email}
                </p>
              </a>

              {/* WhatsApp Card */}
              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-xl border border-[var(--zynora-border)] bg-[var(--zynora-surface)] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--zynora-neon)] zynora-glow-hover"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--zynora-border)] bg-[var(--zynora-inset)] text-[var(--zynora-neon)] group-hover:border-[var(--zynora-neon)]">
                      <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-mono text-xs text-[var(--zynora-text-muted)]">
                        // direct_chat
                      </p>
                      <h3 className="font-mono text-base font-bold text-[var(--zynora-text)] group-hover:text-[var(--zynora-neon)]">
                        WhatsApp
                      </h3>
                    </div>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 text-[var(--zynora-text-muted)] group-hover:text-[var(--zynora-neon)]"
                    aria-hidden="true"
                  />
                </div>
                <p className="mt-3 font-mono text-xs text-[var(--zynora-text-secondary)]">
                  Quick project discussions, timelines, and academic project enquiries.
                </p>
                <p className="mt-2 font-mono text-[11px] font-semibold text-[var(--zynora-neon)]">
                  {SITE_CONFIG.contact.whatsappDisplay}
                </p>
              </a>
            </div>

            {/* Terminal Availability Note */}
            <div className="rounded-xl border border-[var(--zynora-border)] bg-[var(--zynora-surface)] p-5 font-mono text-xs">
              <p className="text-[var(--zynora-text-muted)]">$ cat availability.log</p>
              <div className="mt-3 space-y-2 text-[var(--zynora-text-secondary)]">
                <p>
                  status:{' '}
                  <span className="font-semibold text-[var(--zynora-neon)]">
                    {SITE_CONFIG.statusText}
                  </span>
                </p>
                <p>
                  scope:{' '}
                  <span className="text-[var(--zynora-text)]">
                    Web, Apps, Automation, Canva &amp; Academic Projects
                  </span>
                </p>
                <p>
                  lead:{' '}
                  <span className="text-[var(--zynora-text)]">{SITE_CONFIG.creator}</span>
                </p>
                <p>
                  phone:{' '}
                  <a
                    href={SITE_CONFIG.contact.phoneTelUrl}
                    className="font-semibold text-[var(--zynora-neon)] hover:underline"
                  >
                    {SITE_CONFIG.contact.whatsappDisplay}
                  </a>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

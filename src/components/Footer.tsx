import { ExternalLink, Globe, Mail, MessageCircle } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

export function Footer() {
  return (
    <footer className="overflow-x-clip border-t border-[var(--zynora-border)] bg-[var(--zynora-bg)] py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          {/* Left: Original Logo + Brand Tagline + Status */}
          <div className="flex flex-row items-center gap-4 sm:gap-6">
            <img
              src="/zynora-logo.png"
              alt="ZYNORA"
              className="h-14 w-auto shrink-0 object-contain sm:h-16"
            />

            <div className="space-y-1 font-mono">
              <p className="text-lg font-bold tracking-wider text-[var(--zynora-text)]">
                {SITE_CONFIG.brandName}
              </p>
              <p className="text-sm font-semibold text-[var(--zynora-neon)]">
                ideas in, code out
                <span aria-hidden="true" className="terminal-cursor">
                  _
                </span>
              </p>
              <p className="text-xs text-[var(--zynora-text-secondary)]">
                status:{' '}
                <span className="font-semibold text-[var(--zynora-neon)]">
                  {SITE_CONFIG.statusText}
                </span>
              </p>
            </div>
          </div>

          {/* Right: Creator, Portfolio & Contact Links */}
          <div className="space-y-3 font-mono text-xs md:text-right">
            <p className="text-[var(--zynora-text)]">by {SITE_CONFIG.creator}</p>

            <div>
              <span className="text-[var(--zynora-text-muted)]">Portfolio: </span>
              <a
                href={SITE_CONFIG.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[var(--zynora-neon)] hover:underline"
              >
                <span>{SITE_CONFIG.portfolioDisplay}</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1 md:justify-end">
              <a
                href={SITE_CONFIG.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Srirenesh M Portfolio"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--zynora-border)] bg-[var(--zynora-surface)] text-[var(--zynora-text-secondary)] transition-colors hover:border-[var(--zynora-neon)] hover:text-[var(--zynora-neon)]"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                  SITE_CONFIG.contact.email,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Email ZYNORA via Gmail"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--zynora-border)] bg-[var(--zynora-surface)] text-[var(--zynora-text-secondary)] transition-colors hover:border-[var(--zynora-neon)] hover:text-[var(--zynora-neon)]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={SITE_CONFIG.contact.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="ZYNORA WhatsApp"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--zynora-border)] bg-[var(--zynora-surface)] text-[var(--zynora-text-secondary)] transition-colors hover:border-[var(--zynora-neon)] hover:text-[var(--zynora-neon)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[var(--zynora-border-soft)] pt-6 font-mono text-[11px] text-[var(--zynora-text-muted)] sm:flex-row sm:items-center">
          <p>
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <p>Ideas in, code out. Built with precision.</p>
        </div>
      </div>
    </footer>
  );
}

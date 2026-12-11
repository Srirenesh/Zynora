import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG } from '../config/site';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--zynora-border-soft)] bg-[var(--zynora-nav-bg)] backdrop-blur-sm transition-colors duration-200">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:h-18 sm:px-6 lg:px-8">
        {/* Left: Original ZYNORA Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="group flex items-center gap-3 rounded-md py-1 focus-visible:outline-[var(--zynora-neon)]"
          aria-label="ZYNORA Home"
        >
          <img
            src="/zynora-logo.png"
            alt="ZYNORA"
            className="h-10 w-auto object-contain transition-transform duration-200 group-hover:scale-[1.03] sm:h-11"
          />
        </a>

        {/* Right: Desktop Navigation + Theme Toggle + System Status */}
        <div className="hidden items-center gap-4 lg:flex">
          <nav aria-label="Main navigation" className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.id);
                  }}
                  className={`relative rounded-md px-3 py-2 font-mono text-xs tracking-wide transition-colors duration-200 ${isActive
                    ? 'font-semibold text-[var(--zynora-neon)]'
                    : 'text-[var(--zynora-text-secondary)] hover:text-[var(--zynora-text)]'
                    }`}
                >
                  <span className="mr-1 text-[var(--zynora-text-muted)]">/</span>
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-x-3 -bottom-[1px] h-[2px] bg-[var(--zynora-neon)]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center gap-1.5 rounded-full border border-[var(--zynora-border)] bg-[var(--zynora-surface)] px-3 py-1 font-mono text-[11px] font-medium text-[var(--zynora-text-secondary)] transition-colors hover:border-[var(--zynora-neon)] hover:text-[var(--zynora-neon)]"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-3.5 w-3.5 text-[var(--zynora-neon)]" aria-hidden="true" />
                <span>light</span>
              </>
            ) : (
              <>
                <Moon className="h-3.5 w-3.5 text-[var(--zynora-neon)]" aria-hidden="true" />
                <span>dark</span>
              </>
            )}
          </button>
        </div>

        {/* Mobile Theme Toggle + Hamburger */}
        <div className="flex items-center gap-2 lg:hidden">

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--zynora-border)] bg-[var(--zynora-surface)] text-[var(--zynora-neon)] transition-colors hover:border-[var(--zynora-neon)]"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--zynora-border)] bg-[var(--zynora-surface)] text-[var(--zynora-text)] transition-colors hover:border-[var(--zynora-neon)] hover:text-[var(--zynora-neon)]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            aria-label="Mobile navigation"
            className="overflow-hidden border-t border-[var(--zynora-border-soft)] bg-[var(--zynora-bg)] lg:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.id);
                    }}
                    className={`flex items-center justify-between rounded-lg border px-4 py-3 font-mono text-sm transition-colors ${isActive
                      ? 'border-[var(--zynora-neon)] bg-[var(--zynora-surface-elevated)] font-semibold text-[var(--zynora-neon)]'
                      : 'border-transparent text-[var(--zynora-text-secondary)] hover:border-[var(--zynora-border)] hover:text-[var(--zynora-text)]'
                      }`}
                  >
                    <span>&gt; {item.label}</span>
                    {isActive && <span className="text-xs text-[var(--zynora-neon)]">active</span>}
                  </a>
                );
              })}

              <div className="mt-2 flex items-center justify-between rounded-lg border border-[var(--zynora-border)] bg-[var(--zynora-surface)] px-4 py-2.5 font-mono text-xs text-[var(--zynora-text-muted)]">
                <span>status:</span>
                <span className="font-semibold text-[var(--zynora-neon)]">
                  {SITE_CONFIG.statusText}
                </span>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

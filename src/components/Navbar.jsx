import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { NAV_LINKS, PROFILE } from '../data/portfolio';

export function Navbar({ theme, onToggleTheme, onOpenPalette }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const updateActiveSection = () => {
      const scrollY = window.scrollY;
      setScrolled(scrollY > 18);

      const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(Boolean);
      if (!sections.length) return;

      const atBottom =
        window.innerHeight + scrollY >= document.documentElement.scrollHeight - 48;
      if (atBottom) {
        setActiveSection(sections[sections.length - 1].id);
        return;
      }

      const threshold = Math.min(200, window.innerHeight * 0.25);
      let current = '';
      for (const sec of sections) {
        if (sec.getBoundingClientRect().top <= threshold) {
          current = sec.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    updateActiveSection();
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  const isMac =
    typeof navigator !== 'undefined' && /Mac|iPhone|iPad|iPod/i.test(navigator.platform);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-[background-color,border-color] duration-200 ${
        scrolled
          ? 'border-b border-border/80 bg-bg/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-bg/40 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Monospace Logo */}
        <a
          href="#top"
          className="group flex h-11 items-center gap-2 rounded-lg font-mono text-sm font-semibold tracking-tight text-fg transition-colors hover:text-accent md:h-9"
          aria-label="Arsan Pathak — Home"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-accent transition-transform duration-200 group-hover:scale-125" />
          <span>{PROFILE.handle}</span>
        </a>

        {/* Desktop & Tablet Nav */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 md:flex lg:gap-1"
        >
          {NAV_LINKS.map((link) => {
            const active = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                className={`relative whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition-colors lg:px-3 lg:text-sm ${
                  active ? 'text-fg' : 'text-muted hover:text-fg'
                }`}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg border border-border bg-surface"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex h-11 w-11 items-center justify-center gap-2 rounded-lg border border-border bg-surface text-xs font-medium text-muted transition-colors hover:border-border-strong hover:text-fg sm:w-auto sm:px-3 md:h-9"
            aria-label="Open command palette"
          >
            <Search className="h-4 w-4 md:h-3.5 md:w-3.5" aria-hidden="true" />
            <span className="hidden lg:inline">Search</span>
            <kbd className="hidden rounded border border-border bg-bg px-1.5 py-0.5 font-mono text-[10px] font-medium text-subtle sm:inline">
              {isMac ? '⌘K' : 'Ctrl K'}
            </kbd>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:border-border-strong hover:text-fg md:h-9 md:w-9"
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:border-border-strong hover:text-fg md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-b border-border bg-bg/95 backdrop-blur-xl md:hidden"
          >
            <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 sm:px-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={handleNavClick}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    activeSection === link.id
                      ? 'bg-surface text-accent'
                      : 'text-muted hover:bg-surface hover:text-fg'
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="font-mono text-[10px] text-subtle">/{link.id}</span>
                </a>
              ))}
              <div className="mt-2 border-t border-border pt-3">
                <a
                  href={PROFILE.resumeUrl}
                  download="Arsan_Pathak_Resume.pdf"
                  className="flex w-full items-center justify-center rounded-lg border border-border bg-surface px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:border-border-strong"
                >
                  Download Resume
                </a>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

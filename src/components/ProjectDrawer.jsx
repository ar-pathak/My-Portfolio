import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Github, Layers, X } from 'lucide-react';
import { AuroraSchematic, DevynixSchematic } from './ProjectVisuals';

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function ProjectDrawer({ project, onClose }) {
  const panelRef = useRef(null);
  const closeBtnRef = useRef(null);
  const previousFocusRef = useRef(null);

  useEffect(() => {
    if (!project) return undefined;

    previousFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }

      if (e.key === 'Tab' && panelRef.current) {
        const focusable = Array.from(
          panelRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (!focusable.length) {
          e.preventDefault();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (!panelRef.current.contains(active)) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && active === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && active === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
      const prev = previousFocusRef.current;
      if (prev && typeof prev.focus === 'function') {
        prev.focus();
      }
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-[80] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="drawer-project-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Slide-over Panel */}
          <motion.aside
            ref={panelRef}
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative flex h-full w-full max-w-2xl flex-col overflow-hidden border-l border-border bg-bg shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-border bg-surface/80 px-5 py-5 backdrop-blur-md sm:px-7">
              <div>
                <div className="flex items-center gap-2 font-mono text-xs text-accent">
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>
                    {project.index} / Case Study · {project.year}
                  </span>
                </div>
                <h2
                  id="drawer-project-title"
                  className="mt-1.5 text-2xl font-bold tracking-tight text-fg"
                >
                  {project.title}
                </h2>
                <p className="mt-0.5 text-sm text-muted">{project.subtitle}</p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-bg text-muted transition-colors hover:border-border-strong hover:text-fg"
                aria-label="Close architecture details"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7">
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                {project.tagline}
              </p>

              {/* Case Study: Challenge → Architecture / Decision → Verification */}
              <div className="mt-6">
                <h3 className="mb-3 font-mono text-[11px] uppercase tracking-wider text-subtle">
                  Case Study Breakdown
                </h3>
                <div className="space-y-3">
                  {project.caseStudy.map((entry) => (
                    <div
                      key={entry.stage}
                      className="rounded-xl border border-border bg-surface p-4"
                    >
                      <div className="flex items-center gap-2 font-mono text-xs font-semibold text-fg">
                        <CheckCircle2 className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                        <span>{entry.stage}</span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted">
                        {entry.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Architecture Schematic */}
              <div className="mt-7">
                <h3 className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-subtle">
                  Architecture Overview
                </h3>
                {project.id === 'aurora' ? <AuroraSchematic /> : <DevynixSchematic />}
              </div>

              {/* Tech Stack */}
              <div className="mt-7">
                <h3 className="mb-2.5 font-mono text-[11px] uppercase tracking-wider text-subtle">
                  Technologies Used
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-surface px-2.5 py-1 font-mono text-xs text-muted"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border bg-surface/80 px-5 py-4 backdrop-blur-md sm:px-7">
              <span className="font-mono text-[11px] text-subtle">
                Press <kbd className="rounded border border-border bg-bg px-1.5 py-0.5 text-[10px]">Esc</kbd> to close
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-bg px-4 py-2 text-sm font-medium text-fg transition-colors hover:border-border-strong"
                >
                  <Github className="h-4 w-4 text-muted" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-fg px-4 py-2 text-sm font-semibold text-bg transition-opacity hover:opacity-90"
                >
                  <span>Live Demo</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

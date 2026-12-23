import { motion } from 'framer-motion';
import {
  ArrowDownRight,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Terminal,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { SpotlightCard } from './SpotlightCard';

const container = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero({ onCopy }) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/70 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:pb-24 lg:pt-20"
    >
      {/* Subtle masked architectural grid */}
      <div
        className="editorial-grid pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_0%,#000_45%,transparent_100%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-64 w-[38rem] -translate-x-1/2 rounded-full bg-accent/[0.06] blur-3xl"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Primary Editorial Copy */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="lg:col-span-8"
          >
            {/* Status Badge */}
            <motion.div variants={item} className="mb-7">
              <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-accent/30 bg-accent/[0.08] px-3 py-1.5 font-mono text-[11px] font-medium text-accent sm:gap-2.5 sm:px-3.5 sm:text-xs">
                <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex h-2 w-2 animate-pulse-dot rounded-full bg-accent" />
                </span>
                <span>{PROFILE.availability}</span>
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={item}
              className="text-balance text-3xl font-bold leading-[1.1] tracking-[-0.03em] text-fg sm:text-5xl lg:text-[3.45rem]"
            >
              Arsan Pathak — Full-Stack MERN Developer building{' '}
              <span className="text-accent">
                scalable, <span className="whitespace-nowrap">real-time</span>
              </span>{' '}
              web systems.
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={item}
              className="mt-6 max-w-2xl text-base leading-relaxed text-muted sm:text-lg"
            >
              {PROFILE.subheadline}
            </motion.p>

            {/* Primary CTAs */}
            <motion.div
              variants={item}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5"
            >
              <a
                href="#projects"
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-fg px-5 py-3 text-sm font-semibold text-bg transition-opacity hover:opacity-90 sm:w-auto"
              >
                <span>View Projects</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download="Arsan_Pathak_Resume.pdf"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-surface px-5 py-3 text-sm font-semibold text-fg transition-colors hover:border-border-strong hover:bg-surface-hover sm:w-auto"
              >
                <Download className="h-4 w-4 text-muted" aria-hidden="true" />
                <span>Download Resume</span>
              </a>
            </motion.div>

            {/* Quick Icon Links */}
            <motion.div
              variants={item}
              className="mt-8 flex flex-wrap items-center gap-2.5"
            >
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface/80 px-3 py-2 font-mono text-xs font-medium text-muted transition-colors hover:border-border-strong hover:text-fg"
                aria-label="GitHub profile"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>github.com/ar-pathak</span>
              </a>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface/80 px-3 py-2 font-mono text-xs font-medium text-muted transition-colors hover:border-border-strong hover:text-fg"
                aria-label="LinkedIn profile"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>in/pathakarsan</span>
              </a>

              <button
                type="button"
                onClick={() => onCopy(PROFILE.email, 'Email copied to clipboard')}
                className="group inline-flex items-center gap-2 rounded-lg border border-border bg-surface/80 px-3 py-2 font-mono text-xs font-medium text-muted transition-colors hover:border-accent/40 hover:text-fg"
                aria-label="Copy email address"
              >
                <Mail className="h-4 w-4 text-accent" aria-hidden="true" />
                <span>{PROFILE.email}</span>
                <Copy
                  className="h-3 w-3 text-subtle transition-colors group-hover:text-accent"
                  aria-hidden="true"
                />
              </button>
            </motion.div>
          </motion.div>

          {/* Editorial Engineering Spec Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4"
          >
            <SpotlightCard className="overflow-hidden p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between border-b border-border pb-3.5">
                <div className="flex items-center gap-2 font-mono text-xs font-medium text-fg">
                  <Terminal className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                  <span>profile.spec.json</span>
                </div>
                <span className="rounded-md border border-border bg-bg px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-subtle">
                  v2026
                </span>
              </div>

              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                    Specialization
                  </dt>
                  <dd className="mt-1 font-medium text-fg">
                    MERN · Real-Time Systems · Multi-LLM Workspaces
                  </dd>
                </div>

                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                    Engineering Focus
                  </dt>
                  <dd className="mt-1 text-muted">
                    Multi-tenant APIs, Socket.IO &amp; WebRTC transports, RBAC security, and automated test suites.
                  </dd>
                </div>

                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                    Base Location
                  </dt>
                  <dd className="mt-1 flex items-center gap-1.5 text-fg">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
                    <span>{PROFILE.location}</span>
                  </dd>
                  <dd className="mt-0.5 pl-5 font-mono text-[11px] text-subtle">
                    {PROFILE.locationNote}
                  </dd>
                </div>

                <div className="border-t border-border pt-3.5">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-subtle">
                    Core Runtime
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'WebRTC'].map(
                      (tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-border bg-bg px-2 py-0.5 font-mono text-[11px] text-muted"
                        >
                          {tech}
                        </span>
                      )
                    )}
                  </dd>
                </div>
              </dl>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

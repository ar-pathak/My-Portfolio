import { ArrowUpRight, Github, Maximize2 } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';
import { AuroraSchematic, DevynixSchematic } from './ProjectVisuals';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

export function ProjectsSection({ onSelectProject }) {
  return (
    <section id="projects" className="border-t border-border/70 py-16 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 flex flex-col gap-3 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
                01 / Featured Work
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-fg sm:text-3xl lg:text-4xl">
                Production Systems &amp; Workspaces
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted sm:text-right">
              End-to-end applications architected for reliability, low-latency collaboration, and clean maintainability.
            </p>
          </div>
        </Reveal>

        <div className="space-y-6">
          {PROJECTS.map((project, idx) => {
            const isAurora = project.id === 'aurora';
            return (
              <Reveal key={project.id} delay={idx * 0.08}>
                <SpotlightCard
                  as="article"
                  className="group overflow-hidden p-6 sm:p-8 lg:p-9"
                >
                  <div
                    className={`grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10`}
                  >
                    {/* Editorial Details */}
                    <div
                      className={
                        isAurora ? 'lg:col-span-7' : 'lg:order-2 lg:col-span-7'
                      }
                    >
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-xs font-semibold text-accent">
                          {project.index}
                        </span>
                        <span className="h-px w-5 bg-border-strong" aria-hidden="true" />
                        <span className="font-mono text-xs text-subtle">
                          {project.role}
                        </span>
                        <span className="rounded-md border border-border bg-bg px-2 py-0.5 font-mono text-[10px] text-muted">
                          {project.year}
                        </span>
                      </div>

                      <h3 className="mt-3 text-2xl font-bold tracking-[-0.02em] text-fg sm:text-3xl">
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-muted sm:text-base">
                        {project.subtitle}
                      </p>

                      {/* Key Engineering Metrics */}
                      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 border-y border-border/80 py-3.5">
                        {project.stats.map((stat) => (
                          <div key={stat.label} className="flex items-baseline gap-1.5">
                            <span className="font-mono text-sm font-semibold text-fg sm:text-base">
                              {stat.value}
                            </span>
                            <span className="font-mono text-[11px] text-subtle">
                              {stat.label}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Highlights */}
                      <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted">
                        {project.highlights.map((point) => (
                          <li key={point} className="flex gap-3">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80"
                              aria-hidden="true"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Stack Pills */}
                      <div className="mt-6 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-border bg-bg px-2.5 py-1 font-mono text-[11px] font-medium text-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Action Buttons */}
                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl bg-fg px-4 py-2.5 text-sm font-semibold text-bg transition-opacity hover:opacity-90"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>

                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-xl border border-border bg-bg px-4 py-2.5 text-sm font-medium text-fg transition-colors hover:border-border-strong hover:bg-surface-hover"
                        >
                          <Github className="h-4 w-4 text-muted" aria-hidden="true" />
                          <span>GitHub</span>
                        </a>

                        <button
                          type="button"
                          onClick={() => onSelectProject(project)}
                          className="inline-flex items-center gap-1.5 rounded-xl border border-transparent px-3 py-2.5 font-mono text-xs font-medium text-accent transition-colors hover:border-accent/30 hover:bg-accent/[0.08]"
                        >
                          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Architecture Details</span>
                        </button>
                      </div>
                    </div>

                    {/* Visual Schematic Column */}
                    <div
                      className={
                        isAurora ? 'lg:col-span-5' : 'lg:order-1 lg:col-span-5'
                      }
                    >
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="block w-full text-left transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface rounded-xl"
                        aria-label={`Inspect ${project.title} architecture details`}
                      >
                        {isAurora ? <AuroraSchematic /> : <DevynixSchematic />}
                      </button>
                    </div>
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

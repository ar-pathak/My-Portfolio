import { ArrowUpRight, GitPullRequest } from 'lucide-react';
import { OPEN_SOURCE } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

export function OpenSourceSection() {
  return (
    <section
      id="open-source"
      className="border-t border-border/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 flex flex-col gap-3 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
                02 / Open Source
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-fg sm:text-3xl lg:text-4xl">
                Community Contributions
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted sm:text-right">
              Merged engineering improvements solving storage quotas, memory management, GPU-accelerated rendering, and accessibility.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {OPEN_SOURCE.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08} className="h-full">
              <SpotlightCard as="article" className="flex h-full flex-col p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-accent/30 bg-accent/10 text-accent">
                      <GitPullRequest className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg font-bold tracking-tight text-fg">
                        {item.title}
                      </h3>
                      <p className="font-mono text-[11px] text-subtle">
                        {item.category}
                      </p>
                    </div>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 font-mono text-[10px] font-medium text-accent">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {item.status}
                  </span>
                </div>

                {/* Stacked repo slug and impact for crisp alignment at 375px & 768px */}
                <div className="mt-4 space-y-1.5 border-b border-border/80 pb-3.5 font-mono text-[11px]">
                  <p className="text-muted">{item.displayRepo}</p>
                  <p className="font-medium text-fg">{item.impact}</p>
                </div>

                <ul className="mt-4 flex-1 space-y-2.5 text-sm leading-relaxed text-muted">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/80"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-col gap-3 border-t border-border/60 pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-border bg-bg px-2 py-0.5 font-mono text-[10.5px] text-muted"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-1 font-mono text-xs font-medium text-fg transition-colors hover:text-accent"
                  >
                    <span>View Repository</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

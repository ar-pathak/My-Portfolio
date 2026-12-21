import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-border/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Bio Column */}
          <Reveal className="lg:col-span-5">
            <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
              04 / About &amp; Education
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-fg sm:text-3xl lg:text-4xl">
              Grounded in fundamentals, focused on shipping.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
              I focus on designing resilient MERN applications where architecture, security, real-time responsiveness, and test coverage work together from day one — not as an afterthought.
            </p>
            <p className="mt-3.5 text-sm leading-relaxed text-muted sm:text-base">
              Whether structuring a 19-module multi-tenant backend, debugging browser storage quotas in open source, or orchestrating multi-LLM failover pipelines, I prefer crisp engineering over unnecessary complexity.
            </p>

            <div className="mt-6 flex items-center gap-2.5 rounded-xl border border-border bg-surface px-4 py-3 text-sm">
              <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="font-medium text-fg">{PROFILE.location}</p>
                <p className="font-mono text-[11px] text-subtle">
                  {PROFILE.locationNote}
                </p>
              </div>
            </div>
          </Reveal>

          {/* Minimal Education Timeline */}
          <div className="lg:col-span-7">
            <div className="relative space-y-5 pl-6 before:absolute before:bottom-3 before:left-[7px] before:top-3 before:w-px before:bg-border">
              {EDUCATION.map((edu, idx) => (
                <Reveal key={edu.id} delay={idx * 0.08} className="relative">
                  <span
                    className={`absolute -left-6 top-6 flex h-[15px] w-[15px] items-center justify-center rounded-full border-2 ${
                      edu.status === 'Pursuing'
                        ? 'border-accent bg-bg'
                        : 'border-border-strong bg-bg'
                    }`}
                    aria-hidden="true"
                  >
                    {edu.status === 'Pursuing' && (
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    )}
                  </span>

                  <SpotlightCard className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent">
                        <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                        {edu.period}
                      </span>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium ${
                          edu.status === 'Pursuing'
                            ? 'border-accent/30 bg-accent/10 text-accent'
                            : 'border-border bg-bg text-muted'
                        }`}
                      >
                        {edu.status}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-bold tracking-tight text-fg">
                      {edu.degree}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-muted">
                      {edu.institution}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-subtle">
                      {edu.detail}
                    </p>
                  </SpotlightCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

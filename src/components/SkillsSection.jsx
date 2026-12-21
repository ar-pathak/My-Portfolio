import { useState } from 'react';
import {
  Cloud,
  Database,
  Layout,
  Server,
  TestTube2,
} from 'lucide-react';
import { SKILL_GROUPS } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

const ICONS = {
  frontend: Layout,
  backend: Server,
  database: Database,
  'realtime-cloud': Cloud,
  'testing-devops': TestTube2,
};

export function SkillsSection() {
  const [selectedSkill, setSelectedSkill] = useState(null);

  return (
    <section
      id="skills"
      className="border-t border-border/70 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mb-10 flex flex-col gap-3 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-xs font-medium uppercase tracking-widest text-accent">
                03 / Technical Stack
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-[-0.025em] text-fg sm:text-3xl lg:text-4xl">
                Tools &amp; Core Capabilities
              </h2>
            </div>
            <p className="max-w-md text-sm text-muted sm:text-right">
              No arbitrary percentage bars — just the production technologies used across shipped systems and automated test suites.
            </p>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-12">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon = ICONS[group.id] || Layout;
            return (
              <Reveal
                key={group.id}
                delay={idx * 0.05}
                className={`${group.span} ${group.id === 'testing-devops' ? 'md:col-span-2' : ''}`}
              >
                <SpotlightCard className="h-full p-6">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-bg text-accent">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-base font-bold tracking-tight text-fg">
                          {group.title}
                        </h3>
                        <p className="font-mono text-[10px] text-subtle">
                          {group.items.length} technologies
                        </p>
                      </div>
                    </div>
                    <span className="font-mono text-[11px] font-medium text-subtle">
                      {group.code}
                    </span>
                  </div>

                  <p className="mt-3.5 text-sm leading-relaxed text-muted">
                    {group.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((skill) => {
                      const active = selectedSkill === skill;
                      return (
                        <button
                          key={skill}
                          type="button"
                          onClick={() => setSelectedSkill(active ? null : skill)}
                          className={`rounded-lg border px-2.5 py-1.5 font-mono text-xs font-medium transition-all ${
                            active
                              ? 'border-accent/60 bg-accent/15 text-accent'
                              : 'border-border bg-bg text-muted hover:border-border-strong hover:text-fg'
                          }`}
                        >
                          {skill}
                        </button>
                      );
                    })}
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

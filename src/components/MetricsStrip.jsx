import { METRICS } from '../data/portfolio';
import { Reveal } from './Reveal';
import { SpotlightCard } from './SpotlightCard';

export function MetricsStrip() {
  return (
    <section
      aria-label="Key engineering metrics"
      className="py-10 sm:py-12"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4">
          {METRICS.map((metric, idx) => (
            <Reveal key={metric.label} delay={idx * 0.06} y={14}>
              <SpotlightCard className="h-full p-5 sm:p-6">
                <div className="flex h-full flex-col justify-between gap-2">
                  <span className="font-mono text-2xl font-semibold tracking-tight text-fg sm:text-3xl lg:text-[2.15rem]">
                    {metric.value}
                  </span>
                  <div>
                    <p className="text-xs font-medium text-fg sm:text-sm">
                      {metric.label}
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-subtle">
                      {metric.meta}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

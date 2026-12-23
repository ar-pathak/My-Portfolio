import {
  Activity,
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  Cpu,
  ExternalLink,
  GitBranch,
  Layers,
  Lock,
  Radio,
  ShieldCheck,
  Sparkles,
  Video,
} from 'lucide-react';

export function AuroraSchematic() {
  return (
    <div className="rounded-xl border border-border bg-bg p-4 font-mono text-[11px] sm:p-5">
      {/* Top chrome */}
      <div className="mb-4 flex items-center justify-between border-b border-border pb-3">
        <div className="flex items-center gap-2 text-fg">
          <Layers className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span className="font-medium">aurora.architecture</span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span>4 core domains</span>
        </div>
      </div>

      {/* 4 Domains Grid */}
      <div className="grid grid-cols-2 gap-2.5">
        {[
          { label: 'Workspaces', sub: 'Multi-tenant isolation' },
          { label: 'Tasks', sub: 'Boards, cycles, state' },
          { label: 'Analytics', sub: 'Aggregation pipelines' },
          { label: 'Social Feed', sub: 'Realtime activity stream' },
        ].map((node) => (
          <div
            key={node.label}
            className="rounded-lg border border-border bg-surface px-3 py-2.5"
          >
            <div className="font-medium text-fg">{node.label}</div>
            <div className="mt-0.5 text-[10px] text-subtle">{node.sub}</div>
          </div>
        ))}
      </div>

      {/* Transport & Security bar */}
      <div className="mt-3 grid grid-cols-1 gap-2 border-t border-dashed border-border pt-3 sm:grid-cols-3">
        <div className="flex items-center gap-1.5 rounded-md border border-border bg-surface/60 px-2.5 py-1.5 text-[10px] text-muted">
          <ShieldCheck className="h-3 w-3 shrink-0 text-accent" aria-hidden="true" />
          <span>4-tier RBAC</span>
        </div>
        <div className="flex items-center gap-1.5 rounded-md border border-border bg-surface/60 px-2.5 py-1.5 text-[10px] text-muted">
          <Radio className="h-3 w-3 shrink-0 text-accent" aria-hidden="true" />
          <span>Socket.IO Chat</span>
        </div>
        <div className="flex items-center gap-1.5 rounded-md border border-border bg-surface/60 px-2.5 py-1.5 text-[10px] text-muted">
          <Video className="h-3 w-3 shrink-0 text-accent" aria-hidden="true" />
          <span>WebRTC Calls</span>
        </div>
      </div>

      {/* Auth + Testing readout */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-surface/40 px-3 py-2 text-[10px] text-subtle">
        <span className="flex items-center gap-1.5">
          <Lock className="h-3 w-3 text-muted" aria-hidden="true" />
          JWT Rotation · OAuth · Rate Limit
        </span>
        <span className="flex items-center gap-1 text-accent">
          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
          264 test files
        </span>
      </div>
    </div>
  );
}

export function DevynixSchematic() {
  return (
    <div className="rounded-xl border border-border bg-bg p-4 font-mono text-[11px] sm:p-5">
      {/* Top chrome */}
      <div className="mb-3.5 flex items-center justify-between border-b border-border pb-3">
        <div className="flex items-center gap-2 text-fg">
          <Cpu className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
          <span className="font-medium">provider.rotation</span>
        </div>
        <div className="flex items-center gap-1.5 text-[10px] text-subtle">
          <Activity className="h-3 w-3 text-accent" aria-hidden="true" />
          <span>failover ready</span>
        </div>
      </div>

      {/* LLM Failover Pipeline — stacked on <sm so no dangling arrow */}
      <div className="flex flex-col items-stretch gap-1.5 text-[10px] sm:flex-row sm:items-center sm:gap-1.5">
        <span className="rounded-md border border-accent/40 bg-accent/10 px-2.5 py-1.5 text-center text-accent sm:flex-1 sm:px-2 sm:py-1">
          1. GitHub Models
        </span>
        <span className="flex justify-center text-subtle" aria-hidden="true">
          <ArrowDown className="h-3 w-3 sm:hidden" />
          <ArrowRight className="hidden h-3 w-3 sm:block" />
        </span>
        <span className="rounded-md border border-border bg-surface px-2.5 py-1.5 text-center text-muted sm:flex-1 sm:px-2 sm:py-1">
          2. Groq
        </span>
        <span className="flex justify-center text-subtle" aria-hidden="true">
          <ArrowDown className="h-3 w-3 sm:hidden" />
          <ArrowRight className="hidden h-3 w-3 sm:block" />
        </span>
        <span className="rounded-md border border-border bg-surface px-2.5 py-1.5 text-center text-muted sm:flex-1 sm:px-2 sm:py-1">
          3. Gemini API
        </span>
      </div>

      {/* Minimal Monaco-style valid Mongoose snippet diff */}
      <div className="mt-3.5 overflow-hidden rounded-lg border border-border bg-surface">
        <div className="flex items-center justify-between border-b border-border px-3 py-1.5 text-[10px] text-subtle">
          <span className="flex items-center gap-1.5">
            <GitBranch className="h-3 w-3" aria-hidden="true" />
            <span>user.service.js</span>
          </span>
          <span className="flex items-center gap-1 text-accent">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            Inline fix
          </span>
        </div>
        <div className="space-y-1 p-3 text-[10.5px] leading-relaxed">
          <div className="flex gap-2.5 text-subtle">
            <span className="w-4 shrink-0 select-none text-right">14</span>
            <span>export async function getUser(email) {'{'}</span>
          </div>
          <div className="flex gap-2.5 rounded bg-red-500/10 px-1 text-red-700 dark:text-red-400">
            <span className="w-4 shrink-0 select-none text-right opacity-80">15</span>
            <span className="break-all sm:break-normal">- const user = await User.findOne({'{ email }'});</span>
          </div>
          <div className="flex gap-2.5 rounded bg-accent/10 px-1 text-accent">
            <span className="w-4 shrink-0 select-none text-right opacity-80">15</span>
            <span className="break-all sm:break-normal">
              + const user = await User.findOne({'{ email }'}).select(&apos;name role&apos;).lean();
            </span>
          </div>
          <div className="flex gap-2.5 text-subtle">
            <span className="w-4 shrink-0 select-none text-right">16</span>
            <span>return user; {'}'}</span>
          </div>
        </div>
      </div>

      {/* Polyglot tags */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[10px] text-subtle">
        <span>TS · JS · Python · Go · Rust · +3</span>
        <span className="text-muted">Monaco Editor</span>
      </div>
    </div>
  );
}

/**
 * Framed browser preview used on the main project cards.
 * Displays a real screenshot when `project.previewImage` is provided,
 * otherwise cleanly falls back to the schematic view.
 */
export function ProjectPreviewFrame({ project }) {
  const host = project.liveUrl.replace(/^https?:\/\//, '');

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-bg transition-colors duration-200 group-hover:border-border-strong">
      {/* Minimal Browser Chrome */}
      <div className="flex items-center justify-between gap-3 border-b border-border bg-surface/80 px-3.5 py-2.5">
        <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
          <span className="h-2.5 w-2.5 rounded-full bg-border-strong" />
        </div>
        <div className="min-w-0 flex-1 truncate rounded-md border border-border bg-bg px-2.5 py-1 text-center font-mono text-[10px] text-subtle">
          {host}
        </div>
        <ExternalLink className="h-3 w-3 shrink-0 text-subtle" aria-hidden="true" />
      </div>

      {project.previewImage ? (
        <div className="aspect-[16/10] w-full overflow-hidden bg-surface">
          <img
            src={project.previewImage}
            alt={`${project.title} — ${project.subtitle} preview`}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      ) : (
        <div className="p-3 sm:p-4">
          {project.id === 'aurora' ? <AuroraSchematic /> : <DevynixSchematic />}
        </div>
      )}
    </div>
  );
}

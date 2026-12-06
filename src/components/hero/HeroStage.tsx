import { ArrowUpRight, Cpu, Layers, Terminal } from 'lucide-react';
import profile from '../../data/profile.json';

/**
 * Architectural hero specification panel.
 * Designed as an isolated slot that can later be swapped for a Three.js /
 * React Three Fiber cinematic canvas without altering HeroSection layout.
 */
export function HeroStage() {
  return (
    <aside
      aria-label="Engineering profile snapshot"
      className="surface-card relative overflow-hidden rounded-2xl p-6"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#8B5CF6]/60 to-transparent"
      />

      <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
        <div className="flex items-center gap-2">
          <Terminal className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
          <span className="font-mono-tech text-xs text-zinc-300">
            profile.snapshot
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono-tech text-[11px] text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
          Open to Remote
        </span>
      </div>

      <dl className="mt-5 space-y-4 text-sm">
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.05] pb-3.5">
          <dt className="text-zinc-500">Current Role</dt>
          <dd className="text-right font-medium text-zinc-100">
            Independent AI Engineer
            <span className="block text-xs font-normal text-zinc-400">
              Pardis Technology Park ecosystem
            </span>
          </dd>
        </div>

        <div className="flex items-start justify-between gap-4 border-b border-white/[0.05] pb-3.5">
          <dt className="text-zinc-500">Graduate Study</dt>
          <dd className="text-right font-medium text-zinc-100">
            M.Sc. Artificial Intelligence
            <span className="block text-xs font-normal text-zinc-400">
              Shahid Beheshti Univ. · In Progress
            </span>
          </dd>
        </div>

        <div className="flex items-start justify-between gap-4 border-b border-white/[0.05] pb-3.5">
          <dt className="text-zinc-500">Core Focus</dt>
          <dd className="flex flex-wrap justify-end gap-1.5">
            {['LLMs', 'RAG', 'MCP', 'AI Agents', 'Local AI'].map((item) => (
              <span
                key={item}
                className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono-tech text-[11px] text-zinc-300"
              >
                {item}
              </span>
            ))}
          </dd>
        </div>

        <div className="flex items-start justify-between gap-4">
          <dt className="text-zinc-500">Workflow</dt>
          <dd className="text-right text-xs leading-relaxed text-zinc-300">
            Claude Code · OpenAI Codex
            <span className="block text-zinc-400">Iterative agent loops</span>
          </dd>
        </div>
      </dl>

      <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/[0.07] pt-4">
        <a
          href="#projects"
          className="group flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5 text-xs text-zinc-300 transition-colors hover:border-[#8B5CF6]/40 hover:text-white"
        >
          <span className="flex items-center gap-2">
            <Layers className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
            <span>3 AI Prototypes</span>
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-200" />
        </a>

        <a
          href="#ask-ai"
          className="group flex items-center justify-between rounded-xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-2.5 text-xs text-zinc-300 transition-colors hover:border-[#8B5CF6]/40 hover:text-white"
        >
          <span className="flex items-center gap-2">
            <Cpu className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
            <span>Ask Amir AI</span>
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-zinc-200" />
        </a>
      </div>

      <p className="mt-4 font-mono-tech text-[11px] text-zinc-500">
        {profile.identity.location}
      </p>
    </aside>
  );
}

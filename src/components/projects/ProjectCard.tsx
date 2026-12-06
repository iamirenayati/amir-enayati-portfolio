import {
  ArrowUpRight,
  BookOpen,
  Brain,
  Building2,
  Database,
  Github,
  Headset,
  HeartPulse,
  Mail,
  MapPin,
  Mic,
} from 'lucide-react';
import type { ProjectIconKey, ProjectItem } from '../../types/portfolio';

const ICON_MAP: Record<ProjectIconKey, typeof Headset> = {
  headset: Headset,
  database: Database,
  mic: Mic,
  brain: Brain,
  mail: Mail,
  map: MapPin,
  building: Building2,
  'heart-pulse': HeartPulse,
  'book-open': BookOpen,
};

interface ProjectCardProps {
  project: ProjectItem;
  compact?: boolean;
}

/**
 * Modular, future-extensible project card.
 * V1 renders clean typography, icon, honest status badge, and tags.
 * Later, populating `project.media` or `project.links` in profile.json
 * renders screenshots/video and repo/demo links without redesigning the grid.
 */
export function ProjectCard({ project, compact = false }: ProjectCardProps) {
  const Icon = ICON_MAP[project.icon] ?? Database;

  return (
    <article className="surface-card flex h-full flex-col justify-between rounded-2xl p-6">
      <div>
        {project.media?.imageUrl ? (
          <div className="mb-5 overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B0B10]">
            <img
              src={project.media.imageUrl}
              alt={project.media.alt ?? `${project.title} preview`}
              loading="lazy"
              className="aspect-video w-full object-cover"
            />
          </div>
        ) : null}

        <div className="flex items-start justify-between gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#8B5CF6]/25 bg-[#8B5CF6]/10 text-[#8B5CF6]">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </div>

          <span
            className={
              project.isPreLaunch
                ? 'rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 font-mono-tech text-[11px] text-amber-300'
                : 'rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-0.5 font-mono-tech text-[11px] text-zinc-400'
            }
          >
            {project.statusBadge}
          </span>
        </div>

        <h3 className="mt-5 text-lg font-semibold tracking-tight text-white">
          {project.title}
        </h3>
        {!compact ? (
          <p className="mt-1 text-xs font-medium text-[#8B5CF6]">
            {project.subtitle}
          </p>
        ) : null}

        <p className="mt-3 text-sm leading-relaxed text-zinc-300">
          {project.description}
        </p>
      </div>

      <div className="mt-6">
        <ul className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-white/[0.07] bg-white/[0.025] px-2 py-0.5 font-mono-tech text-[11px] text-zinc-400"
            >
              {tag}
            </li>
          ))}
        </ul>

        {project.links?.githubUrl || project.links?.liveDemoUrl ? (
          <div className="mt-4 flex flex-wrap gap-3 border-t border-white/[0.06] pt-4 text-xs">
            {project.links.githubUrl ? (
              <a
                href={project.links.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-zinc-300 transition-colors hover:text-white"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Repository</span>
              </a>
            ) : null}
            {project.links.liveDemoUrl ? (
              <a
                href={project.links.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#8B5CF6] transition-colors hover:text-violet-300"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}

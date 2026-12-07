import {
  ArrowUpRight,
  Database,
  FileCode2,
  Github,
  Headset,
  Mic,
} from 'lucide-react';
import type { ProjectIconKey, ProjectItem } from '../../types/portfolio';
import { ArchitectureSchematic } from './ArchitectureSchematic';

const FEATURED_ICON_MAP: Partial<Record<ProjectIconKey, typeof Headset>> = {
  headset: Headset,
  database: Database,
  mic: Mic,
};

interface ProjectShowcaseProps {
  project: ProjectItem;
  indexNumber: string;
  reverse?: boolean;
  onInspect: (project: ProjectItem) => void;
}

/**
 * Editorial flagship showcase plate with asymmetric layout,
 * real-media-ready slot, bespoke architecture schematic, and Case Study trigger.
 */
export function ProjectShowcase({
  project,
  indexNumber,
  reverse = false,
  onInspect,
}: ProjectShowcaseProps) {
  const Icon = FEATURED_ICON_MAP[project.icon] ?? FileCode2;
  const firstScreenshot = project.media?.screenshots?.[0];

  return (
    <article className="gsap-reveal border-t border-white/[0.1] py-12 lg:py-16">
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Dossier Column */}
        <div
          className={`lg:col-span-6 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono-tech text-xs font-medium tracking-[0.16em] text-[#8B5CF6]">
              {indexNumber}
            </span>
            <span className="h-px w-5 bg-white/20" aria-hidden="true" />
            <span className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-zinc-400">
              {project.statusBadge}
            </span>
          </div>

          <div className="mt-5 flex items-center gap-3.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 text-[#8B5CF6]">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-[#F3F3F7] sm:text-3xl">
                {project.title}
              </h3>
              <p className="text-sm font-medium text-[#A4A4B3]">
                {project.subtitle}
              </p>
            </div>
          </div>

          <p className="mt-5 max-w-[56ch] text-sm leading-relaxed text-zinc-300 sm:text-base">
            {project.description}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="border border-white/[0.09] bg-[#0B0B11] px-2.5 py-1 font-mono-tech text-[11px] text-zinc-300"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onInspect(project)}
              className="inline-flex min-h-[42px] items-center gap-2 border border-white/20 bg-[#0B0B11] px-4 py-2 font-mono-tech text-xs uppercase tracking-[0.12em] text-[#F3F3F7] transition-colors hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/15"
            >
              <span>Inspect Case Study</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
            </button>

            {project.links?.githubUrl ? (
              <a
                href={project.links.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 font-mono-tech text-xs text-[#A4A4B3] transition-colors hover:text-white"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Repository</span>
              </a>
            ) : null}

            {project.links?.liveDemoUrl ? (
              <a
                href={project.links.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1 font-mono-tech text-xs text-[#8B5CF6] transition-colors hover:text-violet-300"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>

        {/* Visual / Architecture Column */}
        <div
          className={`lg:col-span-6 ${reverse ? 'lg:order-1' : 'lg:order-2'}`}
        >
          {firstScreenshot || project.media?.imageUrl ? (
            <figure className="overflow-hidden border border-white/[0.1] bg-[#0B0B11]">
              <img
                src={firstScreenshot?.url ?? project.media?.imageUrl}
                alt={
                  firstScreenshot?.alt ??
                  project.media?.alt ??
                  `${project.title} screenshot`
                }
                loading="lazy"
                className="aspect-video w-full object-cover"
              />
            </figure>
          ) : project.caseStudy?.diagramType ? (
            <ArchitectureSchematic
              type={project.caseStudy.diagramType}
              title={project.title}
            />
          ) : null}
        </div>
      </div>
    </article>
  );
}

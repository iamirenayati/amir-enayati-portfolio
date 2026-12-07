import {
  ArrowUpRight,
  Database,
  FileCode2,
  Github,
  Headset,
  Mic,
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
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

export function ProjectShowcase({
  project,
  indexNumber,
  reverse = false,
  onInspect,
}: ProjectShowcaseProps) {
  const { ui } = useLanguage();
  const Icon = FEATURED_ICON_MAP[project.icon] ?? FileCode2;
  const firstScreenshot = project.media?.screenshots?.[0];

  return (
    <article className="gsap-reveal border-t border-border py-12 lg:py-16">
      <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <div
          className={`lg:col-span-6 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono-tech text-[13px] font-semibold tracking-[0.14em] text-primary">
              {indexNumber}
            </span>
            <span className="h-px w-5 bg-input" aria-hidden="true" />
            <span className="font-mono-tech text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
              {project.statusBadge}
            </span>
          </div>

          <div className="mt-5 flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center border border-primary/50 bg-primary/10 text-primary">
              <Icon className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-card-foreground sm:text-3xl">
                {project.title}
              </h3>
              <p className="text-sm font-semibold text-muted-foreground sm:text-base">
                {project.subtitle}
              </p>
            </div>
          </div>

          <p className="mt-5 max-w-[56ch] text-base leading-relaxed text-foreground">
            {project.description}
          </p>

          <ul className="mt-6 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="border border-input/80 bg-sidebar px-3 py-1 font-mono-tech text-xs font-medium text-secondary-foreground dark:text-foreground"
              >
                {tag}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onInspect(project)}
              className="inline-flex min-h-[44px] items-center gap-2 border border-input bg-popover px-4.5 py-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-card-foreground shadow-[0_1px_2px_rgba(20,20,19,0.05)] transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground sm:text-[13px]"
            >
              <span>{ui.projects.inspectCaseStudy}</span>
              <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
            </button>

            {project.links?.githubUrl ? (
              <a
                href={project.links.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 font-mono-tech text-xs text-foreground transition-colors hover:text-primary"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{ui.projects.repository}</span>
              </a>
            ) : null}

            {project.links?.liveDemoUrl ? (
              <a
                href={project.links.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1 font-mono-tech text-xs text-primary transition-opacity hover:opacity-80"
              >
                <span>{ui.projects.liveDemo}</span>
                <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
              </a>
            ) : null}
          </div>
        </div>

        <div
          className={`lg:col-span-6 ${reverse ? 'lg:order-1' : 'lg:order-2'}`}
        >
          {firstScreenshot || project.media?.imageUrl ? (
            <figure className="overflow-hidden border border-border bg-sidebar">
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

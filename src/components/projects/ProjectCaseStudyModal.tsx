import { useEffect, useId, useRef } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { ProjectItem } from '../../types/portfolio';
import { ArchitectureSchematic } from './ArchitectureSchematic';

interface ProjectCaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

/**
 * Accessible native <dialog> case-study viewer supporting screenshots, video demos,
 * architecture schematics, implementation status, and repository/live links.
 */
export function ProjectCaseStudyModal({
  project,
  onClose,
}: ProjectCaseStudyModalProps) {
  const { ui } = useLanguage();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  const screenshots = project?.media?.screenshots ?? [];
  const videoSrc = project?.media?.videoDemoUrl ?? project?.media?.videoUrl;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      className="case-study-dialog m-auto max-h-[90dvh] w-[min(94vw,860px)] overflow-y-auto border border-input bg-popover p-0 text-popover-foreground shadow-2xl"
    >
      {project ? (
        <div className="p-6 sm:p-8 lg:p-10">
          <div className="flex items-start justify-between gap-4 border-b border-border pb-5">
            <div>
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                {project.statusBadge}
              </p>
              <h2
                id={titleId}
                className="font-display mt-2 text-2xl font-bold tracking-tight text-card-foreground sm:text-3xl"
              >
                {project.title}
              </h2>
              <p className="mt-1 text-base font-medium text-muted-foreground">{project.subtitle}</p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label={ui.caseStudyModal.closeAria}
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center border border-input bg-sidebar text-card-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-6 space-y-7">
            <div>
              <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                {ui.caseStudyModal.overview}
              </h3>
              <p className="mt-2.5 text-base leading-relaxed text-foreground">
                {project.caseStudy?.overview ?? project.description}
              </p>
            </div>

            {screenshots.length > 0 || project.media?.imageUrl || videoSrc ? (
              <div className="space-y-4">
                <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
                  {ui.caseStudyModal.visualMedia}
                </h3>
                {videoSrc ? (
                  <video
                    controls
                    src={videoSrc}
                    className="w-full border border-border bg-sidebar"
                  />
                ) : null}
                {project.media?.imageUrl ? (
                  <img
                    src={project.media.imageUrl}
                    alt={project.media.alt ?? `${project.title} screenshot`}
                    className="w-full border border-border object-cover"
                  />
                ) : null}
                {screenshots.map((shot) => (
                  <figure key={shot.url} className="border border-border bg-sidebar">
                    <img src={shot.url} alt={shot.alt} className="w-full object-cover" />
                    {shot.caption ? (
                      <figcaption className="px-4 py-2 font-mono-tech text-xs text-muted-foreground">
                        {shot.caption}
                      </figcaption>
                    ) : null}
                  </figure>
                ))}
              </div>
            ) : null}

            {project.caseStudy?.diagramType ? (
              <div>
                <h3 className="mb-3 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  {ui.caseStudyModal.architectureFlow}
                </h3>
                <ArchitectureSchematic
                  type={project.caseStudy.diagramType}
                  title={project.title}
                />
                <ol className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {project.caseStudy.architectureSteps.map((step, idx) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 border border-border bg-sidebar p-3.5 text-sm leading-relaxed text-card-foreground"
                    >
                      <span dir="ltr" className="ltr-tech font-semibold text-primary">
                        0{idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}

            {project.caseStudy?.technicalHighlights.length ? (
              <div>
                <h3 className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  {ui.caseStudyModal.technicalHighlights}
                </h3>
                <ul className="mt-3 space-y-2">
                  {project.caseStudy.technicalHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[15px] leading-relaxed text-foreground sm:text-base"
                    >
                      <span
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-primary"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="border border-input/80 bg-sidebar p-4">
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                {ui.caseStudyModal.implementationStatus}
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-foreground sm:text-[15px]">
                {project.caseStudy?.implementationStatus ?? project.statusBadge}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
              <ul className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="border border-input/70 bg-sidebar px-3 py-1 font-mono-tech text-xs font-medium text-foreground"
                  >
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3">
                {project.links?.githubUrl ? (
                  <a
                    href={project.links.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-2 border border-border px-3.5 py-1.5 text-xs text-card-foreground transition-colors hover:border-primary hover:text-primary"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{ui.caseStudyModal.github}</span>
                  </a>
                ) : null}
                {project.links?.liveDemoUrl ? (
                  <a
                    href={project.links.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 bg-primary px-3.5 py-1.5 text-xs font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                  >
                    <span>{ui.caseStudyModal.liveDemo}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" aria-hidden="true" />
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[38px] items-center border border-border bg-sidebar px-4 py-1.5 font-mono-tech text-xs uppercase tracking-wider text-card-foreground transition-colors hover:border-primary hover:text-primary"
                >
                  {ui.caseStudyModal.close}
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}

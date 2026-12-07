import { useEffect, useId, useRef } from 'react';
import { ArrowUpRight, Github, X } from 'lucide-react';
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
      className="case-study-dialog m-auto max-h-[90dvh] w-[min(94vw,860px)] overflow-y-auto border border-white/20 bg-[#0B0B11] p-0 text-[#F3F3F7] shadow-2xl"
    >
      {project ? (
        <div className="p-6 sm:p-8 lg:p-10">
          <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
            <div>
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#8B5CF6]">
                {project.statusBadge}
              </p>
              <h2
                id={titleId}
                className="font-display mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
              >
                {project.title}
              </h2>
              <p className="mt-1 text-sm text-[#A4A4B3]">{project.subtitle}</p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center border border-white/15 bg-[#050508] text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="mt-6 space-y-7">
            {/* Overview */}
            <div>
              <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                Overview
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-200 sm:text-base">
                {project.caseStudy?.overview ?? project.description}
              </p>
            </div>

            {/* Real screenshots / video demo slots (never fabricated) */}
            {screenshots.length > 0 || project.media?.imageUrl || videoSrc ? (
              <div className="space-y-4">
                <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                  Visual Media
                </h3>
                {videoSrc ? (
                  <video
                    controls
                    src={videoSrc}
                    className="w-full border border-white/10 bg-[#050508]"
                  />
                ) : null}
                {project.media?.imageUrl ? (
                  <img
                    src={project.media.imageUrl}
                    alt={project.media.alt ?? `${project.title} screenshot`}
                    className="w-full border border-white/10 object-cover"
                  />
                ) : null}
                {screenshots.map((shot) => (
                  <figure key={shot.url} className="border border-white/10 bg-[#050508]">
                    <img src={shot.url} alt={shot.alt} className="w-full object-cover" />
                    {shot.caption ? (
                      <figcaption className="px-4 py-2 font-mono-tech text-xs text-zinc-400">
                        {shot.caption}
                      </figcaption>
                    ) : null}
                  </figure>
                ))}
              </div>
            ) : null}

            {/* Architecture Diagram */}
            {project.caseStudy?.diagramType ? (
              <div>
                <h3 className="mb-3 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                  Architecture Flow
                </h3>
                <ArchitectureSchematic
                  type={project.caseStudy.diagramType}
                  title={project.title}
                />
                <ol className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {project.caseStudy.architectureSteps.map((step, idx) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 border border-white/[0.08] bg-[#050508] p-3 text-xs leading-relaxed text-zinc-300"
                    >
                      <span className="font-mono-tech text-[#8B5CF6]">
                        0{idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}

            {/* Technical Highlights */}
            {project.caseStudy?.technicalHighlights.length ? (
              <div>
                <h3 className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-zinc-400">
                  Technical Highlights
                </h3>
                <ul className="mt-3 space-y-2">
                  {project.caseStudy.technicalHighlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-zinc-200"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#8B5CF6]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            {/* Honest Implementation Status */}
            <div className="border border-white/[0.1] bg-[#050508] p-4">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[#8B5CF6]">
                Implementation Status
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-300 sm:text-sm">
                {project.caseStudy?.implementationStatus ?? project.statusBadge}
              </p>
            </div>

            {/* Tags & Optional Links */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-5">
              <ul className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="border border-white/[0.1] bg-[#050508] px-2.5 py-1 font-mono-tech text-[11px] text-zinc-300"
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
                    className="inline-flex min-h-[38px] items-center gap-2 border border-white/15 px-3.5 py-1.5 text-xs text-zinc-200 transition-colors hover:border-white/40 hover:text-white"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                ) : null}
                {project.links?.liveDemoUrl ? (
                  <a
                    href={project.links.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center gap-1.5 bg-[#8B5CF6] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-violet-500"
                  >
                    <span>Live Demo</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[38px] items-center border border-white/15 px-4 py-1.5 font-mono-tech text-xs uppercase tracking-wider text-zinc-300 transition-colors hover:border-white/40 hover:text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </dialog>
  );
}

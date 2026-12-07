import { useState } from 'react';
import { Brain, Mail, MapPin } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { ProjectIconKey, ProjectItem } from '../../types/portfolio';
import { ProjectCaseStudyModal } from '../projects/ProjectCaseStudyModal';
import { ProjectShowcase } from '../projects/ProjectShowcase';
import { SectionHeader } from '../ui/SectionHeader';

const ADDITIONAL_ICON_MAP: Partial<Record<ProjectIconKey, typeof Brain>> = {
  brain: Brain,
  mail: Mail,
  map: MapPin,
};

export function ProjectsSection() {
  const { profile, ui } = useLanguage();
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  const allProjects = profile.projects as ProjectItem[];
  const featured = allProjects.filter((p) => p.category === 'featured');
  const additional = allProjects.filter((p) => p.category === 'additional');
  const selectedProject =
    allProjects.find((p) => p.id === selectedProjectId) ?? null;

  return (
    <section
      id="projects"
      className="border-b border-border py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="gsap-reveal">
          <SectionHeader
            index={ui.projects.index}
            eyebrow={ui.projects.eyebrow}
            title={ui.projects.title}
            subtitle={ui.projects.subtitle}
          />
        </div>

        <div>
          {featured.map((project, idx) => (
            <ProjectShowcase
              key={project.id}
              project={project}
              indexNumber={`${ui.projects.exhibitPrefix} 0${idx + 1}`}
              reverse={idx % 2 === 1}
              onInspect={(p) => setSelectedProjectId(p.id)}
            />
          ))}
        </div>

        <div className="gsap-reveal mt-16 border-t border-border pt-12">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-mono-tech text-[13px] font-semibold uppercase tracking-[0.16em] text-primary">
              {ui.projects.additionalHeading}
            </h3>
            <span className="font-mono-tech text-xs font-medium text-muted-foreground">
              {ui.projects.additionalSubheading}
            </span>
          </div>

          <div className="grid divide-y divide-border border border-border bg-sidebar/70 shadow-[0_1px_2px_rgba(20,20,19,0.04)] lg:grid-cols-3 lg:divide-x rtl:lg:divide-x-reverse lg:divide-y-0">
            {additional.map((project) => {
              const Icon = ADDITIONAL_ICON_MAP[project.icon] ?? Brain;
              return (
                <article
                  key={project.id}
                  className="flex flex-col justify-between p-6 transition-colors hover:bg-popover"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <Icon className="h-4 w-4 text-primary" aria-hidden="true" />
                      <span className="font-mono-tech text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground">
                        {project.statusBadge}
                      </span>
                    </div>
                    <h4 className="font-display mt-4 text-xl font-bold text-card-foreground">
                      {project.title}
                    </h4>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-foreground">
                      {project.description}
                    </p>
                  </div>

                  <ul className="mt-6 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="border border-input/70 bg-background px-2.5 py-0.5 font-mono-tech text-xs font-medium text-foreground"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </div>
      </div>

      <ProjectCaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProjectId(null)}
      />
    </section>
  );
}

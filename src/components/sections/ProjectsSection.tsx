import { useState } from 'react';
import { Brain, Mail, MapPin } from 'lucide-react';
import profile from '../../data/profile.json';
import type { ProjectIconKey, ProjectItem } from '../../types/portfolio';
import { ProjectCaseStudyModal } from '../projects/ProjectCaseStudyModal';
import { ProjectShowcase } from '../projects/ProjectShowcase';
import { SectionHeader } from '../ui/SectionHeader';

const allProjects = profile.projects as ProjectItem[];

const ADDITIONAL_ICON_MAP: Partial<Record<ProjectIconKey, typeof Brain>> = {
  brain: Brain,
  mail: Mail,
  map: MapPin,
};

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const featured = allProjects.filter((p) => p.category === 'featured');
  const additional = allProjects.filter((p) => p.category === 'additional');

  return (
    <section
      id="projects"
      className="border-b border-white/[0.08] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="gsap-reveal">
          <SectionHeader
            index="02 / 07"
            eyebrow="Selected AI Portfolio"
            title="Flagship AI prototypes &amp; system architectures"
            subtitle="Open-source-based and local AI prototypes engineered around agentic RAG, read-only Text-to-SQL safety, and MCP workflows. Select any showcase to inspect its full case study."
          />
        </div>

        <div>
          {featured.map((project, idx) => (
            <ProjectShowcase
              key={project.id}
              project={project}
              indexNumber={`EXHIBIT 0${idx + 1}`}
              reverse={idx % 2 === 1}
              onInspect={setSelectedProject}
            />
          ))}
        </div>

        {/* Additional Applied Projects — Clean Architectural Ledger */}
        <div className="gsap-reveal mt-16 border-t border-white/[0.12] pt-12">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[#8B5CF6]">
              Additional Applied Projects
            </h3>
            <span className="font-mono-tech text-[11px] text-zinc-500">
              Thesis · Workflow Automation · Operational Analytics
            </span>
          </div>

          <div className="grid divide-y divide-white/[0.08] border-y border-white/[0.08] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
            {additional.map((project) => {
              const Icon = ADDITIONAL_ICON_MAP[project.icon] ?? Brain;
              return (
                <article
                  key={project.id}
                  className="flex flex-col justify-between p-6 transition-colors hover:bg-[#0B0B11]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <Icon className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                      <span className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-zinc-400">
                        {project.statusBadge}
                      </span>
                    </div>
                    <h4 className="font-display mt-4 text-xl font-bold text-[#F3F3F7]">
                      {project.title}
                    </h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#A4A4B3]">
                      {project.description}
                    </p>
                  </div>

                  <ul className="mt-6 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="border border-white/[0.08] px-2 py-0.5 font-mono-tech text-[10px] text-zinc-400"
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
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

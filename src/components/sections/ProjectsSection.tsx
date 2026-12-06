import profile from '../../data/profile.json';
import type { ProjectItem } from '../../types/portfolio';
import { ProjectCard } from '../projects/ProjectCard';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

const allProjects = profile.projects as ProjectItem[];

export function ProjectsSection() {
  const featured = allProjects.filter((p) => p.category === 'featured');
  const additional = allProjects.filter((p) => p.category === 'additional');

  return (
    <section
      id="projects"
      className="border-b border-white/[0.06] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="03 · Selected AI Projects"
            title="Applied AI prototypes &amp; engineering builds"
            subtitle="Modular prototypes spanning agentic RAG, SQL safety for business intelligence, local privacy-first AI, and workflow automation."
          />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.05}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12} className="mt-12">
          <h3 className="mb-5 font-mono-tech text-xs uppercase tracking-[0.16em] text-zinc-400">
            Additional Applied Projects
          </h3>
          <div className="grid gap-5 md:grid-cols-3">
            {additional.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

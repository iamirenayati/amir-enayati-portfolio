import { FlaskConical } from 'lucide-react';
import profile from '../../data/profile.json';
import type { ProjectItem } from '../../types/portfolio';
import { ProjectCard } from '../projects/ProjectCard';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

const prototypes = (profile.projects as ProjectItem[]).filter(
  (p) => p.category === 'prototype'
);

export function PrototypesSection() {
  return (
    <section
      id="prototypes"
      className="border-b border-white/[0.06] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="04 · Business Prototypes"
              title="Pre-launch product concepts"
              subtitle="Early-stage commercial product prototypes in exploration—presented transparently as pre-launch builds without fabricated screenshots or live claims."
            />
            <div className="mb-10 inline-flex w-fit items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 font-mono-tech text-xs text-amber-300">
              <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pre-launch · Not yet launched</span>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {prototypes.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.05}>
              <ProjectCard project={project} compact />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

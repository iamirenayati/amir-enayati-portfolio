import { BookOpen, Building2, FlaskConical, HeartPulse } from 'lucide-react';
import profile from '../../data/profile.json';
import type { ProjectIconKey, ProjectItem } from '../../types/portfolio';
import { SectionHeader } from '../ui/SectionHeader';

const prototypes = (profile.projects as ProjectItem[]).filter(
  (p) => p.category === 'prototype'
);

const PROTOTYPE_ICONS: Partial<Record<ProjectIconKey, typeof Building2>> = {
  building: Building2,
  'heart-pulse': HeartPulse,
  'book-open': BookOpen,
};

export function PrototypesSection() {
  return (
    <section
      id="prototypes"
      className="border-b border-white/[0.08] py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="gsap-reveal flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeader
            index="03 / 07"
            eyebrow="Business Prototypes"
            title="Pre-launch product concepts"
            subtitle="Early-stage commercial builds in exploration—documented transparently without fabricated screenshots or live launch claims."
          />

          <div className="mb-12 inline-flex w-fit items-center gap-2 border border-amber-500/35 bg-amber-500/10 px-3.5 py-2 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-amber-300 lg:mb-14">
            <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Pre-launch · Not yet launched</span>
          </div>
        </div>

        <div className="gsap-reveal grid divide-y divide-white/[0.08] border-y border-white/[0.1] md:grid-cols-3 md:divide-x md:divide-y-0">
          {prototypes.map((project, idx) => {
            const Icon = PROTOTYPE_ICONS[project.icon] ?? Building2;
            return (
              <article
                key={project.id}
                className="flex flex-col justify-between p-6 transition-colors hover:bg-[#0B0B11] sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-xs text-zinc-500">
                      0{idx + 1}
                    </span>
                    <Icon className="h-5 w-5 text-[#8B5CF6]" aria-hidden="true" />
                  </div>

                  <h3 className="font-display mt-6 text-2xl font-bold text-[#F3F3F7]">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#A4A4B3]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-white/[0.07] pt-4 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-amber-300/90">
                  {project.statusBadge}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

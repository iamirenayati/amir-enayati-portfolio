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
      className="border-b border-border py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="gsap-reveal flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <SectionHeader
            index="03 / 07"
            eyebrow="Business Prototypes"
            title="Pre-launch product concepts"
            subtitle="Early-stage commercial builds in exploration—documented transparently without fabricated screenshots or live launch claims."
          />

          <div className="mb-12 inline-flex w-fit items-center gap-2 border border-primary/60 bg-primary/10 px-4 py-2 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-primary lg:mb-14">
            <FlaskConical className="h-4 w-4" aria-hidden="true" />
            <span>Pre-launch · Not yet launched</span>
          </div>
        </div>

        <div className="gsap-reveal grid divide-y divide-border border border-border bg-sidebar/60 shadow-[0_1px_2px_rgba(20,20,19,0.04)] md:grid-cols-3 md:divide-x md:divide-y-0">
          {prototypes.map((project, idx) => {
            const Icon = PROTOTYPE_ICONS[project.icon] ?? Building2;
            return (
              <article
                key={project.id}
                className="flex flex-col justify-between p-6 transition-colors hover:bg-popover sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono-tech text-[13px] font-semibold text-muted-foreground">
                      0{idx + 1}
                    </span>
                    <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                  </div>

                  <h3 className="font-display mt-6 text-2xl font-bold text-card-foreground">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-foreground sm:text-base">
                    {project.description}
                  </p>
                </div>

                <div className="mt-8 border-t border-border pt-4 font-mono-tech text-xs font-semibold uppercase tracking-[0.12em] text-primary">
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

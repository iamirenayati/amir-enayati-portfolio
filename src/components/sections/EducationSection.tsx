import { Award, BookOpenCheck, GraduationCap, Languages } from 'lucide-react';
import profile from '../../data/profile.json';
import type { EducationItem, TrainingItem } from '../../types/portfolio';
import { OrgLogo } from '../ui/OrgLogo';
import { SectionHeader } from '../ui/SectionHeader';

const educationList = profile.education as EducationItem[];
const trainingList = profile.training as TrainingItem[];

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-border py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="gsap-reveal">
          <SectionHeader
            index="05 / 07"
            eyebrow="Education &amp; Credentials"
            title="Academic foundation &amp; research"
            subtitle="Graduate Artificial Intelligence studies paired with an Industrial Engineering degree, knowledge distillation manuscript, and applied certifications."
          />
        </div>

        <div className="gsap-reveal grid border border-border bg-popover/50 shadow-[0_1px_2px_rgba(20,20,19,0.04)] lg:grid-cols-12">
          <div className="border-b border-border p-6 sm:p-8 lg:col-span-6 lg:border-b-0 lg:border-r lg:p-10">
            <div className="flex items-center gap-2.5 font-mono-tech text-[13px] font-semibold uppercase tracking-[0.14em] text-primary">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <h3>Degrees</h3>
            </div>

            <div className="mt-6 divide-y divide-border">
              {educationList.map((edu) => {
                const isInProgress = edu.status === 'In Progress';
                return (
                  <article
                    key={edu.id}
                    className="flex items-start gap-4 py-5 first:pt-0 last:pb-0"
                  >
                    <OrgLogo
                      src={edu.logoUrl}
                      alt={edu.logoAlt ?? `${edu.institution} logo`}
                      size="md"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="font-display text-xl font-bold text-card-foreground sm:text-[1.35rem]">
                          {edu.degree}
                        </h4>
                        <span
                          className={
                            isInProgress
                              ? 'border border-primary/60 bg-primary/10 px-3 py-0.5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-primary'
                              : 'border border-emerald-700/40 bg-emerald-500/10 px-3 py-0.5 font-mono-tech text-xs font-semibold uppercase tracking-wider text-emerald-800 dark:border-emerald-500/45 dark:text-emerald-300'
                          }
                        >
                          {edu.status}
                        </span>
                      </div>
                      <p className="mt-1.5 text-[15px] font-semibold text-foreground">
                        {edu.institution}
                      </p>
                      <p className="mt-1 font-mono-tech text-[13px] font-medium text-muted-foreground">
                        {edu.period}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="mt-8 border-t border-border pt-6">
              <div className="flex items-center gap-2 font-mono-tech text-[13px] font-semibold uppercase tracking-[0.14em] text-primary">
                <Languages className="h-4 w-4" aria-hidden="true" />
                <span>Languages</span>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-4">
                {profile.languages.map((lang) => (
                  <div key={lang.name} className="border border-input/70 bg-sidebar p-4">
                    <dt className="text-[15px] font-semibold text-card-foreground">
                      {lang.name}
                    </dt>
                    <dd className="mt-1 text-[13px] font-medium text-muted-foreground">
                      {lang.proficiency}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="p-6 sm:p-8 lg:col-span-6 lg:p-10">
            <div>
              <div className="flex items-center gap-2.5 font-mono-tech text-[13px] font-semibold uppercase tracking-[0.14em] text-primary">
                <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                <h3>Research</h3>
              </div>

              <div className="mt-5">
                {profile.research.map((paper) => (
                  <article
                    key={paper.id}
                    className="border border-input/70 bg-sidebar p-5"
                  >
                    <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                      {paper.year} · {paper.status}
                    </p>
                    <h4 className="mt-2 font-display text-lg font-bold leading-snug text-card-foreground sm:text-xl">
                      {paper.title}
                    </h4>
                    <p className="mt-2 text-sm font-medium text-foreground">{paper.details}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-border pt-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 font-mono-tech text-[13px] font-semibold uppercase tracking-[0.14em] text-primary">
                  <Award className="h-4 w-4" aria-hidden="true" />
                  <h3>Selected Training &amp; Certifications</h3>
                </div>
                <OrgLogo
                  src="/logos/coursera.png"
                  alt="Coursera logo"
                  size="sm"
                />
              </div>

              <ul className="mt-4 divide-y divide-border">
                {trainingList.map((item) => (
                  <li key={item.id} className="py-3.5 first:pt-0 last:pb-0">
                    <p className="text-[15px] font-semibold text-card-foreground">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-sm text-muted-foreground">
                      {item.provider}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

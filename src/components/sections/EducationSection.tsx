import { Award, BookOpenCheck, GraduationCap, Languages } from 'lucide-react';
import profile from '../../data/profile.json';
import { SectionHeader } from '../ui/SectionHeader';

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

        <div className="gsap-reveal grid border-y border-border lg:grid-cols-12">
          <div className="border-b border-border py-8 lg:col-span-6 lg:border-b-0 lg:border-r lg:pr-10">
            <div className="flex items-center gap-2.5 font-mono-tech text-xs font-medium uppercase tracking-[0.16em] text-primary">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <h3>Degrees</h3>
            </div>

            <div className="mt-6 divide-y divide-border">
              {profile.education.map((edu) => {
                const isInProgress = edu.status === 'In Progress';
                return (
                  <article key={edu.id} className="py-5 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-display text-xl font-bold text-card-foreground">
                        {edu.degree}
                      </h4>
                      <span
                        className={
                          isInProgress
                            ? 'border border-primary/45 bg-primary/10 px-2.5 py-0.5 font-mono-tech text-[10px] font-medium uppercase tracking-wider text-primary'
                            : 'border border-emerald-700/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono-tech text-[10px] font-medium uppercase tracking-wider text-emerald-800 dark:border-emerald-500/35 dark:text-emerald-300'
                        }
                      >
                        {edu.status}
                      </span>
                    </div>
                    <p className="mt-1.5 text-sm font-medium text-foreground">
                      {edu.institution}
                    </p>
                    <p className="mt-1 font-mono-tech text-xs text-muted-foreground">
                      {edu.period}
                    </p>
                  </article>
                );
              })}
            </div>

            <div className="mt-8 border-t border-border pt-6">
              <div className="flex items-center gap-2 font-mono-tech text-xs font-medium uppercase tracking-[0.16em] text-primary">
                <Languages className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Languages</span>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-4">
                {profile.languages.map((lang) => (
                  <div key={lang.name} className="border border-border bg-sidebar p-3.5">
                    <dt className="text-sm font-semibold text-card-foreground">
                      {lang.name}
                    </dt>
                    <dd className="mt-0.5 text-xs text-muted-foreground">
                      {lang.proficiency}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="py-8 lg:col-span-6 lg:pl-10">
            <div>
              <div className="flex items-center gap-2.5 font-mono-tech text-xs font-medium uppercase tracking-[0.16em] text-primary">
                <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                <h3>Research</h3>
              </div>

              <div className="mt-5">
                {profile.research.map((paper) => (
                  <article
                    key={paper.id}
                    className="border border-border bg-sidebar p-5"
                  >
                    <p className="font-mono-tech text-[11px] font-medium uppercase tracking-[0.14em] text-primary">
                      {paper.year} · {paper.status}
                    </p>
                    <h4 className="mt-2 font-display text-lg font-bold leading-snug text-card-foreground">
                      {paper.title}
                    </h4>
                    <p className="mt-2 text-xs text-muted-foreground">{paper.details}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-border pt-6">
              <div className="flex items-center gap-2.5 font-mono-tech text-xs font-medium uppercase tracking-[0.16em] text-primary">
                <Award className="h-4 w-4" aria-hidden="true" />
                <h3>Selected Training &amp; Certifications</h3>
              </div>

              <ul className="mt-4 divide-y divide-border">
                {profile.training.map((item) => (
                  <li key={item.id} className="py-3.5 first:pt-0 last:pb-0">
                    <p className="text-sm font-semibold text-card-foreground">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-muted-foreground">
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

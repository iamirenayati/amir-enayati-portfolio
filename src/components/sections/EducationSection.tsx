import { Award, BookOpenCheck, GraduationCap, Languages } from 'lucide-react';
import profile from '../../data/profile.json';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-white/[0.06] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="05 · Education &amp; Credentials"
            title="Academic foundation, research &amp; selected training"
            subtitle="Graduate AI specialization built on an Industrial Engineering foundation, paired with reinforcement learning distillation research and applied certifications."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Degrees */}
          <Reveal className="lg:col-span-6" delay={0.04}>
            <div className="surface-card h-full rounded-2xl p-6">
              <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
                <GraduationCap className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                <h3>Degrees</h3>
              </div>

              <div className="mt-5 space-y-4">
                {profile.education.map((edu) => {
                  const isInProgress = edu.status === 'In Progress';
                  return (
                    <article
                      key={edu.id}
                      className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-base font-semibold text-white">
                          {edu.degree}
                        </h4>
                        <span
                          className={
                            isInProgress
                              ? 'rounded-full border border-[#8B5CF6]/40 bg-[#8B5CF6]/15 px-2.5 py-0.5 font-mono-tech text-[11px] text-violet-200'
                              : 'rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono-tech text-[11px] text-emerald-300'
                          }
                        >
                          {edu.status}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-zinc-300">
                        {edu.institution}
                      </p>
                      <p className="mt-1 font-mono-tech text-xs text-zinc-500">
                        {edu.period}
                      </p>
                    </article>
                  );
                })}
              </div>

              <div className="mt-6 border-t border-white/[0.07] pt-5">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-zinc-300">
                  <Languages className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                  <span>Languages</span>
                </div>
                <dl className="mt-3 grid grid-cols-2 gap-3 text-sm">
                  {profile.languages.map((lang) => (
                    <div
                      key={lang.name}
                      className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5"
                    >
                      <dt className="font-medium text-white">{lang.name}</dt>
                      <dd className="mt-0.5 text-xs text-zinc-400">
                        {lang.proficiency}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Reveal>

          {/* Research & Training */}
          <Reveal className="lg:col-span-6" delay={0.08}>
            <div className="flex h-full flex-col gap-6">
              <div className="surface-card rounded-2xl p-6">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
                  <BookOpenCheck className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  <h3>Research</h3>
                </div>
                <div className="mt-4 space-y-3">
                  {profile.research.map((paper) => (
                    <article
                      key={paper.id}
                      className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[#8B5CF6]">
                          {paper.year} · {paper.status}
                        </span>
                      </div>
                      <h4 className="mt-1.5 text-sm font-semibold leading-snug text-white sm:text-base">
                        {paper.title}
                      </h4>
                      <p className="mt-1.5 text-xs text-zinc-400">
                        {paper.details}
                      </p>
                    </article>
                  ))}
                </div>
              </div>

              <div className="surface-card flex-1 rounded-2xl p-6">
                <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
                  <Award className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  <h3>Selected Training &amp; Certifications</h3>
                </div>
                <ul className="mt-4 divide-y divide-white/[0.06]">
                  {profile.training.map((item) => (
                    <li key={item.id} className="py-3 first:pt-0 last:pb-0">
                      <p className="text-sm font-medium text-zinc-100">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-xs text-zinc-400">
                        {item.provider}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

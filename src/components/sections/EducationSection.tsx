import { Award, BookOpenCheck, GraduationCap, Languages } from 'lucide-react';
import profile from '../../data/profile.json';
import { SectionHeader } from '../ui/SectionHeader';

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-white/[0.08] py-20 lg:py-28"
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

        <div className="gsap-reveal grid border-y border-white/[0.1] lg:grid-cols-12">
          {/* Degrees & Languages */}
          <div className="border-b border-white/[0.08] py-8 lg:col-span-6 lg:border-b-0 lg:border-r lg:pr-10">
            <div className="flex items-center gap-2.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#8B5CF6]">
              <GraduationCap className="h-4 w-4" aria-hidden="true" />
              <h3>Degrees</h3>
            </div>

            <div className="mt-6 divide-y divide-white/[0.08]">
              {profile.education.map((edu) => {
                const isInProgress = edu.status === 'In Progress';
                return (
                  <article key={edu.id} className="py-5 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-display text-xl font-bold text-[#F3F3F7]">
                        {edu.degree}
                      </h4>
                      <span
                        className={
                          isInProgress
                            ? 'border border-[#8B5CF6]/50 bg-[#8B5CF6]/15 px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-violet-200'
                            : 'border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-emerald-300'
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

            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#8B5CF6]">
                <Languages className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Languages</span>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-4">
                {profile.languages.map((lang) => (
                  <div key={lang.name} className="border border-white/[0.08] bg-[#0B0B11] p-3.5">
                    <dt className="text-sm font-semibold text-[#F3F3F7]">
                      {lang.name}
                    </dt>
                    <dd className="mt-0.5 text-xs text-[#A4A4B3]">
                      {lang.proficiency}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Research & Selected Training */}
          <div className="py-8 lg:col-span-6 lg:pl-10">
            <div>
              <div className="flex items-center gap-2.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#8B5CF6]">
                <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                <h3>Research</h3>
              </div>

              <div className="mt-5">
                {profile.research.map((paper) => (
                  <article
                    key={paper.id}
                    className="border border-white/[0.08] bg-[#0B0B11] p-5"
                  >
                    <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#8B5CF6]">
                      {paper.year} · {paper.status}
                    </p>
                    <h4 className="mt-2 font-display text-lg font-bold leading-snug text-[#F3F3F7]">
                      {paper.title}
                    </h4>
                    <p className="mt-2 text-xs text-[#A4A4B3]">{paper.details}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-white/[0.08] pt-6">
              <div className="flex items-center gap-2.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[#8B5CF6]">
                <Award className="h-4 w-4" aria-hidden="true" />
                <h3>Selected Training &amp; Certifications</h3>
              </div>

              <ul className="mt-4 divide-y divide-white/[0.07]">
                {profile.training.map((item) => (
                  <li key={item.id} className="py-3.5 first:pt-0 last:pb-0">
                    <p className="text-sm font-medium text-[#F3F3F7]">
                      {item.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#A4A4B3]">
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

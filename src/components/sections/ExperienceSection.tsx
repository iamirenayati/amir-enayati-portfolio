import profile from '../../data/profile.json';
import type { ExperienceItem } from '../../types/portfolio';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

const experienceList = profile.experience as ExperienceItem[];

function TimelineGroup({
  label,
  items,
}: {
  label: string;
  items: ExperienceItem[];
}) {
  return (
    <div>
      <h3 className="mb-6 font-mono-tech text-xs uppercase tracking-[0.16em] text-zinc-400">
        {label}
      </h3>
      <ol className="relative space-y-6 border-l border-white/[0.09] pl-6 sm:pl-8">
        {items.map((item) => (
          <li key={item.id} className="relative">
            <span
              aria-hidden="true"
              className="absolute -left-[29px] top-6 h-2.5 w-2.5 rounded-full border border-[#8B5CF6] bg-[#0B0B10] sm:-left-[37px]"
            />
            <article className="surface-card rounded-2xl p-5 sm:p-6">
              <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h4 className="text-base font-semibold text-white sm:text-lg">
                    {item.role}
                  </h4>
                  <p className="text-sm text-zinc-400">
                    {item.organization}
                    {item.location && !item.organization.includes(item.location)
                      ? ` · ${item.location}`
                      : ''}
                  </p>
                </div>
                <time className="font-mono-tech text-xs text-[#8B5CF6] shrink-0">
                  {item.period}
                </time>
              </div>
              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-300">
                {item.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full bg-zinc-500"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function ExperienceSection() {
  const professional = experienceList.filter((e) => e.group === 'professional');
  const earlier = experienceList.filter((e) => e.group === 'earlier');

  return (
    <section
      id="experience"
      className="border-b border-white/[0.06] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="02 · Experience"
            title="Industry automation, operations &amp; research"
            subtitle="Chronological track record across applied AI prototyping, process automation, data analytics, and university research."
          />
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-7" delay={0.05}>
            <TimelineGroup label="Professional Experience" items={professional} />
          </Reveal>
          <Reveal className="lg:col-span-5" delay={0.1}>
            <TimelineGroup
              label="Earlier Experience · IUST"
              items={earlier}
            />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import profile from '../../data/profile.json';
import type { ExperienceItem } from '../../types/portfolio';
import { SectionHeader } from '../ui/SectionHeader';

const experienceList = profile.experience as ExperienceItem[];

function LedgerGroup({
  heading,
  items,
}: {
  heading: string;
  items: ExperienceItem[];
}) {
  return (
    <div>
      <h3 className="mb-4 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#8B5CF6]">
        {heading}
      </h3>
      <ol className="divide-y divide-white/[0.09] border-y border-white/[0.1]">
        {items.map((item) => (
          <li
            key={item.id}
            className="gsap-reveal grid gap-4 py-6 transition-colors hover:bg-[#0B0B11]/70 sm:grid-cols-12 sm:gap-6 sm:px-3"
          >
            <div className="sm:col-span-4">
              <time className="font-mono-tech text-xs text-[#8B5CF6]">
                {item.period}
              </time>
              <p className="mt-1.5 text-sm font-medium text-zinc-300">
                {item.organization}
              </p>
              {item.location && !item.organization.includes(item.location) ? (
                <p className="font-mono-tech text-[11px] text-zinc-500">
                  {item.location}
                </p>
              ) : null}
            </div>

            <div className="sm:col-span-8">
              <h4 className="font-display text-xl font-bold text-[#F3F3F7]">
                {item.role}
              </h4>
              <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#A4A4B3]">
                {item.highlights.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1 w-1 shrink-0 bg-[#8B5CF6]"
                      aria-hidden="true"
                    />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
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
      className="border-b border-white/[0.08] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="gsap-reveal lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <SectionHeader
                index="04 / 07"
                eyebrow="Experience Ledger"
                title="Automation, operations &amp; applied AI"
                subtitle="Chronological track record across Pardis Technology Park, NetBina, Miare, and Iran University of Science &amp; Technology."
              />
            </div>
          </div>

          <div className="space-y-14 lg:col-span-8">
            <LedgerGroup heading="Professional Experience" items={professional} />
            <LedgerGroup
              heading="Earlier Experience · Iran University of Science &amp; Technology"
              items={earlier}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

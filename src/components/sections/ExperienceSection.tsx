import profile from '../../data/profile.json';
import type { ExperienceItem } from '../../types/portfolio';
import { OrgLogo } from '../ui/OrgLogo';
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
      <h3 className="mb-4 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-primary sm:text-[13px]">
        {heading}
      </h3>
      <ol className="divide-y divide-border border-y border-border">
        {items.map((item) => {
          const isWideLogo = item.logoUrl?.includes('pardis');
          return (
            <li
              key={item.id}
              className="gsap-reveal grid gap-4 py-7 transition-colors hover:bg-sidebar/80 sm:grid-cols-12 sm:gap-6 sm:px-3"
            >
              <div className="flex items-start gap-3.5 sm:col-span-4">
                <OrgLogo
                  src={item.logoUrl}
                  alt={item.logoAlt ?? `${item.organization} logo`}
                  size={isWideLogo ? 'wide' : 'md'}
                />
                <div className="min-w-0">
                  <time className="font-mono-tech text-[13px] font-semibold text-primary">
                    {item.period}
                  </time>
                  <p className="mt-1 text-[15px] font-semibold leading-snug text-card-foreground">
                    {item.organization}
                  </p>
                  {item.location && !item.organization.includes(item.location) ? (
                    <p className="mt-0.5 font-mono-tech text-xs text-muted-foreground">
                      {item.location}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="sm:col-span-8">
                <h4 className="font-display text-xl font-bold text-card-foreground sm:text-[1.35rem]">
                  {item.role}
                </h4>
                <ul className="mt-3 space-y-2.5 text-[15px] leading-relaxed text-foreground sm:text-base">
                  {item.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 bg-primary"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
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
      className="border-b border-border py-20 lg:py-28"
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

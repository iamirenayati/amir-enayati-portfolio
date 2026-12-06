import profile from '../../data/profile.json';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-b border-white/[0.06] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="01 · About &amp; Stack"
            title="Bridging business workflows and applied AI"
          />
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12">
          <Reveal className="lg:col-span-5" delay={0.05}>
            <div className="surface-card h-full rounded-2xl p-6 sm:p-7">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-zinc-200">
                Profile Summary
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {profile.about.summary}
              </p>

              <div className="mt-6 border-t border-white/[0.07] pt-5">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-zinc-500">
                  Engineering Focus
                </p>
                <ul className="mt-3 space-y-2">
                  {profile.about.engineeringFocus.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm text-zinc-300"
                    >
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-[#8B5CF6]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.1}>
            <div className="grid gap-4 sm:grid-cols-2">
              {profile.technicalFocus.map((category) => (
                <div
                  key={category.id}
                  className="surface-card rounded-2xl p-5"
                >
                  <h3 className="font-mono-tech text-xs uppercase tracking-[0.14em] text-[#8B5CF6]">
                    {category.label}
                  </h3>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-xs font-medium text-zinc-200"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import profile from '../../data/profile.json';
import { SectionHeader } from '../ui/SectionHeader';

export function AboutSection() {
  return (
    <section id="about" className="border-b border-white/[0.08] py-20 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="gsap-reveal lg:col-span-4">
            <SectionHeader
              index="01 / 07"
              eyebrow="Profile &amp; Stack"
              title="Turning ambiguous workflows into working AI tools"
            />
          </div>

          <div className="lg:col-span-8">
            <p className="gsap-reveal max-w-[58ch] text-lg leading-relaxed text-[#F3F3F7] sm:text-xl lg:text-[1.35rem] lg:leading-[1.6]">
              {profile.about.summary}
            </p>

            {/* Engineering Focus Hairline Strip */}
            <div className="gsap-reveal mt-10 grid border-y border-white/[0.1] sm:grid-cols-3">
              {profile.about.engineeringFocus.map((focus, idx) => (
                <div
                  key={focus}
                  className={`py-5 ${
                    idx < 2 ? 'sm:border-r sm:border-white/[0.08] sm:pr-6' : ''
                  } ${idx > 0 ? 'border-t border-white/[0.08] sm:border-t-0 sm:pl-6' : ''}`}
                >
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#8B5CF6]">
                    Focus 0{idx + 1}
                  </p>
                  <p className="mt-2 text-sm font-medium text-zinc-200">
                    {focus}
                  </p>
                </div>
              ))}
            </div>

            {/* Technical Focus Open Matrix */}
            <div className="gsap-reveal mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {profile.technicalFocus.map((category) => (
                <div key={category.id}>
                  <h3 className="border-b border-white/[0.1] pb-2.5 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#8B5CF6]">
                    {category.label}
                  </h3>
                  <ul className="mt-3.5 space-y-2">
                    {category.items.map((skill) => (
                      <li
                        key={skill}
                        className="text-sm text-[#A4A4B3]"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

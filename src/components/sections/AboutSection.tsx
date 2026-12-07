import { useLanguage } from '../../context/LanguageContext';
import { SectionHeader } from '../ui/SectionHeader';

export function AboutSection() {
  const { isFa, profile, ui } = useLanguage();

  return (
    <section id="about" className="border-b border-border py-20 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="gsap-reveal lg:col-span-4">
            <SectionHeader
              index={ui.about.index}
              eyebrow={ui.about.eyebrow}
              title={ui.about.title}
            />
          </div>

          <div className="lg:col-span-8">
            <p className="gsap-reveal max-w-[58ch] text-lg font-medium leading-relaxed text-card-foreground sm:text-xl lg:text-[1.4rem] lg:leading-[1.6]">
              {profile.about.summary}
            </p>

            {/* Engineering Focus Hairline Strip */}
            <div className="gsap-reveal mt-10 grid border border-border bg-sidebar shadow-[0_1px_2px_rgba(20,20,19,0.04)] sm:grid-cols-3">
              {profile.about.engineeringFocus.map((focus, idx) => (
                <div
                  key={focus}
                  className={`p-5 ${
                    idx < 2 ? 'sm:border-e sm:border-border' : ''
                  } ${idx > 0 ? 'border-t border-border sm:border-t-0' : ''}`}
                >
                  <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                    {ui.about.focusPrefix}{' '}
                    <span dir="ltr" className="ltr-tech">
                      0{idx + 1}
                    </span>
                  </p>
                  <p className="mt-2 text-base font-semibold text-card-foreground">
                    {focus}
                  </p>
                </div>
              ))}
            </div>

            {/* Technical Focus Open Matrix */}
            <div className="gsap-reveal mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {profile.technicalFocus.map((category) => (
                <div key={category.id}>
                  <h3 className="border-b border-input pb-2.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-primary sm:text-[13px]">
                    {category.label}
                  </h3>
                  <ul className="mt-3.5 space-y-2.5">
                    {category.items.map((skill) => (
                      <li
                        key={skill}
                        className={`text-[15px] font-medium text-foreground ${
                          isFa ? 'rtl:text-start' : ''
                        }`}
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

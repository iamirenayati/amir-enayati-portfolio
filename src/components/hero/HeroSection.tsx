import { ArrowRight, Download, Github, Linkedin, Sparkles } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { ScrollCoreProxy } from '../webgl/IntelligenceCoreCanvas';
import { IntelligenceCoreStage } from '../webgl/IntelligenceCoreStage';

interface HeroSectionProps {
  scrollProxyRef: React.MutableRefObject<ScrollCoreProxy>;
}

export function HeroSection({ scrollProxyRef }: HeroSectionProps) {
  const { isFa, profile, ui } = useLanguage();
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100dvh-4rem)] flex-col justify-between overflow-x-clip border-b border-border py-8 sm:py-12 lg:py-12"
    >
      {/* Subtle warm gallery ambient wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/3 h-80 w-[40rem] -translate-x-1/2 rounded-full bg-primary/[0.08] blur-[110px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 right-1/6 h-64 w-[28rem] rounded-full bg-chart-2/[0.08] blur-[100px]"
      />

      <div className="relative mx-auto grid w-full max-w-[1360px] flex-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        {/* Left editorial thesis — always z-10, never obstructed by 3D */}
        <div className="relative z-10 min-w-0 lg:col-span-7">
          <div className="hero-stagger flex flex-col gap-1.5 font-mono-tech text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 sm:text-[13px]">
            <span className="inline-flex items-center gap-2 text-card-foreground">
              <span className="h-2 w-2 rounded-full bg-emerald-600 dark:bg-emerald-400" aria-hidden="true" />
              {ui.hero.badge}
            </span>
            <span className="hidden text-input sm:inline" aria-hidden="true">/</span>
            <span className="text-foreground">{profile.identity.location}</span>
          </div>

          <h1
            id="hero-heading"
            tabIndex={-1}
            className={`hero-stagger font-display mt-4 font-extrabold text-card-foreground ${
              isFa
                ? 'text-[2.65rem] leading-[1.12] tracking-normal sm:text-[3.75rem] lg:text-[4.35rem] xl:text-[4.8rem]'
                : 'text-[2.7rem] uppercase leading-[0.94] tracking-[-0.04em] sm:text-[4rem] lg:text-[4.65rem] xl:text-[5.2rem]'
            }`}
          >
            {profile.identity.firstName}
            <span className="block text-primary">
              {profile.identity.lastName}
            </span>
          </h1>

          <p className="hero-stagger mt-4 text-lg font-semibold tracking-tight text-card-foreground sm:text-2xl">
            {profile.identity.headline}
          </p>

          <p className="hero-stagger mt-3 max-w-[52ch] text-base leading-relaxed text-foreground sm:text-lg">
            {isFa
              ? `«${profile.identity.heroStatement}»`
              : `“${profile.identity.heroStatement}”`}
          </p>

          <div className="hero-stagger mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-[46px] items-center gap-2.5 bg-card-foreground px-5 py-2.5 text-sm font-semibold text-background transition-opacity hover:opacity-90 sm:text-[15px]"
            >
              <span>{ui.hero.exploreProjects}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </a>

            <a
              href="#ask-ai"
              className="inline-flex min-h-[46px] items-center gap-2 bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 sm:text-[15px]"
            >
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              <span>{ui.hero.askAmirAi}</span>
            </a>

            <a
              href={profile.identity.resumeUrl}
              download={profile.identity.resumeFileName}
              className="inline-flex min-h-[46px] items-center gap-2 border border-input bg-popover px-5 py-2.5 text-sm font-semibold text-card-foreground transition-colors hover:border-primary hover:text-primary sm:text-[15px]"
            >
              <Download className="h-4 w-4 text-primary" aria-hidden="true" />
              <span>{ui.hero.downloadCv}</span>
            </a>
          </div>

          <div className="hero-stagger mt-6 flex flex-col items-start gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href={profile.identity.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={ui.hero.githubAria}
              className="inline-flex min-h-[38px] items-center gap-2 font-mono-tech text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              <Github className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span dir="ltr" className="ltr-tech">github.com/iamirenayati</span>
            </a>
            <span className="hidden text-input sm:inline" aria-hidden="true">·</span>
            <a
              href={profile.identity.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={ui.hero.linkedinAria}
              className="inline-flex min-h-[38px] items-center gap-2 font-mono-tech text-sm font-medium text-foreground transition-colors hover:text-primary"
            >
              <Linkedin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <span dir="ltr" className="ltr-tech">linkedin.com/in/amir-hossein-enayati</span>
            </a>
          </div>
        </div>

        {/* Right sculptural centerpiece — The Intelligence Core */}
        <div className="hero-stagger min-w-0 lg:col-span-5">
          <IntelligenceCoreStage scrollProxyRef={scrollProxyRef} />
        </div>
      </div>

      {/* Bottom recruiter telemetry strip (<20s scannability) */}
      <div className="relative mx-auto mt-8 w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="chrome-rule mb-5" aria-hidden="true" />
        <dl className="grid gap-4 text-sm sm:grid-cols-3 sm:gap-6">
          <div className="sm:border-e sm:border-border sm:pe-6">
            <dt className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {ui.hero.telemetry.practiceLabel}
            </dt>
            <dd className="mt-1 font-medium text-card-foreground">
              {ui.hero.telemetry.practiceValue}
            </dd>
          </div>
          <div className="sm:border-e sm:border-border sm:pe-6">
            <dt className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {ui.hero.telemetry.graduateLabel}
            </dt>
            <dd className="mt-1 font-medium text-card-foreground">
              {ui.hero.telemetry.graduateValue}
            </dd>
          </div>
          <div>
            <dt className="font-mono-tech text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {ui.hero.telemetry.coreLabel}
            </dt>
            <dd dir="ltr" className="mt-1 font-medium text-card-foreground rtl:text-end">
              {ui.hero.telemetry.coreValue}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

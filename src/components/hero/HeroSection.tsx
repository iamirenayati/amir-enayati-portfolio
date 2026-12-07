import { ArrowRight, Download, Github, Linkedin, Sparkles } from 'lucide-react';
import profile from '../../data/profile.json';
import type { ScrollCoreProxy } from '../webgl/IntelligenceCoreCanvas';
import { IntelligenceCoreStage } from '../webgl/IntelligenceCoreStage';

interface HeroSectionProps {
  scrollProxyRef: React.MutableRefObject<ScrollCoreProxy>;
}

export function HeroSection({ scrollProxyRef }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100dvh-4rem)] flex-col justify-between overflow-x-clip border-b border-white/[0.08] py-10 sm:py-14 lg:py-16"
    >
      {/* Restrained studio top rim light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/3 h-72 w-[38rem] -translate-x-1/2 rounded-full bg-[#8B5CF6]/[0.09] blur-[110px]"
      />

      <div className="relative mx-auto grid w-full max-w-[1360px] flex-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12">
        {/* Left editorial thesis — always z-10, never obstructed by 3D */}
        <div className="relative z-10 min-w-0 lg:col-span-7">
          <div className="hero-stagger flex flex-col gap-1.5 font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[#A4A4B3] sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
            <span className="inline-flex items-center gap-2 text-[#F3F3F7]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              The AI-Native Builder
            </span>
            <span className="hidden text-zinc-600 sm:inline" aria-hidden="true">/</span>
            <span>{profile.identity.location}</span>
          </div>

          <h1
            id="hero-heading"
            tabIndex={-1}
            className="hero-stagger font-display mt-5 text-[2.7rem] font-extrabold uppercase leading-[0.94] tracking-[-0.04em] text-[#F3F3F7] sm:text-[4rem] lg:text-[4.65rem] xl:text-[5.25rem]"
          >
            {profile.identity.firstName}
            <span className="block text-[#8B5CF6]">
              {profile.identity.lastName}
            </span>
          </h1>

          <p className="hero-stagger mt-5 text-base font-medium tracking-tight text-zinc-200 sm:text-xl">
            {profile.identity.headline}
          </p>

          <p className="hero-stagger mt-3 max-w-[52ch] text-sm leading-relaxed text-[#A4A4B3] sm:text-base">
            &ldquo;{profile.identity.heroStatement}&rdquo;
          </p>

          <div className="hero-stagger mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-[46px] items-center gap-2.5 bg-[#F3F3F7] px-5 py-2.5 text-sm font-semibold text-[#050508] transition-colors hover:bg-white"
            >
              <span>Explore Projects</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#ask-ai"
              className="inline-flex min-h-[46px] items-center gap-2 border border-[#8B5CF6]/60 bg-[#8B5CF6]/15 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/25"
            >
              <Sparkles className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
              <span>Ask Amir AI</span>
            </a>

            <a
              href={profile.identity.resumeUrl}
              download={profile.identity.resumeFileName}
              className="inline-flex min-h-[46px] items-center gap-2 border border-white/15 bg-[#0B0B11] px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/35 hover:text-white"
            >
              <Download className="h-4 w-4 text-zinc-400" aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </div>

          <div className="hero-stagger mt-6 flex flex-col items-start gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href={profile.identity.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Amir Hossein Enayati on GitHub"
              className="inline-flex min-h-[38px] items-center gap-2 font-mono-tech text-xs text-[#A4A4B3] transition-colors hover:text-white"
            >
              <Github className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
              <span>github.com/iamirenayati</span>
            </a>
            <span className="hidden text-zinc-700 sm:inline" aria-hidden="true">·</span>
            <a
              href={profile.identity.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Amir Hossein Enayati on LinkedIn"
              className="inline-flex min-h-[38px] items-center gap-2 font-mono-tech text-xs text-[#A4A4B3] transition-colors hover:text-white"
            >
              <Linkedin className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
              <span>linkedin.com/in/amir-hossein-enayati</span>
            </a>
          </div>
        </div>

        {/* Right sculptural centerpiece — The Intelligence Core */}
        <div className="hero-stagger min-w-0 lg:col-span-5">
          <IntelligenceCoreStage scrollProxyRef={scrollProxyRef} />
        </div>
      </div>

      {/* Bottom recruiter telemetry strip (<20s scannability) */}
      <div className="relative mx-auto mt-10 w-full max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="chrome-rule mb-5" aria-hidden="true" />
        <dl className="grid gap-4 text-xs sm:grid-cols-3 sm:gap-6">
          <div className="sm:border-r sm:border-white/[0.08] sm:pr-6">
            <dt className="font-mono-tech uppercase tracking-[0.16em] text-zinc-500">
              Current Practice
            </dt>
            <dd className="mt-1 font-medium text-zinc-200">
              Independent AI Engineer · Pardis Technology Park ecosystem
            </dd>
          </div>
          <div className="sm:border-r sm:border-white/[0.08] sm:pr-6">
            <dt className="font-mono-tech uppercase tracking-[0.16em] text-zinc-500">
              Graduate Track
            </dt>
            <dd className="mt-1 font-medium text-zinc-200">
              M.Sc. Artificial Intelligence · Shahid Beheshti University (In Progress)
            </dd>
          </div>
          <div>
            <dt className="font-mono-tech uppercase tracking-[0.16em] text-zinc-500">
              Engineering Core
            </dt>
            <dd className="mt-1 font-medium text-zinc-200">
              LLMs · RAG · MCP · AI Agents · Local AI · Python / SQL / n8n
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}

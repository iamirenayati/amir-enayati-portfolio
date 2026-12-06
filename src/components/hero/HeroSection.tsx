import { ArrowRight, Download, Github, Linkedin, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import profile from '../../data/profile.json';
import { HeroStage } from './HeroStage';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/[0.06] py-16 sm:py-24 lg:py-28"
    >
      {/* Subtle architectural radial glow & hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hairline-grid opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-[#8B5CF6]/10 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-7"
        >
          <div className="mb-6 flex flex-wrap items-center gap-2">
            {profile.identity.pillars.map((pillar) => (
              <span
                key={pillar}
                className="rounded-full border border-white/[0.09] bg-[#12121A] px-3 py-1 font-mono-tech text-[11px] tracking-wide text-zinc-300"
              >
                {pillar}
              </span>
            ))}
          </div>

          <h1
            id="hero-heading"
            tabIndex={-1}
            className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]"
          >
            {profile.identity.firstName}{' '}
            <span className="text-[#8B5CF6]">{profile.identity.lastName}</span>
          </h1>

          <p className="mt-4 text-lg font-medium text-zinc-200 sm:text-xl">
            {profile.identity.headline}
          </p>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            &ldquo;{profile.identity.heroStatement}&rdquo;
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-[#0B0B10] transition-colors hover:bg-zinc-200"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <a
              href="#ask-ai"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#8B5CF6]/50 bg-[#8B5CF6]/15 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/25"
            >
              <Sparkles className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
              <span>Ask My AI</span>
            </a>

            <a
              href={profile.identity.resumeUrl}
              download={profile.identity.resumeFileName}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/12 bg-[#12121A] px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/25 hover:text-white"
            >
              <Download className="h-4 w-4 text-zinc-400" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="mt-7 flex items-center gap-3">
            <a
              href={profile.identity.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Amir Hossein Enayati on GitHub"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/[0.08] bg-[#12121A] px-3 py-2 text-xs text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={profile.identity.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Amir Hossein Enayati on LinkedIn"
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-white/[0.08] bg-[#12121A] px-3 py-2 text-xs text-zinc-300 transition-colors hover:border-white/20 hover:text-white"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5"
        >
          <HeroStage />
        </motion.div>
      </div>
    </section>
  );
}

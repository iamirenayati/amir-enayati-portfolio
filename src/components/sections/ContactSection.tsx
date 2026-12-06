import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import profile from '../../data/profile.json';
import { Reveal } from '../ui/Reveal';
import { SectionHeader } from '../ui/SectionHeader';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.identity.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeader
            eyebrow="07 · Contact"
            title="Let&apos;s connect"
            subtitle="Open to Applied AI Engineer, AI-Native Product Builder, and Agentic Systems roles—remote or hybrid."
          />
        </Reveal>

        <Reveal delay={0.05}>
          <div className="surface-card grid gap-6 rounded-2xl p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono-tech text-xs text-zinc-300">
                <MapPin className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                <span>{profile.identity.location}</span>
              </div>

              <h3 className="mt-4 text-xl font-semibold text-white sm:text-2xl">
                Ready to discuss Applied AI roles or prototype collaborations?
              </h3>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-400">
                Reach out directly by email, review code on GitHub, connect on
                LinkedIn, or download the latest PDF resume.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.identity.contact.email}`}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-[#0B0B10] transition-colors hover:bg-zinc-200"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>{profile.identity.contact.email}</span>
                </a>

                <button
                  type="button"
                  onClick={() => void handleCopyEmail()}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-white/12 bg-[#12121A] px-4 py-2.5 text-sm text-zinc-200 transition-colors hover:border-[#8B5CF6]/50 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-zinc-400" aria-hidden="true" />
                      <span>Copy Email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1">
              <a
                href={profile.identity.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3 text-sm text-zinc-200 transition-colors hover:border-[#8B5CF6]/40 hover:text-white"
              >
                <span className="flex items-center gap-2.5">
                  <Github className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  <span>GitHub</span>
                </span>
                <span className="font-mono-tech text-xs text-zinc-500">
                  @iamirenayati
                </span>
              </a>

              <a
                href={profile.identity.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-between rounded-xl border border-white/[0.08] bg-white/[0.025] px-4 py-3 text-sm text-zinc-200 transition-colors hover:border-[#8B5CF6]/40 hover:text-white"
              >
                <span className="flex items-center gap-2.5">
                  <Linkedin className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </span>
                <span className="font-mono-tech text-xs text-zinc-500">
                  /in/amir-hossein-enayati
                </span>
              </a>

              <a
                href={profile.identity.resumeUrl}
                download={profile.identity.resumeFileName}
                className="flex min-h-[48px] items-center justify-between rounded-xl border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 px-4 py-3 text-sm font-medium text-white transition-colors hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/20"
              >
                <span className="flex items-center gap-2.5">
                  <Download className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  <span>Resume PDF</span>
                </span>
                <span className="font-mono-tech text-xs text-violet-200">
                  Download
                </span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

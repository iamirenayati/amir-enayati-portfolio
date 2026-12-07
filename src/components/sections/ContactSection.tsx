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
    <section id="contact" className="py-20 lg:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="gsap-reveal grid gap-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <SectionHeader
              index="07 / 07"
              eyebrow="Contact"
              title="Ready to build practical AI systems"
              subtitle="Open to Applied AI Engineer, AI-Native Product Builder, and Agentic Systems roles—remote or hybrid."
            />

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.identity.contact.email}`}
                className="inline-flex min-h-[46px] items-center gap-2.5 bg-[#F3F3F7] px-5 py-2.5 text-sm font-semibold text-[#050508] transition-colors hover:bg-white"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{profile.identity.contact.email}</span>
              </a>

              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                className="inline-flex min-h-[46px] items-center gap-2 border border-white/15 bg-[#0B0B11] px-4 py-2.5 font-mono-tech text-xs uppercase tracking-wider text-zinc-200 transition-colors hover:border-[#8B5CF6] hover:text-white"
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

          <div className="lg:col-span-5">
            <div className="divide-y divide-white/[0.08] border border-white/[0.1] bg-[#0B0B11]">
              <div className="flex items-center justify-between px-5 py-4">
                <span className="flex items-center gap-2.5 text-xs text-zinc-400">
                  <MapPin className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  <span>Location</span>
                </span>
                <span className="font-mono-tech text-xs text-zinc-200">
                  {profile.identity.location}
                </span>
              </div>

              <a
                href={profile.identity.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[52px] items-center justify-between px-5 py-4 text-sm text-zinc-200 transition-colors hover:bg-white/[0.03] hover:text-white"
              >
                <span className="flex items-center gap-2.5">
                  <Github className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  <span>GitHub</span>
                </span>
                <span className="font-mono-tech text-xs text-zinc-400">
                  @iamirenayati
                </span>
              </a>

              <a
                href={profile.identity.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[52px] items-center justify-between px-5 py-4 text-sm text-zinc-200 transition-colors hover:bg-white/[0.03] hover:text-white"
              >
                <span className="flex items-center gap-2.5">
                  <Linkedin className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  <span>LinkedIn</span>
                </span>
                <span className="font-mono-tech text-xs text-zinc-400">
                  /in/amir-hossein-enayati
                </span>
              </a>

              <a
                href={profile.identity.resumeUrl}
                download={profile.identity.resumeFileName}
                className="flex min-h-[52px] items-center justify-between bg-[#8B5CF6]/10 px-5 py-4 text-sm font-medium text-white transition-colors hover:bg-[#8B5CF6]/20"
              >
                <span className="flex items-center gap-2.5">
                  <Download className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                  <span>Download Resume PDF</span>
                </span>
                <span className="font-mono-tech text-xs uppercase tracking-wider text-violet-200">
                  PDF
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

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
import { useLanguage } from '../../context/LanguageContext';
import { SectionHeader } from '../ui/SectionHeader';

export function ContactSection() {
  const { profile, ui } = useLanguage();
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
              index={ui.contact.index}
              eyebrow={ui.contact.eyebrow}
              title={ui.contact.title}
              subtitle={ui.contact.subtitle}
            />

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${profile.identity.contact.email}`}
                className="inline-flex min-h-[46px] items-center gap-2.5 bg-card-foreground px-5 py-2.5 text-[15px] font-semibold text-background transition-opacity hover:opacity-90"
              >
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span dir="ltr" className="ltr-tech">
                  {profile.identity.contact.email}
                </span>
              </a>

              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                className="inline-flex min-h-[46px] items-center gap-2 border border-input bg-popover px-4 py-2.5 font-mono-tech text-[13px] font-semibold uppercase tracking-wider text-card-foreground transition-colors hover:border-primary hover:text-primary"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                    <span>{ui.contact.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-muted-foreground" aria-hidden="true" />
                    <span>{ui.contact.copyEmail}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="divide-y divide-border border border-input bg-popover shadow-[0_1px_2px_rgba(20,20,19,0.05)]">
              <div className="flex items-center justify-between gap-3 px-5 py-4">
                <span className="flex items-center gap-2.5 text-sm font-medium text-muted-foreground">
                  <MapPin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{ui.contact.locationLabel}</span>
                </span>
                <span className="font-mono-tech text-[13px] font-medium text-card-foreground">
                  {profile.identity.location}
                </span>
              </div>

              <a
                href={profile.identity.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[54px] items-center justify-between px-5 py-4 text-[15px] font-semibold text-card-foreground transition-colors hover:bg-sidebar hover:text-primary"
              >
                <span className="flex items-center gap-2.5">
                  <Github className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{ui.contact.githubLabel}</span>
                </span>
                <span dir="ltr" className="ltr-tech text-[13px] font-medium text-muted-foreground">
                  @iamirenayati
                </span>
              </a>

              <a
                href={profile.identity.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[54px] items-center justify-between px-5 py-4 text-[15px] font-semibold text-card-foreground transition-colors hover:bg-sidebar hover:text-primary"
              >
                <span className="flex items-center gap-2.5">
                  <Linkedin className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <span>{ui.contact.linkedinLabel}</span>
                </span>
                <span dir="ltr" className="ltr-tech text-[13px] font-medium text-muted-foreground">
                  /in/amir-hossein-enayati
                </span>
              </a>

              <a
                href={profile.identity.resumeUrl}
                download={profile.identity.resumeFileName}
                className="flex min-h-[54px] items-center justify-between bg-primary px-5 py-4 text-[15px] font-semibold text-primary-foreground transition-opacity hover:opacity-90"
              >
                <span className="flex items-center gap-2.5">
                  <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{ui.contact.downloadResume}</span>
                </span>
                <span dir="ltr" className="ltr-tech text-[13px] uppercase tracking-wider">
                  {ui.contact.pdfBadge}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

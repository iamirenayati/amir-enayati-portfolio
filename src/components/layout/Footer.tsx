import { useLanguage } from '../../context/LanguageContext';

export function Footer() {
  const { profile, ui } = useLanguage();

  return (
    <footer className="border-t border-border bg-sidebar py-8">
      <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-4 px-5 font-mono-tech text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <p>
          &copy; <span dir="ltr">{new Date().getFullYear()}</span>{' '}
          {profile.identity.firstName}{' '}
          <span className="font-semibold text-primary">
            {profile.identity.lastName}
          </span>{' '}
          · {ui.footer.tagline}
        </p>
        <div className="flex items-center gap-6">
          <a href="#home" className="transition-colors hover:text-card-foreground">
            {ui.footer.top}
          </a>
          <a href="#projects" className="transition-colors hover:text-card-foreground">
            {ui.footer.projects}
          </a>
          <a
            href={profile.identity.resumeUrl}
            download={profile.identity.resumeFileName}
            className="transition-colors hover:text-card-foreground"
          >
            {ui.footer.cvPdf}
          </a>
        </div>
      </div>
    </footer>
  );
}

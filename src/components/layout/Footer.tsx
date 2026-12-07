import profile from '../../data/profile.json';

export function Footer() {
  return (
    <footer className="border-t border-border bg-sidebar py-8">
      <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-4 px-5 font-mono-tech text-xs font-medium uppercase tracking-[0.12em] text-muted-foreground sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <p>
          &copy; {new Date().getFullYear()} Amir Hossein{' '}
          <span className="font-semibold text-primary">Enayati</span> · The AI-Native Builder
        </p>
        <div className="flex items-center gap-6">
          <a href="#home" className="transition-colors hover:text-card-foreground">
            Top
          </a>
          <a href="#projects" className="transition-colors hover:text-card-foreground">
            Projects
          </a>
          <a
            href={profile.identity.resumeUrl}
            download={profile.identity.resumeFileName}
            className="transition-colors hover:text-card-foreground"
          >
            CV (PDF)
          </a>
        </div>
      </div>
    </footer>
  );
}

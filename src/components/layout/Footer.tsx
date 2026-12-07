import profile from '../../data/profile.json';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] py-8">
      <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-4 px-5 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-zinc-500 sm:flex-row sm:items-center sm:px-8 lg:px-12">
        <p>
          &copy; {new Date().getFullYear()} Amir Hossein{' '}
          <span className="text-[#8B5CF6]">Enayati</span> · The AI-Native Builder
        </p>
        <div className="flex items-center gap-6">
          <a href="#home" className="transition-colors hover:text-zinc-200">
            Top
          </a>
          <a href="#projects" className="transition-colors hover:text-zinc-200">
            Projects
          </a>
          <a
            href={profile.identity.resumeUrl}
            download={profile.identity.resumeFileName}
            className="transition-colors hover:text-zinc-200"
          >
            CV (PDF)
          </a>
        </div>
      </div>
    </footer>
  );
}

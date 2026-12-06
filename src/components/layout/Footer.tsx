import profile from '../../data/profile.json';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.06] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 text-xs text-zinc-500 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <p>
          &copy; {new Date().getFullYear()} Amir Hossein{' '}
          <span className="text-[#8B5CF6]">Enayati</span>. Built with React,
          Tailwind CSS &amp; Cloudflare Workers.
        </p>
        <div className="flex items-center gap-4">
          <a
            href="#home"
            className="transition-colors hover:text-zinc-300"
          >
            Back to top
          </a>
          <a
            href={profile.identity.resumeUrl}
            download={profile.identity.resumeFileName}
            className="transition-colors hover:text-zinc-300"
          >
            CV (PDF)
          </a>
        </div>
      </div>
    </footer>
  );
}

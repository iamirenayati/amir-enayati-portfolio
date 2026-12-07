import { useEffect, useState } from 'react';
import { Download, Menu, Sparkles, X } from 'lucide-react';
import profile from '../../data/profile.json';

const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Ask AI', href: '#ask-ai' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#050508]/85 backdrop-blur-md">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a
          href="#home"
          className="group flex items-center gap-3 text-sm font-semibold tracking-tight text-[#F3F3F7]"
        >
          <span className="flex h-8 w-8 items-center justify-center border border-white/15 bg-[#0B0B11] font-mono-tech text-xs font-medium tracking-wider transition-colors group-hover:border-[#8B5CF6]/70">
            A<span className="text-[#8B5CF6]">E</span>
          </span>
          <span className="hidden font-display text-sm font-bold tracking-tight sm:inline">
            Amir Hossein <span className="text-[#8B5CF6]">Enayati</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-2 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex items-center gap-1.5 px-3 py-2 font-mono-tech text-xs uppercase tracking-[0.14em] text-[#A4A4B3] transition-colors hover:text-white"
            >
              {item.href === '#ask-ai' ? (
                <Sparkles className="h-3 w-3 text-[#8B5CF6]" aria-hidden="true" />
              ) : null}
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <a
            href={profile.identity.resumeUrl}
            download={profile.identity.resumeFileName}
            className="inline-flex min-h-[38px] items-center gap-2 border border-white/20 bg-[#0B0B11] px-4 py-1.5 font-mono-tech text-xs uppercase tracking-[0.12em] text-[#F3F3F7] transition-colors hover:border-[#8B5CF6] hover:bg-[#8B5CF6]/15"
          >
            <Download className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
            <span>Download CV</span>
          </a>

          <button
            type="button"
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center border border-white/15 bg-[#0B0B11] text-zinc-300 transition-colors hover:text-white md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen ? (
        <nav
          id="mobile-navigation"
          aria-label="Mobile"
          className="border-t border-white/[0.08] bg-[#050508] px-5 py-3 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-white/[0.06]">
            {NAV_LINKS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[46px] items-center justify-between py-2 font-mono-tech text-xs uppercase tracking-[0.14em] text-zinc-300 transition-colors hover:text-white"
                >
                  <span>{item.label}</span>
                  {item.href === '#ask-ai' ? (
                    <Sparkles className="h-3.5 w-3.5 text-[#8B5CF6]" aria-hidden="true" />
                  ) : null}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

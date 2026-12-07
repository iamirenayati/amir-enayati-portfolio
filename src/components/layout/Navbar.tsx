import { useEffect, useState } from 'react';
import { Download, Globe, Menu, Moon, Sparkles, Sun, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export function Navbar() {
  const { isFa, toggleLocale, profile, ui } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  const navLinks = [
    { label: ui.nav.projects, href: '#projects' },
    { label: ui.nav.experience, href: '#experience' },
    { label: ui.nav.education, href: '#education' },
    { label: ui.nav.askAi, href: '#ask-ai' },
  ];

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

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

  const toggleTheme = () => {
    const nextDark = !isDark;
    document.documentElement.classList.toggle('dark', nextDark);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', nextDark ? '#262624' : '#FAF9F5');
    }
    setIsDark(nextDark);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/88 backdrop-blur-md">
      <a href="#main-content" className="skip-link">
        {ui.nav.skipLink}
      </a>

      <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-2 px-4 sm:px-8 lg:px-12">
        <a
          href="#home"
          className="group flex shrink-0 items-center gap-3 text-sm font-semibold tracking-tight text-card-foreground"
        >
          <span
            dir="ltr"
            className="flex h-8 w-8 shrink-0 items-center justify-center border border-input bg-popover font-mono-tech text-xs font-semibold tracking-wider text-card-foreground transition-colors group-hover:border-primary"
          >
            A<span className="text-primary">E</span>
          </span>
          <span className="hidden font-display text-[15px] font-bold tracking-tight sm:inline">
            {profile.identity.firstName}{' '}
            <span className="text-primary">{profile.identity.lastName}</span>
          </span>
        </a>

        <nav aria-label={ui.nav.primaryAria} className="hidden items-center gap-2 md:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex items-center gap-1.5 px-3 py-2 font-mono-tech text-[13px] font-medium uppercase tracking-[0.12em] text-foreground transition-colors hover:text-primary"
            >
              {item.href === '#ask-ai' ? (
                <Sparkles className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
              ) : null}
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={ui.nav.toggleLangAria}
            title={ui.nav.toggleLangAria}
            className="inline-flex min-h-[38px] items-center gap-1.5 border border-input bg-popover px-2.5 text-[13px] font-semibold text-card-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <Globe className="h-3.5 w-3.5 shrink-0 text-primary" aria-hidden="true" />
            <span className={isFa ? 'font-mono-tech text-xs tracking-wider' : 'font-persian leading-none'}>
              {ui.nav.toggleLangLabel}
            </span>
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            aria-label={isDark ? ui.nav.switchToLight : ui.nav.switchToDark}
            className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center border border-input bg-popover text-card-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <a
            href={profile.identity.resumeUrl}
            download={profile.identity.resumeFileName}
            className="inline-flex min-h-[38px] items-center gap-1.5 bg-primary px-3 py-1.5 font-mono-tech text-[13px] font-semibold uppercase tracking-[0.1em] text-primary-foreground transition-opacity hover:opacity-90 sm:gap-2 sm:px-4"
          >
            <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span className="hidden sm:inline">{ui.nav.downloadCv}</span>
            <span className="sm:hidden">{ui.nav.downloadCvShort}</span>
          </a>

          <button
            type="button"
            className="inline-flex min-h-[38px] min-w-[38px] items-center justify-center border border-input bg-popover text-card-foreground transition-colors hover:border-primary md:hidden"
            aria-label={mobileOpen ? ui.nav.closeMenu : ui.nav.openMenu}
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
          aria-label={ui.nav.mobileAria}
          className="border-t border-border bg-background px-5 py-3 md:hidden"
        >
          <ul className="flex flex-col divide-y divide-border">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[46px] items-center justify-between py-2 font-mono-tech text-sm font-medium uppercase tracking-[0.12em] text-foreground transition-colors hover:text-primary"
                >
                  <span>{item.label}</span>
                  {item.href === '#ask-ai' ? (
                    <Sparkles className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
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

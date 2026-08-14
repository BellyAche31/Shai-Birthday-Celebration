import { useEffect, useState } from 'react';
import { useT } from '../LanguageContext';
import { useTheme } from '../ThemeContext';
import ThemeToggle from './ThemeToggle';

const LINKS = [
  { id: 'top', key: 'home' as const },
  { id: 'scoop', key: 'scoop' as const },
  { id: 'the-night', key: 'night' as const },
  { id: 'rsvp', key: 'rsvp' as const },
];

export default function FloatingNav() {
  const t = useT();
  const { theme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Over the dark hero photo the nav has to be fixed ivory; over a themed
  // backdrop it has to take themed colour, or it vanishes in light mode. The
  // hero itself follows the theme, so in light mode there is no dark photo to
  // sit on even at the top of the page — treat that as a themed backdrop too.
  const onBackdrop = scrolled || menuOpen || theme === 'light';

  const goTo = (id: string) => {
    setMenuOpen(false);
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
        onBackdrop ? 'border-b border-gold/15 bg-surface/85 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        <button
          type="button"
          onClick={() => goTo('top')}
          className={`font-display text-sm tracking-widest transition-colors duration-500 sm:text-base ${
            onBackdrop ? 'text-gold' : 'text-ivory'
          }`}
        >
          S · ###
        </button>

        <div className="flex items-center gap-3">
          <ul className="hidden items-center gap-7 md:flex">
            {LINKS.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => goTo(link.id)}
                  className={`font-sans text-[11px] uppercase tracking-widest2 transition-colors duration-300 ${
                    onBackdrop ? 'text-onsurface/70 hover:text-gold' : 'text-ivory/80 hover:text-ivory'
                  }`}
                >
                  {t.nav[link.key]}
                </button>
              </li>
            ))}
          </ul>

          <ThemeToggle tone={onBackdrop ? 'themed' : 'ivory'} />

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={menuOpen}
            className={`grid h-10 w-10 place-items-center rounded-full border transition-colors duration-300 md:hidden ${
              onBackdrop
                ? 'border-gold/30 text-gold hover:border-gold/70'
                : 'border-ivory/30 text-ivory hover:border-ivory/70'
            }`}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              {menuOpen ? (
                <path
                  d="M5 5l14 14M19 5L5 19"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile overlay. bg-surface/95 — a plain named opacity step, verified to
          generate. Some arbitrary opacity values silently produce no
          background at all, which leaves unreadable white-on-white in light
          mode. */}
      <div
        className={`overflow-hidden border-t border-gold/10 bg-surface/95 backdrop-blur-md transition-[max-height,opacity] duration-500 md:hidden ${
          menuOpen ? 'max-h-80 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col px-6 py-4">
          {LINKS.map((link) => (
            <li key={link.id}>
              <button
                type="button"
                onClick={() => goTo(link.id)}
                tabIndex={menuOpen ? 0 : -1}
                className="w-full py-3 text-left font-sans text-xs uppercase tracking-widest2 text-onsurface/80 transition-colors duration-200 hover:text-gold"
              >
                {t.nav[link.key]}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}

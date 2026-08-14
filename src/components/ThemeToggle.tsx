import { useTheme } from '../ThemeContext';
import { useT } from '../LanguageContext';

type Props = { className?: string; tone?: 'ivory' | 'themed' };

export default function ThemeToggle({ className = '', tone = 'themed' }: Props) {
  const { theme, toggleTheme } = useTheme();
  const t = useT();
  const dark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? t.nav.toLight : t.nav.toDark}
      className={`grid h-10 w-10 place-items-center rounded-full border transition-colors duration-300 ${
        tone === 'ivory'
          ? 'border-ivory/30 text-ivory hover:border-ivory/70'
          : 'border-gold/30 text-gold hover:border-gold/70'
      } ${className}`}
    >
      {dark ? (
        // Sun — offering the light theme
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.4" />
          <g stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
            <path d="M12 2.4v2.4M12 19.2v2.4M2.4 12h2.4M19.2 12h2.4M5.2 5.2l1.7 1.7M17.1 17.1l1.7 1.7M18.8 5.2l-1.7 1.7M6.9 17.1l-1.7 1.7" />
          </g>
        </svg>
      ) : (
        // Moon — offering the dark theme
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M20 14.2A8.2 8.2 0 0 1 9.8 4a8.2 8.2 0 1 0 10.2 10.2Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
}

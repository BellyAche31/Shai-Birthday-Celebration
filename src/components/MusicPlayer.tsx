import { useMusic } from '../MusicContext';
import { useT } from '../LanguageContext';

/** Floating play/pause, bottom-right. */
export default function MusicPlayer() {
  const { playing, toggle } = useMusic();
  const t = useT();

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={playing ? t.music.pause : t.music.play}
      className="fixed bottom-5 right-5 z-40 grid h-12 w-12 place-items-center rounded-full border border-gold/30 bg-surface/85 text-gold backdrop-blur-md transition-colors duration-300 hover:border-gold/70"
    >
      {playing ? (
        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <rect x="6" y="5" width="4" height="14" rx="1" />
          <rect x="14" y="5" width="4" height="14" rx="1" />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
          <path d="M8 5.4v13.2c0 .8.9 1.3 1.6.9l10-6.6a1 1 0 0 0 0-1.7l-10-6.6a1 1 0 0 0-1.6.8Z" />
        </svg>
      )}
    </button>
  );
}

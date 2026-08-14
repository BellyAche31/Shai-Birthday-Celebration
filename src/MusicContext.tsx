import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { invitationConfig } from './config';
import { assetUrl } from './assetUrl';

type MusicValue = {
  ready: boolean;
  playing: boolean;
  /** Called from the guest's first real gesture — breaking the wax seal. */
  start: () => void;
  toggle: () => void;
};

const MusicContext = createContext<MusicValue | null>(null);

export function MusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const audio = new Audio(assetUrl(invitationConfig.musicFile));
    audio.loop = true;
    audio.volume = invitationConfig.musicVolume;
    audio.preload = 'auto';
    audio.addEventListener('canplaythrough', () => setReady(true));
    audio.addEventListener('play', () => setPlaying(true));
    audio.addEventListener('pause', () => setPlaying(false));
    audioRef.current = audio;
    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  // Browsers block audio until the page has seen a real user gesture, so this
  // is only ever called from a pointer/key handler — never on mount.
  const start = useCallback(() => {
    if (!invitationConfig.autoplayOnOpen) return;
    const audio = audioRef.current;
    if (!audio || !audio.paused) return;
    void audio.play().catch(() => {
      // Still blocked (e.g. iOS low-power mode). The floating player button
      // gives the guest a second, explicit way in.
    });
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) void audio.play().catch(() => undefined);
    else audio.pause();
  }, []);

  const value = useMemo<MusicValue>(
    () => ({ ready, playing, start, toggle }),
    [ready, playing, start, toggle],
  );

  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>;
}

export function useMusic(): MusicValue {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error('useMusic must be used inside a MusicProvider');
  return ctx;
}

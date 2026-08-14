import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useT } from '../LanguageContext';
import { useMusic } from '../MusicContext';
import { invitationConfig } from '../config';
import { prefersReducedMotion } from '../lib/motion';
import { HOME_PATH } from '../routes';
import PhotoBackdrop from '../components/PhotoBackdrop';
import ThemeToggle from '../components/ThemeToggle';
import HoldButton from '../components/HoldButton';
import IntroReveal from '../components/IntroReveal';
import SmartImage from '../components/SmartImage';

type Stage = 'sealed' | 'cracking' | 'open' | 'revealed' | 'intro';

export default function CoverPage() {
  const t = useT();
  const navigate = useNavigate();
  const { start: startMusic } = useMusic();

  const [stage, setStage] = useState<Stage>('sealed');
  const [mounted, setMounted] = useState(false);
  const timeoutsRef = useRef<number[]>([]);

  useEffect(() => {
    const id = window.setTimeout(() => setMounted(true), 150);
    return () => window.clearTimeout(id);
  }, []);

  useEffect(() => {
    const timeouts = timeoutsRef.current;
    return () => timeouts.forEach(window.clearTimeout);
  }, []);

  const breakSeal = () => {
    if (stage !== 'sealed') return;
    // This gesture is what permits audio at all — browsers block playback
    // until the page has seen a real interaction.
    startMusic();

    if (prefersReducedMotion()) {
      setStage('revealed');
      return;
    }
    setStage('cracking');
    timeoutsRef.current.push(window.setTimeout(() => setStage('open'), 500));
    timeoutsRef.current.push(window.setTimeout(() => setStage('revealed'), 2000));
  };

  const open = stage === 'open' || stage === 'revealed' || stage === 'intro';
  const revealed = stage === 'revealed' || stage === 'intro';

  return (
    <div className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-ink px-6 py-16">
      <PhotoBackdrop
        src={invitationConfig.portraitPhoto}
        variant="silhouette"
        opacity={0.5}
        blurPx={4}
        grayscale={0.65}
        sizingClassName="[background-size:cover] [background-position:58%_38%]"
        overlayClassName="bg-gradient-to-b from-ink/75 via-ink/55 to-ink/90"
      />

      <div className="absolute right-5 top-5 z-30">
        <ThemeToggle tone="ivory" />
      </div>

      <div
        className={`relative z-20 flex flex-col items-center transition-[opacity,transform] duration-[1200ms] ease-out ${
          mounted ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
        }`}
      >
        {/* Caption above the envelope */}
        <div className="mb-8 flex h-16 items-end justify-center sm:h-20">
          {open ? (
            <p className="font-xoxo text-4xl leading-none text-gold sm:text-5xl">
              {t.cover.sealBrokenNote}
            </p>
          ) : (
            <p className="seal-pulse text-center font-sans text-[10px] uppercase tracking-widest2 text-ivory/70 sm:text-xs">
              {t.cover.tapSeal}
            </p>
          )}
        </div>

        {/* Outer wrapper — deliberately has NO perspective of its own. */}
        <div className="relative w-[280px] sm:w-[360px]">
          <div className="relative w-full" style={{ perspective: '1400px' }}>
            {/* Envelope body */}
            <div className="relative aspect-[3/2] rounded-sm border border-gold/40 bg-gradient-to-b from-[#0f0f0f] to-[#050505] shadow-[0_20px_60px_rgba(0,0,0,0.6)]">
              {/* Inner letter */}
              <div
                className={`absolute inset-3 z-0 flex flex-col items-center justify-center gap-2 rounded-sm border border-gold/20 bg-ivory px-4 text-center transition-[opacity,transform] delay-200 duration-1000 ease-out ${
                  revealed ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                }`}
              >
                <div className="h-14 w-14 overflow-hidden rounded-full border border-gold/50 sm:h-16 sm:w-16">
                  <SmartImage
                    src={invitationConfig.portraitPhoto}
                    alt={t.alt.portrait}
                    variant="silhouette"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: invitationConfig.portraitPhotoFocus }}
                  />
                </div>
                <h1 className="font-display text-base leading-tight text-ink sm:text-lg">
                  {t.cover.innerLine1}
                </h1>
                <span aria-hidden="true" className="block h-px w-12 bg-gold/70" />
                <p className="font-sans text-[8px] uppercase tracking-widest2 text-ink/60 sm:text-[10px]">
                  {t.cover.innerCaption}
                </p>
              </div>

              {/* Side creases */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 border-b border-gold/10 bg-gradient-to-br from-[#141414] to-[#080808]"
                style={{ clipPath: 'polygon(0 0, 50% 55%, 0 100%)' }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-10 border-b border-gold/10 bg-gradient-to-bl from-[#141414] to-[#080808]"
                style={{ clipPath: 'polygon(100% 0, 50% 55%, 100% 100%)' }}
              />

              {/* Flap.
                  backfaceVisibility on the rotating element itself, and NO
                  transform-style: preserve-3d — the flap still vanishes past
                  90° without creating a 3D rendering context. */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1/2 origin-top transition-transform duration-[900ms] ease-in-out"
                style={{
                  transform: open ? 'rotateX(-172deg)' : 'rotateX(0deg)',
                  backfaceVisibility: 'hidden',
                  zIndex: open ? 5 : 20,
                }}
              >
                <div
                  className="h-full w-full border-b border-gold/20 bg-gradient-to-b from-[#151515] to-[#0a0a0a]"
                  style={{ clipPath: 'polygon(0% 0%, 100% 0%, 50% 100%)' }}
                />
              </div>
            </div>
          </div>

          {/* Wax seal — a SIBLING of the perspective box, not a child of the
              envelope. Half of it overlaps the flap, and a plain z-index is
              not reliably honoured against a 3D-transformed layer: placed
              inside, it intermittently paints behind the near-black flap and
              simply looks missing — correct on most loads, gone on some, worse
              on iOS. Out here it stacks by ordinary rules. */}
          {stage !== 'revealed' && stage !== 'intro' ? (
            <button
              type="button"
              onClick={breakSeal}
              aria-label={t.cover.tapSeal}
              className={`absolute left-1/2 top-1/2 z-40 grid h-14 w-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-gold/70 bg-gradient-to-br from-gold-light via-gold to-[#8a6a34] font-display text-base font-bold text-ink shadow-[0_6px_20px_rgba(0,0,0,0.55)] transition-[opacity,transform] duration-700 ease-out sm:h-16 sm:w-16 sm:text-lg ${
                // Keyed to `sealed`, not `cracking`: keying the fade to
                // `cracking` makes the broken seal snap back to full opacity
                // for a second once the stage advances.
                stage === 'sealed'
                  ? 'scale-100 opacity-100'
                  : 'rotate-12 scale-125 opacity-0'
              }`}
            >
              ###
            </button>
          ) : null}
        </div>

        {/* Hold-to-open */}
        <div
          className={`mt-12 transition-opacity delay-500 duration-1000 ${
            revealed ? 'opacity-100' : 'pointer-events-none opacity-0'
          }`}
        >
          <HoldButton
            onComplete={() => setStage('intro')}
            label={t.cover.openInvitation}
            hint={t.cover.holdToOpen}
          />
        </div>
      </div>

      {stage === 'intro' ? (
        <IntroReveal onFinish={() => navigate(HOME_PATH)} />
      ) : null}
    </div>
  );
}

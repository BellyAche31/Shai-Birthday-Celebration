import { useEffect, useMemo, useState } from 'react';

type Props = { text: string; eyebrow: string; reducedMotion: boolean };

const CHAR_STAGGER = 55; // ms between letters

export default function IntroTitle({ text, eyebrow, reducedMotion }: Props) {
  // Split into words, each an inline-block that never breaks internally. The
  // line opens at very wide tracking — far too wide for a phone — so it has to
  // wrap, but only between words. Each word's start index is precomputed so
  // the stagger reads as one continuous sweep across the whole line instead of
  // restarting per word.
  const { words, charCount } = useMemo(() => {
    const parts = text.split(' ');
    let running = 0;
    const built = parts.map((word) => {
      const startIndex = running;
      running += word.length + 1; // + the space between words
      return { word, startIndex };
    });
    return { words: built, charCount: running };
  }, [text]);

  const [settled, setSettled] = useState(reducedMotion);

  useEffect(() => {
    if (reducedMotion) {
      setSettled(true);
      return;
    }
    const id = window.setTimeout(() => setSettled(true), charCount * CHAR_STAGGER + 900);
    return () => window.clearTimeout(id);
    // Deliberately keyed to the text only. `settled` must never reset when the
    // title hides: it is what strips the keyframes — and therefore the
    // lingering blur filter — off every letter.
  }, [charCount, reducedMotion]);

  return (
    <div className="relative w-full">
      {/* The skyline is at its brightest right here, so the type gets a bed. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[220%] w-[130%] -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            'radial-gradient(ellipse 55% 45% at 50% 50%, rgba(8,8,8,0.82) 0%, rgba(8,8,8,0.55) 55%, rgba(8,8,8,0) 100%)',
        }}
      />

      <div className="relative flex flex-col items-center px-6 text-center">
        <span
          className={`font-sans text-[10px] uppercase tracking-widest2 text-gold/80 transition-[opacity,transform] duration-1000 sm:text-xs ${
            settled ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'
          }`}
        >
          {eyebrow}
        </span>

        {/* h2, not h1: the cover page beneath already carries the page's single
            h1 and this overlay sits on top of it. */}
        <h2
          className={`intro-title mt-5 font-display text-[1.75rem] leading-[1.25] text-ivory sm:text-5xl ${
            settled ? 'is-settled' : ''
          }`}
        >
          <span className="sr-only">{text}</span>
          <span aria-hidden="true">
            {words.map(({ word, startIndex }, wordIndex) => (
              <span key={`${word}-${wordIndex}`}>
                <span className="intro-word">
                  {[...word].map((char, i) => (
                    <span
                      key={i}
                      className="intro-char"
                      style={{ animationDelay: `${(startIndex + i) * CHAR_STAGGER}ms` }}
                    >
                      {char}
                    </span>
                  ))}
                </span>
                {wordIndex < words.length - 1 ? ' ' : null}
              </span>
            ))}
          </span>
        </h2>

        <span
          aria-hidden="true"
          className={`mt-6 block h-px w-40 origin-center bg-gradient-to-r from-transparent via-gold to-transparent transition-transform duration-[1600ms] ease-out ${
            settled ? 'scale-x-100' : 'scale-x-0'
          }`}
        />
      </div>
    </div>
  );
}

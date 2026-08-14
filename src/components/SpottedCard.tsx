import { useT } from '../LanguageContext';
import { invitationConfig } from '../config';
import SmartImage from './SmartImage';
import Signoff from './Signoff';

type Props = { visible: boolean };

/** The gossip-column dispatch, on cream paper. */
export default function SpottedCard({ visible }: Props) {
  const t = useT();

  return (
    <article
      className={`w-[86vw] max-w-[340px] rotate-[-1.5deg] bg-ivory shadow-[0_28px_70px_rgba(0,0,0,0.7)] sm:max-w-[380px] ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
      /* [opacity,transform] only — no blur, no scale. A blur or scale swept in
         here is what turned this card permanently pixelated on phones. */
      style={{
        transitionProperty: 'opacity, transform',
        transitionDuration: '1100ms',
        transitionTimingFunction: 'cubic-bezier(0.2, 0.7, 0.3, 1)',
      }}
    >
      {/* Masthead */}
      <div className="flex items-baseline justify-between border-b border-ink/20 px-5 py-3">
        <span className="font-sans text-[9px] uppercase tracking-widest2 text-ink/70 sm:text-[10px]">
          {t.spottedCard.eyebrow}
        </span>
        <span className="font-sans text-[9px] uppercase tracking-widest2 text-ink/50 sm:text-[10px]">
          {t.spottedCard.dateline}
        </span>
      </div>

      <div className="px-5 py-5">
        <p className="text-center font-display text-lg italic leading-snug text-ink sm:text-xl">
          «{t.spottedCard.pullQuote}»
        </p>

        {/* In colour, not greyscale: grayscale is a filter, and desaturating
            throws away the warmest thing on the card. */}
        <div className="relative mt-5 aspect-square w-full overflow-hidden">
          <SmartImage
            src={invitationConfig.spottedPhoto}
            alt={t.alt.spotted}
            variant="interior"
            className="h-full w-full object-cover"
            style={{ objectPosition: invitationConfig.spottedPhotoFocus }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-black/20"
          />
        </div>

        <div className="mt-5 space-y-3 font-body text-[15px] leading-relaxed text-ink/85 sm:text-base">
          {t.spottedCard.body.map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>

        {/* In ink rather than gold: gold disappears on cream paper. */}
        <div className="mt-6">
          <Signoff size="sm" align="left" className="[&_span]:!text-ink" />
        </div>
      </div>
    </article>
  );
}

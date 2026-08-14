import { useT } from '../LanguageContext';
import { invitationConfig } from '../config';
import GoldLine from './GoldLine';
import Reveal from './Reveal';
import Signoff from './Signoff';
import SmartImage from './SmartImage';

export default function FinalSection() {
  const t = useT();

  return (
    <section className="relative flex min-h-[70vh] flex-col items-center justify-center px-6 py-24 text-center sm:py-32">
      <div className="relative z-10 flex flex-col items-center">
        <Reveal>
          {/* A square window on a 2:3 source shows only about two-thirds of the
              height, so the focus point is set per photo — otherwise faces get
              cropped through. */}
          <div className="h-28 w-28 overflow-hidden rounded-full border border-gold/50 sm:h-32 sm:w-32">
            <SmartImage
              src={invitationConfig.closingPhoto}
              alt={t.alt.portraitClosing}
              variant="silhouette"
              className="h-full w-full object-cover"
              style={{ objectPosition: invitationConfig.closingPhotoFocus }}
            />
          </div>
        </Reveal>

        <Reveal delay={140}>
          <h2 className="mt-10 font-display text-2xl tracking-widest text-onsurface sm:text-4xl">
            {t.final.seeYouThere}
          </h2>
        </Reveal>

        <Reveal delay={240}>
          <GoldLine className="mx-auto mt-6 w-20" />
        </Reveal>

        <Reveal delay={340}>
          <p className="mt-6 font-display text-xl tracking-widest3 text-gold sm:text-3xl">
            {t.final.name}
          </p>
        </Reveal>

        <Reveal delay={440}>
          <Signoff size="lg" className="mt-10" />
        </Reveal>

        <Reveal delay={560}>
          <p className="mt-14 font-body text-xs italic text-onsurface/40 sm:text-sm">
            {invitationConfig.creatorCredit}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

import { useT } from '../LanguageContext';
import { invitationConfig } from '../config';
import PhotoBackdrop from './PhotoBackdrop';
import SectionLabel from './SectionLabel';
import GoldLine from './GoldLine';
import Reveal from './Reveal';

export default function GossipIntro() {
  const t = useT();

  return (
    <section className="relative overflow-hidden px-6 py-24 sm:py-32">
      <PhotoBackdrop
        src={invitationConfig.closingPhoto}
        variant="silhouette"
        opacity={0.2}
        blurPx={6}
        grayscale={0.7}
        sizingClassName="[background-size:cover] [background-position:50%_20%]"
        overlayClassName="bg-gradient-to-b from-transparent via-transparent to-transparent"
        transparent
      />

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <Reveal>
          <SectionLabel>{t.gossipIntro.label}</SectionLabel>
        </Reveal>

        <Reveal delay={140}>
          <p className="mt-8 font-display text-2xl leading-snug text-onsurface sm:text-4xl">
            {t.gossipIntro.quote}
          </p>
        </Reveal>

        <Reveal delay={260}>
          <GoldLine className="mx-auto mt-8 w-24" />
        </Reveal>

        <Reveal delay={380}>
          <div className="mt-8 space-y-4 font-body text-base leading-relaxed text-onsurface/75 sm:text-lg">
            <p>{t.gossipIntro.body1}</p>
            <p>{t.gossipIntro.body2}</p>
          </div>
        </Reveal>

        <Reveal delay={500}>
          <p className="mt-10 font-sans text-[10px] uppercase tracking-widest2 text-gold sm:text-xs">
            {t.gossipIntro.notice}
          </p>
        </Reveal>
      </div>
    </section>
  );
}

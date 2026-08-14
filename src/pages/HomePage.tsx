import { useEffect } from 'react';
import { useT } from '../LanguageContext';
import { invitationConfig } from '../config';
import BokehField from '../components/BokehField';
import ScrollProgress from '../components/ScrollProgress';
import FloatingNav from '../components/FloatingNav';
import Hero from '../components/Hero';
import GossipTicker from '../components/GossipTicker';
import GossipIntro from '../components/GossipIntro';
import BlindItems from '../components/BlindItems';
import Scoop from '../components/Scoop';
import Countdown from '../components/Countdown';
import EntourageSection from '../components/EntourageSection';
import TheNight from '../components/TheNight';
import DressCode from '../components/DressCode';
import Rsvp from '../components/Rsvp';
import FinalSection from '../components/FinalSection';
import SpottedToast from '../components/SpottedToast';
import MusicPlayer from '../components/MusicPlayer';

export default function HomePage() {
  const t = useT();

  // Arriving from the cover, the guest should land at the top of the night.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      {/* The bokeh field is a sibling of <main>, fixed behind everything. Every
          section root below must stay transparent or it will hide the field. */}
      <BokehField />

      <ScrollProgress />
      <FloatingNav />

      <main className="relative z-10 w-full overflow-x-hidden">
        <Hero />
        <GossipTicker />
        <GossipIntro />
        <BlindItems />
        <Scoop />
        <Countdown />

        <EntourageSection
          label={t.roses.label}
          heading={t.roses.heading}
          note={t.roses.note}
          names={invitationConfig.roses}
          tone="surface"
        />
        <EntourageSection
          label={t.gossips.label}
          heading={t.gossips.heading}
          note={t.gossips.note}
          names={invitationConfig.gossipsAndShots.names}
          tone="alt"
        />
        <EntourageSection
          label={t.gifts.label}
          heading={t.gifts.heading}
          note={t.gifts.note}
          names={invitationConfig.giftBearers}
          tone="surface"
        />
        <EntourageSection
          label={t.blueBills.label}
          heading={t.blueBills.heading}
          note={t.blueBills.note}
          names={invitationConfig.billBearers}
          tone="alt"
        />

        <TheNight />
        <DressCode />
        <Rsvp />
        <FinalSection />
      </main>

      <MusicPlayer />
      <SpottedToast />
    </>
  );
}

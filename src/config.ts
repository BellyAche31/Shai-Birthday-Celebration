/**
 * Every non-translatable value for the invitation lives here.
 * Visible copy lives in src/i18n.ts instead.
 *
 * NOTE ON THE AGE: the celebrant's age is never written anywhere in this
 * project — not as a numeral, not spelled out. Every place it would appear
 * renders the literal string `###`.
 */

export type ProgramItem = { time: string; title: string };

export type ArtVariant =
  | 'city'
  | 'texture'
  | 'silhouette'
  | 'interior'
  | 'champagne'
  | 'flowers'
  | 'jewelry'
  | 'architecture'
  | 'flash'
  | 'nightlife';

export type PaletteColor = { name: string; hex: string; image?: string };
export type Contact = { name: string; phone: string; tel: string };

export const invitationConfig = {
  name: 'Shai',

  // ISO local time — drives the countdown and the calendar file.
  eventDate: '2026-09-26T17:00:00',
  venue: 'DOS CASA DE AMENA',
  address: 'Far East Ave, Bankers Village, Bagumbong, Caloocan City',

  dressCodePalette: {
    women: [
      { name: 'Midnight Blue', hex: '#1a2744', image: '/images/dresscode-women-midnight.png' },
      { name: 'Emerald Green', hex: '#0b6e4f', image: '/images/dresscode-women-emerald.png' },
      { name: 'Burgundy', hex: '#5c1a2e', image: '/images/dresscode-women-burgundy.png' },
    ] as PaletteColor[],
    men: [{ name: 'Blue', hex: '#1e3a6d' }] as PaletteColor[],
    menReferenceImage: '/images/dresscode-men-navy.png',
  },

  // PLACEHOLDER — real names and mobile numbers to be filled in before sending.
  // `tel` is the +63 form with no spaces so it dials straight from a tap.
  contacts: [] as Contact[],

  allowPlusOnes: false,

  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Dos+Casa+De+Amena%2C+Far+East+Ave%2C+Bankers+Village%2C+Bagumbong%2C+Caloocan+City',
  wazeUrl: 'https://www.waze.com/ul?q=Dos%20Casa%20De%20Amena%20Bagumbong%20Caloocan%20City&navigate=yes',
  rsvpUrl: 'https://forms.gle/',

  // Each photo carries its own focus point: the crops differ per slot, and a
  // shared value crops through a face in at least one of them.
  portraitPhoto: '/images/photo-cover.jpg',
  portraitPhotoFocus: '58% 41%',
  portraitPhotoAlt: '/images/photo-gold.jpg',
  portraitPhotoAltFocus: '50% 28%',
  spottedPhoto: '/images/photo-spotted.jpg',
  spottedPhotoFocus: '50% 26%',
  closingPhoto: '/images/photo-closing.jpg',
  closingPhotoFocus: '55% 8%',

  musicFile: '/audio/background-music.mp3',
  musicVolume: 0.3,
  autoplayOnOpen: true,

  program: [
    { time: '5:00 PM', title: 'ARRIVAL' },
    { time: '5:30 PM', title: 'WELCOME' },
    { time: '6:00 PM', title: 'DINNER' },
    { time: '6:45 PM', title: '### ROSES' },
    { time: '7:15 PM', title: '### GOSSIPS' },
    { time: '7:45 PM', title: '### GIFTS' },
    { time: '8:15 PM', title: '### BLUE BILLS' },
    { time: '8:45 PM', title: 'CELEBRATION' },
  ] as ProgramItem[],

  // PLACEHOLDER — the four entourage lists. Real names get filled in here.
  roses: [] as string[],
  gossipsAndShots: { names: [] as string[] },
  giftBearers: [] as string[],
  billBearers: [] as string[],

  creatorCredit: '— made by JC Gasmen',

  /**
   * FABRICATED FEATURE — "just RSVP'd" toast notices.
   * These names are invented set dressing for the gossip-column conceit; none
   * of them is a real guest. The component filters out any name that collides
   * with a real entourage first name so the toast can never appear to announce
   * a genuine reply. Delete this array, the `rsvpToast` string in i18n.ts and
   * the marked block in SpottedToast.tsx to remove the feature cleanly.
   */
  rsvpTickerNames: [
    'Althea', 'Amelia', 'Andrei', 'Angelo', 'Aubrey', 'Ava', 'Bea', 'Beatrice',
    'Bianca', 'Bryan', 'Camila', 'Camille', 'Carla', 'Carlo', 'Chloe', 'Christine',
    'Clara', 'Daniel', 'Dana', 'Dexter', 'Divine', 'Eleanor', 'Elena', 'Elias',
    'Ella', 'Emma', 'Emman', 'Erika', 'Ethan', 'Faye', 'Felix', 'Fiona',
    'Francis', 'Gabriel', 'Gelo', 'Gian', 'Grace', 'Hannah', 'Harold', 'Hazel',
    'Henry', 'Iris', 'Isabelle', 'Ivan', 'Ivy', 'Jack', 'Jasmine', 'Jayvee',
    'Jenny', 'Jerome', 'Jessa', 'Jomar', 'Joyce', 'Julia', 'Julian', 'Kate',
    'Kaye', 'Kenneth', 'Kian', 'Leo', 'Lester', 'Lila', 'Liza', 'Lorna',
    'Lucas', 'Mabel', 'Marcus', 'Marga', 'Marielle', 'Maya', 'Miguel', 'Mika',
    'Naomi', 'Nathan', 'Nena', 'Nica', 'Nikko', 'Nina', 'Noel', 'Olivia',
    'Oliver', 'Owen', 'Paolo', 'Patricia', 'Penelope', 'Pia', 'Quinn', 'Rachel',
    'Rhea', 'Rica', 'Rowena', 'Ruby', 'Sebastian', 'Shane', 'Sienna', 'Sofia',
    'Tessa', 'Trisha', 'Victoria', 'Zara',
  ] as string[],
};

export type InvitationConfig = typeof invitationConfig;

export default invitationConfig;

/**
 * Every visible string in the invitation.
 *
 * `tl` is declared as `Copy`, so TypeScript refuses to compile if the two
 * locales drift out of structural sync. The language toggle is currently off
 * (see LanguageContext) and `tl` is tree-shaken out of the bundle — expected.
 *
 * The celebrant's age is never written. `###` is the final rendered content
 * everywhere it would otherwise appear.
 */

export type Lang = 'en' | 'tl';

const en = {
  cover: {
    tapSeal: 'Tap the seal to open your invitation',
    sealBrokenNote: "Shai's ### birthday",
    innerLine1: 'Shaina reigns at ###',
    innerLine2: 'A new chapter, a timeless reign',
    innerCaption: 'September 26, 2026 · Caloocan City',
    openInvitation: 'Open Invitation',
    holdToOpen: 'Press and hold',
  },

  intro: {
    title: "Shai's ### Birthday",
    eyebrow: 'You are cordially invited to',
    skip: 'Skip',
  },

  spottedCard: {
    eyebrow: 'Spotted: Shaina Jhianne',
    dateline: '26.09.26',
    pullQuote: 'You know you love her.',
    body: [
      'Hey, Upper East Siders. Gossip Girl here…',
      "Stepping into the spotlight and leaving childhood behind. On September 26, 2026, our favorite girl will officially be turning ###—and you're invited to witness the celebration.",
      'So put on your finest attire, bring your best secrets, and get ready for an evening filled with glamour, laughter, and memories worth gossiping about.',
      "After all, you wouldn't want to miss the party everyone will be talking about. 💋",
    ],
  },

  hero: {
    title: 'SHAINA REIGNS AT ###',
    subtitle: 'A new chapter, a timeless reign',
    place: 'New York · After Dark',
    scroll: 'Scroll',
  },

  nav: {
    home: 'HOME',
    scoop: 'THE SCOOP',
    night: 'THE NIGHT',
    rsvp: 'RSVP',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    toDark: 'Switch to dark mode',
    toLight: 'Switch to light mode',
  },

  tickerHeadlines: [
    'SHAI TURNS ### THIS SEPTEMBER',
    'THE GUEST LIST IS ALREADY A RUMOR',
    'FORMAL ATTIRE. NO BLACK. NO GOLD.',
    'DOS CASA DE AMENA, TRANSFORMED FOR ONE NIGHT ONLY',
    'SOURCES CONFIRM: THIS IS THE PARTY OF THE SEASON',
    'XOXO',
  ],

  spottedHeadlines: [
    'SPOTTED: an invitation nobody wanted to miss.',
    'BREAKING: the dress code is non-negotiable.',
    "SOURCES SAY: Shai's playlist is under lock and key.",
    'RUMOR HAS IT: the cake has a secret ingredient.',
    'SPOTTED: a guest list getting harder to get on by the hour.',
    'BREAKING: this invitation self-destructs at midnight. (Kidding. Mostly.)',
    'STYLE MEMO: black and gold are reserved for the house tonight.',
  ],

  // FABRICATED FEATURE — see invitationConfig.rsvpTickerNames. `{name}` is
  // filled with an invented name; these notices are set dressing, not real
  // replies. Remove this string with the rest of the feature.
  rsvpToast: "SPOTTED: {name} just RSVP'd.",

  gossipIntro: {
    label: 'Breaking',
    quote: '"Spotted: Shai, stepping into her next chapter."',
    body1:
      'One night, one guest list, and a city that never learned to keep a secret. The invitations went out quietly. The talk started immediately.',
    body2:
      'Everything you need is below — the hour, the address, the dress code, and the names of everyone standing beside her.',
    notice: 'Consider this your formal notice. XOXO.',
  },

  blindItems: {
    label: 'Blind Items',
    heading: "WHAT WE'VE HEARD",
    subtitle: 'Five rumors. All of them true. Tap to confirm.',
    tapToReveal: 'Tap to reveal',
    confirmed: 'Confirmed',
    tapToHide: 'Tap to hide',
    items: [
      {
        teaser: 'Which reigning girl is being celebrated all night long?',
        reveal: 'Shaina Jhianne. It has always been Shaina Jhianne.',
      },
      {
        teaser: 'Where is a certain address hosting the evening in question?',
        reveal:
          'Dos Casa De Amena — Far East Ave, Bankers Village, Bagumbong, Caloocan City.',
      },
      {
        teaser: 'What one request is the house making of every single guest?',
        reveal: 'Phones down during the cake. Live it first, post it later.',
      },
      {
        teaser: 'At what hour does the door open on the night in question?',
        reveal: 'Five o\'clock in the evening. Arrive early; the first toast will not wait.',
      },
      {
        teaser: 'Which two colours are strictly forbidden on the guest list?',
        reveal: 'Black and gold. The house is wearing those — you are not.',
      },
    ],
  },

  scoop: {
    label: 'The Scoop',
    heading: 'SHAINA REIGNS AT ###',
    dateDisplay: 'SATURDAY, SEPTEMBER 26, 2026',
    timeDisplay: "Five o'clock in the evening",
    dateLabel: 'The Date',
    timeLabel: 'The Hour',
    venueLabel: 'The Place',
    googleMaps: 'Google Maps',
    waze: 'Waze',
  },

  countdown: {
    label: 'Counting Down',
    arrived: 'THE NIGHT HAS ARRIVED.',
    days: 'Days',
    hours: 'Hours',
    minutes: 'Minutes',
    seconds: 'Seconds',
  },

  insidersNote: "The insider's note",

  roses: {
    label: 'The ### Roses',
    heading: 'A GENTLEMAN AND A DANCE, EACH IN TURN',
    note: 'A rose, a hand offered, and one dance apiece.',
  },
  gossips: {
    label: 'The ### Gossips and Shots',
    heading: 'THE INSIDE SOURCES',
    note: 'A message, a memory, or a piece of advice — then a toast to seal it.',
  },
  gifts: {
    label: 'The ### Gifts',
    heading: 'A KEEPSAKE TO MARK IT',
    note: 'Something small enough to hold and long enough to keep.',
  },
  blueBills: {
    label: 'The ### Blue Bills',
    heading: 'A BLESSING FOR THE JOURNEY AHEAD',
    note: 'A blue bill and a wish for everything that comes next.',
  },

  theNight: {
    label: 'The Night',
    heading: 'THE RUNNING ORDER',
  },

  downloads: {
    programme: 'Download the Programme',
    hint: 'A printable copy of the evening — running order, dress code and every name.',
    preparing: 'Preparing…',
    failed: 'The programme could not be prepared. Please try again.',
    calendar: 'Add to Calendar',
  },

  programTitles: [
    'ARRIVAL',
    'WELCOME',
    'DINNER',
    '### ROSES',
    '### GOSSIPS',
    '### GIFTS',
    '### BLUE BILLS',
    'CELEBRATION',
  ],

  dressCode: {
    label: 'The Look',
    heading: 'FORMAL ATTIRE',
    note: 'Dress as though someone is watching. Someone is.',
    styleAlert: 'Please follow the assigned color palette. Do not wear black or gold.',
    women: 'Women',
    men: 'Men',
    womenColors: ['Midnight Blue', 'Emerald Green', 'Burgundy'],
    menColors: ['Blue'],
  },

  rsvp: {
    label: "You're Invited",
    heading: 'RSVP',
    subtitle: 'Kindly confirm your seat so the house can set it for you.',
    exclusivity: 'No plus ones — this invitation is exclusive to you.',
    giftNote:
      'Your presence is the present. Should you wish to give more, a blessing in an envelope is warmly received.',
    button: 'RSVP Now',
    helper: 'The form opens in a new tab and takes under a minute.',
    contactLabel: 'Questions, or trouble with the form? Call or text us.',
  },

  final: {
    seeYouThere: 'SEE YOU THERE.',
    name: 'SHAI',
  },

  music: {
    play: 'Play background music',
    pause: 'Pause background music',
  },

  alt: {
    portrait: 'Portrait of the celebrant',
    portraitGold: 'The celebrant in a gold dress in a hotel lobby',
    portraitClosing: 'Close portrait of the celebrant',
    spotted: 'The celebrant photographed in a warm styled interior',
    skyline: 'A night skyline of the city',
    venue: 'The venue, Dos Casa De Amena',
    dressWomen: 'Reference gown in {color}',
    dressMen: 'Reference suit in {color}',
  },
};

export type Copy = typeof en;

const tl: Copy = {
  cover: {
    tapSeal: 'I-tap ang selyo upang buksan ang iyong imbitasyon',
    sealBrokenNote: 'Ang ### kaarawan ni Shai',
    innerLine1: 'Naghahari si Shaina sa ###',
    innerLine2: 'Bagong yugto, walang kupas na paghahari',
    innerCaption: 'Setyembre 26, 2026 · Lungsod ng Caloocan',
    openInvitation: 'Buksan ang Imbitasyon',
    holdToOpen: 'Pindutin at hawakan',
  },

  intro: {
    title: 'Ang ### Kaarawan ni Shai',
    eyebrow: 'Taos-puso kang inaanyayahan sa',
    skip: 'Laktawan',
  },

  spottedCard: {
    eyebrow: 'Spotted: Shaina Jhianne',
    dateline: '26.09.26',
    pullQuote: 'Alam mong mahal mo siya.',
    body: [
      'Kumusta, Upper East Siders. Gossip Girl ito…',
      'Papasok na sa liwanag at iiwan na ang pagkabata. Sa Setyembre 26, 2026, opisyal nang magiging ### ang paborito nating dalaga—at inaanyayahan kang saksihan ang pagdiriwang.',
      'Kaya isuot ang pinakamaganda mong damit, dalhin ang pinakamatatamis mong lihim, at maghanda para sa gabing puno ng ganda, halakhak, at alaalang tatagal sa usapan.',
      'Ayaw mo namang mapalampas ang partihang pag-uusapan ng lahat. 💋',
    ],
  },

  hero: {
    title: 'NAGHAHARI SI SHAINA SA ###',
    subtitle: 'Bagong yugto, walang kupas na paghahari',
    place: 'New York · Pagsapit ng Gabi',
    scroll: 'Mag-scroll',
  },

  nav: {
    home: 'HOME',
    scoop: 'ANG BALITA',
    night: 'ANG GABI',
    rsvp: 'RSVP',
    openMenu: 'Buksan ang menu',
    closeMenu: 'Isara ang menu',
    toDark: 'Lumipat sa madilim na tema',
    toLight: 'Lumipat sa maliwanag na tema',
  },

  tickerHeadlines: [
    'MAGIGING ### SI SHAI NGAYONG SETYEMBRE',
    'TSISMIS NA ANG GUEST LIST',
    'FORMAL ATTIRE. WALANG ITIM. WALANG GINTO.',
    'DOS CASA DE AMENA, IISANG GABI LAMANG',
    'KUMPIRMADO: ITO ANG PARTIHAN NG PANAHON',
    'XOXO',
  ],

  spottedHeadlines: [
    'SPOTTED: isang imbitasyong ayaw palampasin ninuman.',
    'BREAKING: hindi mapag-uusapan ang dress code.',
    'SABI NG SOURCES: nakakandado ang playlist ni Shai.',
    'TSISMIS: may lihim na sangkap ang cake.',
    'SPOTTED: pahirap nang pahirap makapasok sa guest list.',
    'BREAKING: masisira ang imbitasyong ito sa hatinggabi. (Biro lang. Medyo.)',
    'STYLE MEMO: ang itim at ginto ay para sa may-ari ng gabi.',
  ],

  // FABRICATED FEATURE — see the English entry above.
  rsvpToast: 'SPOTTED: kaka-RSVP lang ni {name}.',

  gossipIntro: {
    label: 'Breaking',
    quote: '"Spotted: si Shai, papasok na sa kanyang bagong yugto."',
    body1:
      'Isang gabi, isang guest list, at isang lungsod na hindi natutong magtago ng lihim. Tahimik na ipinadala ang mga imbitasyon. Agad namang nag-usap-usap ang lahat.',
    body2:
      'Nasa ibaba ang lahat ng kailangan mo — ang oras, ang lugar, ang dress code, at ang pangalan ng bawat isang tatayo sa tabi niya.',
    notice: 'Ituring mo itong pormal na paalala. XOXO.',
  },

  blindItems: {
    label: 'Blind Items',
    heading: 'ANG MGA NARINIG NAMIN',
    subtitle: 'Limang tsismis. Totoo lahat. I-tap para kumpirmahin.',
    tapToReveal: 'I-tap para ipakita',
    confirmed: 'Kumpirmado',
    tapToHide: 'I-tap para itago',
    items: [
      {
        teaser: 'Sinong naghaharing dalaga ang ipagdiriwang buong gabi?',
        reveal: 'Si Shaina Jhianne. Siya lang naman talaga.',
      },
      {
        teaser: 'Saang lugar gaganapin ang gabing pinag-uusapan?',
        reveal:
          'Dos Casa De Amena — Far East Ave, Bankers Village, Bagumbong, Lungsod ng Caloocan.',
      },
      {
        teaser: 'Anong iisang kahilingan ang hinihiling sa bawat bisita?',
        reveal: 'Ibaba ang telepono habang cake. Damhin muna, i-post na lang mamaya.',
      },
      {
        teaser: 'Anong oras magbubukas ang pinto sa gabing iyon?',
        reveal: 'Alas-singko ng hapon. Maagang dumating; hindi maghihintay ang unang toast.',
      },
      {
        teaser: 'Aling dalawang kulay ang mahigpit na ipinagbabawal sa mga bisita?',
        reveal: 'Itim at ginto. Iyon ang suot ng may-ari ng gabi — hindi mo iyon isusuot.',
      },
    ],
  },

  scoop: {
    label: 'Ang Balita',
    heading: 'NAGHAHARI SI SHAINA SA ###',
    dateDisplay: 'SABADO, SETYEMBRE 26, 2026',
    timeDisplay: 'Alas-singko ng hapon',
    dateLabel: 'Ang Petsa',
    timeLabel: 'Ang Oras',
    venueLabel: 'Ang Lugar',
    googleMaps: 'Google Maps',
    waze: 'Waze',
  },

  countdown: {
    label: 'Ang Pagbibilang',
    arrived: 'DUMATING NA ANG GABI.',
    days: 'Araw',
    hours: 'Oras',
    minutes: 'Minuto',
    seconds: 'Segundo',
  },

  insidersNote: 'Ang paalala ng insider',

  roses: {
    label: 'Ang ### Roses',
    heading: 'ISANG GINOO AT ISANG SAYAW, ISA-ISA',
    note: 'Isang rosas, isang kamay na iaalok, at tig-isang sayaw.',
  },
  gossips: {
    label: 'Ang ### Gossips and Shots',
    heading: 'ANG MGA INSIDE SOURCE',
    note: 'Isang mensahe, alaala, o payo — at isang toast upang selyuhan ito.',
  },
  gifts: {
    label: 'Ang ### Gifts',
    heading: 'ISANG ALAALANG TATANDAAN',
    note: 'Sapat na maliit upang hawakan at sapat na tagal upang itago.',
  },
  blueBills: {
    label: 'Ang ### Blue Bills',
    heading: 'ISANG BASBAS PARA SA PAGLALAKBAY',
    note: 'Isang asul na papel at isang hiling para sa lahat ng darating.',
  },

  theNight: {
    label: 'Ang Gabi',
    heading: 'ANG TAKBO NG GABI',
  },

  downloads: {
    programme: 'I-download ang Programa',
    hint: 'Kopyang mapi-print ng gabi — takbo ng programa, dress code at bawat pangalan.',
    preparing: 'Inihahanda…',
    failed: 'Hindi naihanda ang programa. Pakisubukang muli.',
    calendar: 'Idagdag sa Kalendaryo',
  },

  programTitles: [
    'PAGDATING',
    'PAGSALUBONG',
    'HAPUNAN',
    '### ROSES',
    '### GOSSIPS',
    '### GIFTS',
    '### BLUE BILLS',
    'PAGDIRIWANG',
  ],

  dressCode: {
    label: 'Ang Kasuotan',
    heading: 'FORMAL ATTIRE',
    note: 'Magbihis na parang may nakatingin. Meron.',
    styleAlert: 'Pakisunod ang itinakdang color palette. Huwag magsuot ng itim o ginto.',
    women: 'Kababaihan',
    men: 'Kalalakihan',
    womenColors: ['Midnight Blue', 'Emerald Green', 'Burgundy'],
    menColors: ['Blue'],
  },

  rsvp: {
    label: 'Ikaw ay Inaanyayahan',
    heading: 'RSVP',
    subtitle: 'Pakikumpirma ang iyong upuan upang maihanda ito para sa iyo.',
    exclusivity: 'Walang plus one — ang imbitasyong ito ay para lamang sa iyo.',
    giftNote:
      'Ang presensya mo ang regalo. Kung nais mong magbigay pa, malugod na tinatanggap ang basbas sa sobre.',
    button: 'Mag-RSVP Na',
    helper: 'Magbubukas ang form sa bagong tab at kukuha ng wala pang isang minuto.',
    contactLabel: 'May tanong, o may problema sa form? Tawagan o i-text kami.',
  },

  final: {
    seeYouThere: 'MAGKITA TAYO DOON.',
    name: 'SHAI',
  },

  music: {
    play: 'Patugtugin ang musika',
    pause: 'Ihinto ang musika',
  },

  alt: {
    portrait: 'Larawan ng may kaarawan',
    portraitGold: 'Ang may kaarawan sa gintong damit sa lobby ng hotel',
    portraitClosing: 'Malapitang larawan ng may kaarawan',
    spotted: 'Ang may kaarawan sa isang mainit na interior',
    skyline: 'Ang skyline ng lungsod sa gabi',
    venue: 'Ang lugar, Dos Casa De Amena',
    dressWomen: 'Sanggunian na gown sa kulay {color}',
    dressMen: 'Sanggunian na suit sa kulay {color}',
  },
};

export const copy: Record<Lang, Copy> = { en, tl };

export default copy;

export const VOLUMES = [30, 50, 100];

export const STORAGE_KEY = 'valentino_notion_bag_v1';

export const CRAFT_PILLARS = [
  'Roman Rockstud Glass',
  'Cold-Pressed Bergamot',
  'Bourbon Vanilla',
  'Haute Concentration',
];

export const FRAGRANCES = [
  {
    id: 'born-in-roma-uomo-intense',
    index: '01',
    tabLabel: 'Born in Roma Intense',
    name: 'Born in Roma Uomo Intense',
    concentration: 'Eau de Parfum Intense',
    tags: ['Uomo', 'Intense'],
    family: 'Amber Fougère',
    wear: 'Evening',
    image: '/images/born-in-roma-uomo-intense.webp',
    description:
      'A nocturnal study in contrast where cool aromatic lavandin meets dark bourbon vanilla infusion. Grounded by smoked vetiver, it carries understated warmth long after dusk.',
    prices: { 30: 95, 50: 130, 100: 165 },
    metrics: {
      intensity: 90,
      longevity: 88,
      sillage: 85,
    },
    pyramid: {
      top: {
        name: 'Bourbon Vanilla Infusion',
        origin: 'Madagascar',
        image: '/images/mood-vanilla.webp',
        summary: 'Bourbon Vanilla',
        description:
          'Hand-cured dark pods steeped without excess sugar for an immediate, dry amber warmth with subtle leathery nuance.',
      },
      heart: {
        name: 'Lavandin',
        origin: 'Provence',
        image: '/images/mood-bergamot.webp',
        summary: 'Lavandin',
        description:
          'Crisp aromatic clarity harvested at dawn to cut cleanly through the darker vanilla opening like cool Roman stone.',
      },
      base: {
        name: 'Smoked Vetiver',
        origin: 'Haiti',
        image: '/images/mood-vetiver.webp',
        summary: 'Smoked Vetiver',
        description:
          'Earthy root depth distilled slowly to anchor the trail with calm, architectural poise well into evening.',
      },
    },
  },
  {
    id: 'born-in-roma-donna',
    index: '02',
    tabLabel: 'Born in Roma Donna',
    name: 'Born in Roma Donna',
    concentration: 'Eau de Parfum',
    tags: ['Donna'],
    family: 'Floriental Woody',
    wear: 'Day & Evening',
    image: '/images/born-in-roma-donna.webp',
    description:
      'Couture jasmine trio illuminated by crisp Italian bergamot and tart blackcurrant bud. Settling over dry guaiac wood and bourbon vanilla, it balances radiance with structure.',
    prices: { 30: 95, 50: 130, 100: 165 },
    metrics: {
      intensity: 78,
      longevity: 82,
      sillage: 80,
    },
    pyramid: {
      top: {
        name: 'Blackcurrant & Italian Bergamot',
        origin: 'Burgundy · Calabria',
        image: '/images/mood-bergamot.webp',
        summary: 'Blackcurrant',
        description:
          'Bright dark-berry tension energized by cold-pressed citrus peel for a sharp, modern daylight opening.',
      },
      heart: {
        name: 'Jasmine Trio',
        origin: 'India · Grasse',
        image: '/images/mood-vanilla.webp',
        summary: 'Jasmine Trio',
        description:
          'Three luminous jasmine extracts stitched together into a supple floral core with quiet silk-like softness.',
      },
      base: {
        name: 'Bourbon Vanilla & Guaiac Wood',
        origin: 'Madagascar · Paraguay',
        image: '/images/mood-vetiver.webp',
        summary: 'Guaiac Wood',
        description:
          'Restrained dark vanilla pressed against dry smoked wood, leaving a composed trail from morning to night.',
      },
    },
  },
  {
    id: 'born-in-roma-coral-fantasy',
    index: '03',
    tabLabel: 'Coral Fantasy',
    name: 'Born in Roma Uomo Coral Fantasy',
    concentration: 'Eau de Toilette',
    tags: ['Uomo'],
    family: 'Fruity Amber',
    wear: 'Dusk',
    image: '/images/born-in-roma-coral-fantasy.webp',
    description:
      'Inspired by the coral sky sweeping over Rome at sunset, crisp red apple meets bright Calabrian bergamot. Warm clary sage and dry tobacco accord linger into night.',
    prices: { 30: 95, 50: 130, 100: 165 },
    metrics: {
      intensity: 74,
      longevity: 76,
      sillage: 75,
    },
    pyramid: {
      top: {
        name: 'Red Apple Accord & Calabrian Bergamot',
        origin: 'Trentino · Calabria',
        image: '/images/mood-bergamot.webp',
        summary: 'Red Apple',
        description:
          'Orchard crispness layered with sparkling bergamot zest to evoke fleeting golden-hour warmth.',
      },
      heart: {
        name: 'Clary Sage & Geranium',
        origin: 'Provence',
        image: '/images/mood-vetiver.webp',
        summary: 'Clary Sage',
        description:
          'Crisp aromatic dryness lending effortless balance and tailored contrast against radiant fruit.',
      },
      base: {
        name: 'Tobacco Accord & Patchouli',
        origin: 'Atelier Accord',
        image: '/images/mood-leather.webp',
        summary: 'Tobacco',
        description:
          'Honeyed dry leaf folded over clean patchouli for a soft terracotta ember at close range.',
      },
    },
  },
  {
    id: 'born-in-roma-uomo-extradose',
    index: '04',
    tabLabel: 'Uomo Extradose',
    name: 'Born in Roma Uomo Extradose',
    concentration: 'Parfum',
    tags: ['Uomo', 'Intense'],
    family: 'Woody Aromatic',
    wear: 'Night',
    image: '/images/valentino-uomo-intense.webp',
    description:
      'The highest-concentration Parfum in the line, crafted for bold nocturnal intensity with a razor-sharp woody-aromatic profile. A charged spicy opening gives way to wild lavandin and deep smoked vetiver woods that linger effortlessly through the night.',
    prices: { 30: 95, 50: 130, 100: 165 },
    metrics: {
      intensity: 96,
      longevity: 94,
      sillage: 90,
    },
    pyramid: {
      top: {
        name: 'Spicy Blend & Bergamot',
        origin: 'Calabria · Tellicherry',
        image: '/images/mood-bergamot.webp',
        summary: 'Spicy Bergamot',
        description:
          'Electric aromatic spice sharpened with cold-pressed bergamot zest for an immediate, high-contrast nocturnal opening.',
      },
      heart: {
        name: 'Wild Lavandin',
        origin: 'Provence',
        image: '/images/mood-vanilla.webp',
        summary: 'Wild Lavandin',
        description:
          'Concentrated, untamed lavandin harvested at peak tension to carry brisk herbal authority across the core.',
      },
      base: {
        name: 'Vetiver & Deep Woods',
        origin: 'Haiti · Atelier Accord',
        image: '/images/mood-leather.webp',
        summary: 'Vetiver & Woods',
        description:
          'Smoked vetiver root layered over dark, resinous woods for powerful, long-wearing depth after dark.',
      },
    },
  },
];

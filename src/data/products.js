// Prices are in USD. Change a price here and it updates everywhere on the site.
// Names and descriptions come from the Figma design.
// TODO: in the design, Dubai Royale, Nutella Overload, The OG Gooey and Cookie Monster reuse the
// Bueno / Birthday / Lotus descriptions (placeholders) — replace them with the real copy.
// TODO: the menu design shows "7.5$" on every card as a placeholder; the prices below are used instead.
//
// `art` places the photo inside a 411 × 524 product card exactly as in Figma (card pixels):
//   x, y, w, h  = the photo's box; iw, ih, rotate = the photo's own size and rotation inside that box.
//   `home` is the Freshly Baked card on the homepage, `menu` is the Menu page card.
//   `textY` (menu only) = how many px lower the name and description sit under taller photos.

export const cookies = [
  {
    id: 'cookie-bueno',
    name: 'Bueno Cookie',
    category: 'cookies',
    price: 2.5,
    image: '/images/cookies/bueno.webp',
    description: 'A chocolate chip cookie topped with creamy Kinder Bueno chocolate and a drizzle of melted chocolate.',
    menuDescription:
      'A soft, chewy chocolate chip cookie topped with creamy Kinder Bueno chocolate and a drizzle of melted chocolate.',
    featured: true,
    art: {
      home: { x: 53.6, y: 23.87, w: 300.85, h: 289.55 },
      menu: { x: 53.6, y: 5, w: 300.85, h: 289.55 },
    },
  },
  {
    id: 'cookie-birthday',
    name: 'Birthday Cookie',
    category: 'cookies',
    price: 2.5,
    image: '/images/cookies/birthday.webp',
    description: 'A soft, buttery cookie loaded with colorful sprinkles and a sweet, crunchy finish.',
    featured: true,
    art: {
      home: { x: 65, y: 31, w: 285, h: 288.9 },
      menu: { x: 65, y: 5, w: 285, h: 289 },
    },
  },
  {
    id: 'cookie-lotus',
    name: 'Lotus Cookie',
    category: 'cookies',
    price: 2.5,
    image: '/images/cookies/lotus.webp',
    description:
      'A soft, gooey cookie topped with crunchy Lotus Biscoff biscuits and rich caramelized cookie butter.',
    featured: true,
    art: {
      home: { x: -17, y: -19, w: 422.06, h: 383.2, iw: 275.5, ih: 344.2, rotate: -68.21 },
      menu: { x: 53.97, y: -22, w: 280.12, h: 347.6, iw: 275.5, ih: 344.25, rotate: -0.71 },
    },
  },
  {
    id: 'cookie-dubai-royale',
    name: 'Dubai Royale',
    category: 'cookies',
    price: 2.5,
    image: '/images/cookies/pistachio.webp',
    description:
      'A soft, chewy chocolate chip cookie topped with creamy Kinder Bueno chocolate and a drizzle of melted chocolate.',
    featured: false,
    art: { menu: { x: 55, y: -11, w: 294, h: 347, position: 'top', textY: 14 } },
  },
  {
    id: 'cookie-nutella-overload',
    name: 'Nutella Overload',
    category: 'cookies',
    price: 2.5,
    image: '/images/cookies/chocolate.webp',
    description: 'A soft, buttery cookie loaded with colorful sprinkles and a sweet, crunchy finish.',
    featured: false,
    art: { menu: { x: 62.6, y: -18, w: 289, h: 361, textY: 14 } },
  },
  {
    id: 'cookie-og-gooey',
    name: 'The OG Gooey',
    category: 'cookies',
    price: 2.5,
    image: '/images/cookies/og-gooey.webp',
    description:
      'A soft, gooey cookie topped with crunchy Lotus Biscoff biscuits and rich caramelized cookie butter.',
    featured: false,
    art: { menu: { x: 67, y: -8, w: 273, h: 342, textY: 14 } },
  },
  {
    id: 'cookie-monster',
    name: 'Cookie Monster',
    category: 'cookies',
    price: 2.5,
    image: '/images/cookies/cookie-monster.webp',
    description:
      'A soft, chewy chocolate chip cookie topped with creamy Kinder Bueno chocolate and a drizzle of melted chocolate.',
    featured: false,
    art: { menu: { x: 60, y: 28, w: 307, h: 288, textY: 14 } },
  },
  // Not on the Menu design, but kept (they are in Build a Box). Their menu cards reuse the framing
  // of the cookie photos above that have the same shape.
  {
    id: 'cookie-chocolate',
    name: 'Chocolate Cookie',
    category: 'cookies',
    price: 2.5,
    image: '/images/cookies/chocolate.webp',
    description: 'Double chocolate dough loaded with dark and milk chocolate chunks.',
    featured: false,
    art: { menu: { x: 62.6, y: -18, w: 289, h: 361, textY: 14 } },
  },
  {
    id: 'cookie-oreo',
    name: 'Oreo Cookie',
    category: 'cookies',
    price: 2.5,
    image: '/images/cookies/oreo.webp',
    description: 'Cookies-and-cream dough stuffed with Oreo pieces and white chocolate.',
    featured: false,
    // The photo is stored sideways; Build a Box turns it −90°, so the menu card does too.
    art: { menu: { x: 23, y: 0, w: 361, h: 289, iw: 289, ih: 361, rotate: -90, textY: 14 } },
  },
  {
    id: 'cookie-pistachio',
    name: 'Pistachio Cookie',
    category: 'cookies',
    price: 2.5,
    image: '/images/cookies/pistachio.webp',
    description: 'Gooey pistachio cream centre with roasted pistachios on top.',
    featured: true,
    art: {
      home: { x: 63, y: 4, w: 280, h: 326, position: 'top' },
      menu: { x: 55, y: -11, w: 294, h: 347, position: 'top', textY: 14 },
    },
  },
];

export const brownies = [
  {
    id: 'brownie-chocolate',
    name: 'Chocolate Brownie',
    category: 'brownies',
    price: 3,
    image: '/images/brownies/chocolate.webp',
    description: 'Fudgy, crackly-topped brownie made with rich dark chocolate.',
    featured: true,
    art: {
      home: { x: 66.07, y: 15, w: 302, h: 307 },
      menu: { x: 66.07, y: 10, w: 302, h: 307 },
    },
  },
  {
    id: 'brownie-lotus',
    name: 'Lotus Brownie',
    category: 'brownies',
    price: 3,
    image: '/images/brownies/lotus.webp',
    description: 'Fudgy brownie swirled with Lotus Biscoff spread and crumbs.',
    featured: true,
    art: {
      home: { x: 37.98, y: 6.24, w: 307.88, h: 300.85, iw: 302.56, ih: 295.4, rotate: -1.04 },
      menu: { x: 37.98, y: 1.24, w: 307.88, h: 300.85, iw: 302.56, ih: 295.4, rotate: -1.04 },
    },
  },
];

export const allProducts = [...cookies, ...brownies];

export const productsByCategory = {
  cookies,
  brownies,
};

// Sold from the "Mystery Cookie of the Week" section on the homepage.
export const mysteryCookie = {
  id: 'mystery-cookie',
  name: 'Mystery Cookie of the Week',
  category: 'cookies',
  price: 3,
  image: '/images/decor/cookie-doodle-mystery.svg',
  description: 'A secret new flavour every week.',
  featured: false,
};

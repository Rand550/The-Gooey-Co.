// Prices are in USD. Change a price here and it updates everywhere on the site.
// TODO: replace the descriptions with the exact copy from the Figma design.

export const cookies = [
  {
    id: 'cookie-bueno',
    name: 'Bueno Cookie',
    category: 'cookies',
    price: 2.5,
    image: '/images/cookies/bueno.png',
    description: 'Hazelnut cream centre, chunks of Kinder Bueno and a drizzle of chocolate.',
    featured: true,
  },
  {
    id: 'cookie-birthday',
    name: 'Birthday Cookie',
    category: 'cookies',
    price: 2.5,
    image: '/images/cookies/birthday.png',
    description: 'Vanilla cake dough packed with rainbow sprinkles and white chocolate.',
    featured: true,
  },
  {
    id: 'cookie-lotus',
    name: 'Lotus Cookie',
    category: 'cookies',
    price: 2.5,
    image: '/images/cookies/lotus.png',
    description: 'Brown-butter dough with a molten Lotus Biscoff heart and crushed biscuits.',
    featured: true,
  },
  {
    id: 'cookie-chocolate',
    name: 'Chocolate Cookie',
    category: 'cookies',
    price: 2.5,
    image: '/images/cookies/chocolate.png',
    description: 'Double chocolate dough loaded with dark and milk chocolate chunks.',
    featured: false,
  },
  {
    id: 'cookie-oreo',
    name: 'Oreo Cookie',
    category: 'cookies',
    price: 2.5,
    image: '/images/cookies/oreo.png',
    description: 'Cookies-and-cream dough stuffed with Oreo pieces and white chocolate.',
    featured: false,
  },
  {
    id: 'cookie-pistachio',
    name: 'Pistachio Cookie',
    category: 'cookies',
    price: 2.5,
    image: '/images/cookies/pistachio.png',
    description: 'Gooey pistachio cream centre with roasted pistachios on top.',
    featured: false,
  },
];

export const brownies = [
  {
    id: 'brownie-chocolate',
    name: 'Chocolate Brownie',
    category: 'brownies',
    price: 3,
    image: '/images/brownies/chocolate.png',
    description: 'Fudgy, crackly-topped brownie made with rich dark chocolate.',
    featured: true,
  },
  {
    id: 'brownie-lotus',
    name: 'Lotus Brownie',
    category: 'brownies',
    price: 3,
    image: '/images/brownies/lotus.png',
    description: 'Fudgy brownie swirled with Lotus Biscoff spread and crumbs.',
    featured: true,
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
  image: '/images/decor/mystery-cookie.png',
  description: 'A secret new flavour every week.',
  featured: false,
};

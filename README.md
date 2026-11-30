# The Gooey & Co.

Website for **The Gooey & Co.**, the gooiest cookies in town, baked fresh in Saida, Lebanon.
It's built with Vite, React 18, react-router-dom v6 and plain CSS.

## Run it

You need [Node.js](https://nodejs.org) 18 or newer.

```bash
npm install      # first time only
npm run dev      # start the dev server, then open http://localhost:5173
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Folder structure

```
index.html                 Page shell + Google Fonts (Sniglet, Poppins, Fredoka)
public/images/             Images exported from Figma (see the table below)
  cookies/  brownies/  decor/
src/
  main.jsx                 BrowserRouter + CartProvider + App
  App.jsx                  Routes inside the shared Layout
  styles/
    variables.css          Design tokens: colours, fonts, sizes, spacing, radius, shadows
    global.css             Reset, base typography, .container, .section, page header
  data/
    products.js            Cookies & brownies (names, prices, images, descriptions)
    testimonials.js        Customer reviews
    site.js                Nav links + contact info
  utils/format.js          formatPrice(2.5) => "2.5$"
  context/CartContext.jsx  Cart state (saved in localStorage)
  components/
    layout/                Navbar, Footer, Logo, Layout
    ui/                    Button, QuantityStepper, ProductCard, ProductImage,
                           SectionTitle, Tabs, Wave, Decor
    home/                  Hero, MysteryCookie, FreshlyBaked, BuildABox,
                           Testimonials, GooeyCTA
  pages/                   Home, OurStory, Menu, Events, Cart, NotFound
```

Each component has its own `.css` file next to it.

## Where to change things

| What | File |
| --- | --- |
| Prices, product names, descriptions, featured products | `src/data/products.js` |
| Mystery Cookie price | `mysteryCookie` in `src/data/products.js` |
| Colours, fonts, spacing, corner radius, shadows | `src/styles/variables.css` |
| WhatsApp number, Instagram, delivery area, opening hours | `src/data/site.js` |
| Navbar links | `navLinks` in `src/data/site.js` |
| Reviews | `src/data/testimonials.js` |
| Maximum items per box (12) | `MAX_ITEMS` in `src/components/home/BuildABox.jsx` |

Search the code for `TODO` to find the placeholder text that still needs the final copy.

## Images to export from Figma

Export these as PNGs (transparent background) and put them in `public/images/` with these exact names.
Until a file exists, products show a round 🍪 placeholder and decorations are simply hidden.

| File | Used for |
| --- | --- |
| `logo.png` | Navbar logo, the cookie mascot (falls back to the text "The Gooey & Co.") |
| `logo-footer.png` | Footer logo |
| `cookies/bueno.png` | Bueno cookie (menu, hero) |
| `cookies/birthday.png` | Birthday cookie (menu, hero "BDAY Cookie") |
| `cookies/lotus.png` | Lotus cookie |
| `cookies/chocolate.png` | Chocolate cookie |
| `cookies/oreo.png` | Oreo cookie |
| `cookies/pistachio.png` | Pistachio cookie |
| `cookies/top-cookie.png` | Cookie peeking in at the top of the hero (the lotus cookie in the design) |
| `brownies/chocolate.png` | Chocolate brownie (menu, hero) |
| `brownies/lotus.png` | Lotus brownie (menu, hero) |
| `decor/mystery-cookie.png` | Cookie doodle in the Mystery Cookie section (also used near the bottom CTA) |
| `decor/paper.png` | Crumpled paper sheet behind the mystery cookie doodle |
| `decor/box.jpg` | Build a Box preview + box lines in the cart |
| `decor/cookie-stack.png` | "Life's Better with a Little Gooey!" section |
| `decor/rolling-pin.png` | Hero and testimonials doodle |
| `decor/whisk-bowl.png` | Hero doodle |
| `decor/hand-left.png` | Testimonials doodles (also mirrored for the right side) |

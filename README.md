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
index.html                 Page shell + Google Fonts (Sour Gummy, Poppins, Fredoka)
public/images/             Images exported from Figma (see the table below)
  cookies/  brownies/  decor/  events/  icons/
src/
  main.jsx                 BrowserRouter + CartProvider + App
  App.jsx                  Routes inside the shared Layout
  styles/
    variables.css          Design tokens: colours, fonts, sizes, spacing, radius, shadows
    global.css             Reset, base typography, .container, .section, page header
  data/
    products.js            Cookies & brownies (names, prices, images, descriptions, photo framing)
    events.js              Upcoming workshops/events and the party packages
    testimonials.js        Customer reviews
    site.js                Nav links + contact info
  utils/format.js          formatPrice(2.5) => "2.5$"
  context/CartContext.jsx  Cart state (saved in localStorage)
  components/
    layout/                Navbar, Footer, Logo, Layout
    ui/                    Button, QuantityStepper, ProductCard, ProductImage,
                           SectionTitle, Tabs, Wave, FigmaWave, Fig, FilterBar,
                           TreatsHero
    home/                  Hero, MysteryCookie, FreshlyBaked, BuildABox,
                           Testimonials, GooeyCTA
    events/                BookingModal (the "Book Your Spot" popup)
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
| Workshops & events, party packages | `src/data/events.js` |
| Maximum items per box (12) | `MAX_ITEMS` in `src/components/home/BuildABox.jsx` |

Search the code for `TODO` to find the placeholder text that still needs the final copy.

## How the layout matches Figma

On laptops (1024 px and wider) every page is drawn from the 1512 px-wide Figma frames.
`--u` in `src/styles/variables.css` is one Figma pixel scaled to the screen, and the
`Fig` component (`src/components/ui/Fig.jsx`) places a doodle or photo at its Figma
x / y / width / height (and rotation). So `<Fig x={350} y={21} w={177} h={151}>` is the
layer at those Figma coordinates, measured from the top of its section.
On tablets and phones the sections switch to simple stacked layouts.

The forms (contact, party request, booking popup) are frontend only for now: they check
the fields and thank the visitor; the booking popup also opens WhatsApp with the details
filled in. Search the code for `TODO` for the places to connect a backend later.

## Images

All images are exported from the Figma file and live in `public/images/`:
photos are `.webp`, doodles are `.svg`.

| Folder | What |
| --- | --- |
| `cookies/`, `brownies/` | Product photos (named after the product) |
| `decor/` | Doodles (rolling pins, whisks, cookie doodles, arrows, sparks), stickers, papers, the cookie stack, the cartoon hands, the Menu doodle pattern |
| `events/` | Workshop photos, Sweet Moments polaroids, party package icons |
| `icons/` | Our Story icons (oven, heart, cookie, phone, Instagram, pin, clock) |
| `logo.png`, `logo-footer.png` | Navbar and footer logos |

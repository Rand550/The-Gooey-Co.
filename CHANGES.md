# Changes log

A list of every change made to match the website to the designers' Figma file
("GOOEY WEBSITE REVAMP"). Newest changes are at the bottom of each page section.

## Setup

- Added this changes log.

## Whole site

- Headings font: the design uses "Hey Comic", which isn't a free web font. The site used
  Sniglet Regular, which looked too thin. Switched all headings, labels and prices to
  Grandstander Bold, the closest free Google Font. If the designers can share the
  Hey Comic font file, it can replace Grandstander in `src/styles/variables.css`.
- Grandstander Bold looked too thick next to the design, so headings now use
  Sour Gummy SemiBold, which is closer to Hey Comic's weight and shapes.

## Home page

### Hero
- Added the whisk-and-bowl doodle next to "Baked For You.", where the design has it
  (the image was already in the repo but wasn't used).

### Mystery Cookie of the Week
- The crumpled paper behind the cookie doodle is now pink, as in the design (it was grey).
  New image: `public/images/decor/paper-pink.png`, exported from Figma.
- "Think you can guess this week's flavor?" now uses the heading font at 32 px, as in the
  design (it was small bold body text).
- Added the rolling-pin doodle (top right of the paper) and the whisk-and-bowl doodle
  (bottom left of the paper), as in the design.

### Freshly Baked
- Added the rolling-pin doodle (top left) and the cookie doodle (bottom left) that peek in
  from the left edge of the page, as in the design. Hidden on phones.

### Build a Box
- The box preview now shows the purple Gooey & Co. box from the design instead of a photo.
  New image: `public/images/decor/gooey-box.png`, exported from Figma.
- Cookie tiles are now in the design's order: Bueno, Chocolate, Birthday / Oreo, Lotus,
  Pistachio.
- Added the upright whisk-and-bowl doodle over the top-right corner of the panel, as in the
  design. New image: `public/images/decor/whisk-upright.svg`, exported from Figma.

### Life's Better with a Little Gooey!
- The title now breaks into two lines exactly like the design:
  "Life's Better / with a Little Gooey!".
- Added the whisk-and-bowl doodle over the top left of the cookie stack, as in the design.

## Text and responsive pass

### Text copied exactly from Figma
- Reviews now use the design's text, names and favourites (Kinder Cookie, White Lotus,
  Choco Chip). Review avatars are a plain pink letter, as in the design.
- Bueno Cookie description now matches the design.
- The birthday tile in Build a Box is labelled "BDAY Cookie", as in the design.

### Hero
- Rebuilt the hero so it scales with the screen. On laptops every cookie, label, arrow and
  doodle sits in the exact Figma position, and every font size is the Figma size scaled to
  the screen width, so nothing overlaps on smaller laptops. Before, the labels slid on top
  of the heading below 1200 px.
- Brownies now have the cream "sticker" outline and slight tilt from the design (they were
  on round circles).
- Tablet and phone: heading first, then the four treats in a 2-column grid.

### Whole page layout
- On laptops the page side margins now follow the design (120 px at the 1512 px Figma
  width, shrinking with the screen). Before, content almost touched the screen edges below
  1280 px and the edge doodles covered the section titles.
- On laptops all text sizes are the Figma sizes scaled to the screen width (with a
  minimum so text stays readable), so the page keeps the design's proportions at every
  laptop size: section titles, subtitles, body text, prices, product names, the
  "Life's Better" title and the Build a Box tiles (now the design's smaller tile text,
  so names like "Chocolate Cookie" fit on one line).

### Tablet and phone
- Edge doodles and cartoon hands are hidden on tablet and phone, where they covered the
  titles and review cards.
- Spark doodles stay on the same line as the last word of every title (they used to drop
  onto their own line on smaller screens).
- Mystery Cookie stacks text first, then the picture, on tablet. On phones the picture
  is a little smaller so its doodles stay on screen.
- Freshly Baked keeps its three cards in one row on tablet, then stacks them on phones
  (before, the third card sat alone on its own row).
- "Life's Better / with a Little Gooey!": the sparks now sit right after "Better" and right
  before "with", as in the design, at every screen size.

## Exact Figma pass

### Whole site
- Navbar measured against Figma: same height (123 px at full size), logo, link spacing and
  View Cart button size.
- Footer: every item (logo, name, tagline, Quick Links, Order & Contact, divider,
  copyright) sits at its Figma position on laptops.
- All photos replaced with the original Figma exports (sharper, smaller `.webp` files) and
  all doodles with the Figma vector files. Old unused images removed.
- The spark doodle is now the exact Figma shape.

### Home page
- Hero, Mystery Cookie, Freshly Baked, Build a Box, reviews and "Life's Better" rebuilt
  at their Figma positions and sizes, with every whisk-and-bowl, rolling pin and cookie
  doodle from the design (several were missing).
- Reviews: larger quote text, stars and names, as in the design; the cartoon hands are the
  Figma artwork.
- "Life's Better": the cookie stack runs under the footer and the cream wave flows into
  the pink band, as in the design.

### Menu page (new design)
- Pink "All Things Gooey!" header with the Bueno cookie and brownie on crumpled paper,
  the rolling pin and whisk doodles and the cream wave.
- "Freshly Baked" with working All / Cookies / Brownies filters and a working search box.
- All cookies are kept (including Chocolate, Oreo and Pistachio, which are not in the
  design) and the brownies are named Chocolate Brownie and Lotus Brownie
  (the design labels them "Bueno Cookie").
- The faint bakery-doodle pattern behind the cards, exported from Figma.

### Our Story page (new design)
- Pink header with the treats on their stickers, "Who Are We" with the cookie stack,
  "What Makes Us Gooey" value cards, and "Get in Touch" with the message form and the
  contact card (WhatsApp, Instagram, delivery, hours).

### Events page (new design)
- Same treats header as Our Story with "Workshops & Events".
- Upcoming Events cards with All / Workshops / Events filters and search.
- Book opens the "Book Your Spot" popup (name, age, phone, number of people); Confirm
  opens WhatsApp with the booking details.
- "Host a Cookie Party" package chooser and Request a Date form.
- "Sweet Moments" polaroids and reviews.
- The design's placeholder text (event descriptions, dates, "7.5$" prices and the three
  "Birthday cake" packages) is kept and marked with TODO in `src/data/events.js`.

## Fit to screen

### Whole site
- Every section now fits in one screen under the navbar on laptops and desktops, so
  nothing needs scrolling to be seen in full (the Menu product grid, the cart list and the
  footer are long lists and still scroll).
- The design scale (`--u` in `src/styles/variables.css`) used to follow only the screen
  width, so on a laptop with a browser toolbar each section was taller than the screen. It
  now also shrinks on short screens: the page never looks bigger than the Figma screen
  (1512 × 982), and each section shrinks further if it would not fit under the navbar.
- The design height of each section is listed under "Fit to screen" in
  `src/styles/global.css`; update the number there if a section's height changes in Figma.
- On short screens the sections are centred and their backgrounds and waves still run edge
  to edge.

### Home hero
- Restored the hero styles that match the Figma layout (the hero had an older stylesheet
  that no longer matched the page, so the cookies and title were out of place).
- Tablets and phones: tighter spacing, and the treat photos shrink on short screens so the
  whole hero fits in one screen. Landscape tablets show the four treats in one row.
- Tablets and phones: the wave at the bottom of the hero ends in a straight line (its
  pointed lower edge used to leave pink corners).

## Full width on laptops

### Whole site
- Fitting every section to the screen height made the sections narrower than the screen on
  laptops (empty strips at the sides, and each section a different width). Sections now
  follow the screen width again, and the page scrolls.

### Home hero
- The hero still fits in the first screen under the navbar on laptops; its pink background
  and wave run edge to edge.

### Build a Box
- New floating bar at the bottom of the screen with your box count, the total, "View box"
  and "Add to Cart". It shows while you pick treats and the "Your Box" panel is out of
  view, so you never need to scroll to check the price.

## Header waves

- Our Story, Events and Menu: the wave at the bottom of the pink header now runs from edge
  to edge on every screen. On screens wider than 1728px it stopped short of both sides, and
  the Menu wave also left a pink corner on the right at every laptop size (the page's
  `svg { max-width: 100% }` rule was squeezing it).
- Menu on tablets and phones: the wave's pointed lower edge is cropped, so the cream meets
  the products in a straight line instead of leaving pink corners.

## Tablets and narrow windows (760–1023px wide)

A browser window snapped to half of a 1920px screen is about 958px wide, which used to get the
phone layout and looked small in the middle with wide gaps at the sides.

### Hero
- Uses the Figma layout (as on laptops) from 760px wide instead of 1024px, so the treats are
  spread around the heading and run off the edges.
- The heading is 35% bigger than the scaled design and the labels 25% bigger (on one line).
  To make room, the treats sit 90 Figma px further out, the rolling pin moves up and the whisk
  moves down and right (`--big` and `--spread` in `Hero.css`).
- Still fits in the first screen.

### Mystery Cookie of the Week
- Much bigger title (across the top), text, question and button, and a bigger paper
  drawing beside the text. Below 860px the paper goes under the text.

## Hero on wide, short windows

- The hero fits the first screen, so on a wide but short window (for example 1496 × 609, a
  laptop browser with toolbars) it used to shrink to about half the window's width, with
  empty pink on both sides. Now the treats move out to the window edges, the rolling pin and
  whisk move with them, and the heading grows to fill the middle: 1.3× on windows wider than
  8:5, 1.6× wider than 2:1, 1.8× wider than 12:5. Labels grow a little too.
- The same mechanism drives the tablet layout (760–1023px) from the previous change; all the
  numbers are at the end of `src/components/home/Hero.css`.

## Navbar (laptops)

- Bigger logo (108 → 132 Figma px), links (20 → 24px) and "View Cart" button (195 × 42 →
  215 × 50, 24px text). The bar is 140 Figma px tall instead of 123 to hold the bigger logo
  (`--nav-height` in `variables.css`; the hero's fit-to-screen uses it, so it still fits).
- More space between the links (48 → 56px); "Events" to "View Cart" is 72px instead of 91px.
- The logo sits at the far left and the links and "View Cart" at the far right of the window
  (90 Figma px margins instead of the page's 120).
- The shop name "The Gooey & Co." is written beside the logo in the navbar (Fredoka Bold,
  as in the footer). Hidden on tablets (761–1023px), where the links fill the bar.

## Hero: bigger labels and whisk

- The treat names are bigger (1.45× on laptops, 1.75× on wide windows, 2× on very wide ones,
  1.4× on tablets). They grow upwards so they don't cover their arrows.
- The whisk-and-bowl doodle is 1.5× bigger (1.2× on tablets) and sits a little further right.
- Numbers: `--label-big`, `--whisk-scale` and `--whisk-dx` at the end of `Hero.css`.
- The bigger treat names no longer touch the treats: each name and its arrow move towards
  the middle, into the empty pink (`--lx` / `--ax` per treat in `Hero.css`), more the bigger
  the names are.

## Home sections: spread out and bigger (laptops)

### Mystery Cookie of the Week
- The text starts at the navbar's 90px margin and is 20% bigger (title, text, question and
  button); the drawing (paper, cookie, "?" marks, rolling pin and whisk) is 15% bigger and
  sits further right. The band is 680 Figma px tall instead of 584 to hold the bigger text.
  Numbers: `--grow` and `--art-grow` in `MysteryCookie.css`.
- Pushed further: the text starts at x 60 (was 90) and is 30% bigger (was 20%); the drawing
  is 25% bigger (was 15%) and sits 80px right (was 70px). The band is 720 Figma px tall.
- More space between the two halves: the text starts at x 30 and wraps narrower (540 Figma
  px × 1.3 instead of 600 × 1.3); the drawing sits 105px right, so the paper touches the
  right edge. The band is 770 Figma px tall to hold the extra line of text.
- Spacing taken from the newer 1440px Figma frame, sizes kept bigger: the drawing sits fully
  on screen with the paper about 44 Figma px from the right edge (moved 53px right instead of
  105px), and the text wraps narrower (470 × 1.3 Figma px) to leave a wide gap between them.

### Freshly Baked
- The content runs to the navbar's 90px margins, so the three cards are a little wider and
  bigger; the title, subtitle, tabs and "View All" are 20% bigger (`--grow` in
  `FreshlyBaked.css`). The band grows with its content.

## Sizes at 100% zoom (laptops)

The earlier "bigger" changes were judged with the browser zoomed out, so at 100% zoom they
looked too big. Sizes were reworked at 100% zoom.

- Navbar: slimmer than the design: 96 Figma px tall (was 140; design 123), 80px logo,
  20px shop name, 17px links 40px apart, 160 × 36 "View Cart" (`--nav-height` in
  `variables.css`). The hero gets the freed height, so it shows bigger.
- Hero: the heading is bigger (1.4× on 16:10 windows, 1.75× on wider ones, 1.95× on very
  wide ones) and centred a little lower in the pink (y 470). The treats are 1.15× bigger,
  each growing towards its window edge so they stay clear of the labels (`--treat-scale`).
  The whisk-and-bowl is 1.5× bigger and sits in the empty pink under the heading, between
  the brownie and the BDAY cookie (beside the heading it ran into the text and labels).
- Mystery Cookie: text at the design size from the 90px margin; the paper drawing 88% of the
  design size (`--art-grow`), its paper ending near the right edge; band 584 Figma px tall.
- Freshly Baked: title and tabs at the design size; smaller cards (48 Figma px gaps and 70px
  of space at each end of the row).
- Build a Box: the board (tabs, tiles, box picture, "Your Box") is 82% of the design size and
  centred; the title stays as it was. The band is 918 Figma px tall instead of 1059.
- What Our Cookie Lovers Say: the title sits higher (y 80 instead of 147); the cards are 88%
  of the design size (`--rs`) and centred; the band is 520 Figma px tall instead of 633, and
  the two hands move up with it.
- Life's Better: the cookie stack is 85% of the design size, shrinking towards its bottom.

## Freshly Baked cards and filter

- Smaller cards: 140 Figma px of space at each end of the row (was 70).
- Each homepage card has a full-width "Add to Cart" button under the price. The − / +
  picker now chooses how many to add (from 1); the button adds that many to the cart and
  shows "Added!" for a moment. The card is 66 card px taller (411 × 590) to hold it. Menu
  page cards are unchanged (their picker still changes the cart directly).
- The Cookies / Brownies filter pills have the cards' 1px plum border.
- Four cards in a row, lined up with the title on the left and "View All" on the right
  (two rows of two on tablets). New card: Pistachio Cookie (`featured: true` and a `home`
  photo framing in `src/data/products.js`).
- The picker starts at 0. "Add to Cart" only appears (and the card grows to hold it) once
  the picker is 1 or more; after adding, it says "Added!" and the picker goes back to 0.
- Build a Box: the board is now 72% of the design size (was 82%) and the band 840 Figma px
  tall (was 918); the title is unchanged.
- Build a Box: a rolling-pin doodle at the bottom left beside the board. Not in the
  design; hidden on tablets and phones like the other doodles.
- What Our Cookie Lovers Say: the two hands move in (x −30 and 1301 instead of −68 and
  1332) so their fingertips touch the outer review cards. The name's first letter sits in a
  small see-through circle with a pink outline (the letter's colour).
- The review cards are a little wider (377 Figma px each), so the hands' fingertips just
  overlap the outer cards' edges, as if holding them. Those two cards have 56px of padding
  on the hand side so the fingers don't cover their text.
- Life's Better: the title is bigger (64px instead of 55) and its top lines up with the
  top cookie of the stack. The text block is wider (660 Figma px, same centre) so the title
  stays on two lines; "Shop the Goodies" now sits centred under the text instead of at a
  fixed spot; the two sparks moved with the title. The whisk and bowl are 75% of the design
  size, shrinking towards the top left.

## Our Story (laptops)

- Who Are We: the paragraphs are 17px instead of 20 and wrap on their own (the design's
  hand-made line breaks were set for 20px); the second paragraph and "Explore the Menu" move
  up to keep the spacing.
- What Makes Us Gooey: title, subtitle and cards are 85% of the design size; the cards still
  run from the left margin to the right one. The lavender band is 71 Figma px shorter.
- Get in Touch: the whole block (title, form and contact card) is 85% of the design size,
  still lined up with the other titles on the left and reaching the right margin. The band
  is white instead of cream and shrinks with its content.
- Who Are We: the rolling pin and the whisk-and-bowl are 80% of the design size.
- Get in Touch: the band is pink (was white); the "Send us a message" form and the contact
  details card are both cream (the card was pink).

## Menu (laptops)

- Smaller cards: four a row instead of three, from the title's left edge to the search box's
  right edge.
- Every menu card works like the homepage cards: the picker starts at 0, and once it is 1 or
  more an "Add to Cart" button appears that adds that many to the cart (it used to change
  the cart directly, with no button).
- Trial on the first menu card only (`inlineAdd` in `Menu.jsx`): price, then the − / +
  picker (centred between the price and the button, equal gaps on both sides), then a round
  plum cart-icon button on the same bottom row. The button always
  shows; it is greyed out and does nothing while the quantity is 0, and shows a tick for a
  moment after adding. Screen readers hear "Add Bueno Cookie to cart".
- The trial layout is now on every card (Menu and homepage Freshly Baked): price on the
  left, the − / + picker centred between price and button, and a round cart-icon button on
  the right that is always shown (greyed out at 0, tick after adding). This replaces the
  wide "Add to Cart" button that appeared under the card, so cards no longer change height.

## Events (laptops)

- Upcoming Events: title 62px (was 72.6); the three event cards are 345 Figma px wide
  instead of 409 (everything inside shrinks with them), spread from the left margin to the
  right one. The band is 110 Figma px shorter.
- Host a Cookie Party: title, subtitle and the package / date card are 85% of the design
  size, still from the left margin to the right one. The band is 92 Figma px shorter.
- Choose a Package: each package has its own name and description (suggestions to check
  with the shop, in `src/data/events.js`): Birthday Bash, Little Chefs Class, Friends
  Get-Together.
- Sweet Moments: title and photos are 85% of the design size (the review cards keep their
  design size and place); the kids-decorating photo moves right so it overlaps the middle
  photo. The band is 775 Figma px tall (design 789).
- Sweet Moments reviews: new sample reviews about workshops and parties (`eventReviews` in
  `src/data/events.js`, marked TODO: replace with real reviews before launch), each showing
  what the person booked or joined. The first letter of the name sits in a pink-outlined
  circle, as on the homepage.
- Event cards are wider and a little shorter (480 × 565 card px instead of 409 × 616, same
  text sizes): a slightly shorter photo, with some breathing room between the title, text,
  date pill and price / Book row. On laptops the three cards fill the row 30 Figma px apart;
  the band is 108 Figma px shorter than the design. Tablets and phones get the same card shape.
- Sweet Moments: the rolling pin and cookie doodles on the photos are 1.5 × bigger (laptops).

## Cart sidebar (replaces the cart page)

- The cart is now a sidebar (`src/components/layout/CartDrawer.jsx` / `.css`, from the Figma
  "Cart sidebar": 460px wide, cream, rounded on the left, soft shadow) that slides in from the
  right over a dimmed page. The old Cart page (`src/pages/Cart.jsx` / `.css`) is removed.
- Opened by "View Cart" in the navbar, "Cart" in the footer, or an old `/cart` link (which goes
  to the homepage with the sidebar open). Closed by the × button, Escape or a click on the
  dimmed page; keyboard focus stays inside while it is open and returns to "View Cart" after.
- Header: trash button (clears the cart), "Your Cart", close button. Each item: photo on a pink
  square, name, category (COOKIE / BROWNIE / BOX, plus the contents of a Build-a-Box), a pink
  − n + pill (− at 1 removes the item) and the line price. Each row is as tall as its text, so
  long names and box contents push the next item down instead of overlapping it. Bottom: the
  total and "Order on WhatsApp" (sends the order with the total), with "We’ll confirm your
  order on WhatsApp" under it. No delivery line or fee (orders may be picked up). An empty
  cart shows a "Shop the Goodies" button to the Menu.
- Sizes: about 82% of the Figma design (380px wide instead of 460, smaller text, photos,
  buttons and quantity pills).
- Each cart item has a small pink trash button left of its price that removes it.

## Mystery Cookie on phones

- On phones (under 760px wide) the section is a bit smaller: less space above, below and
  between its parts, the text 17px instead of 20px, the question about 20px instead of 24px,
  and the paper drawing at most 270px wide (70% of the screen) instead of 360px (80%).

## Build a Box on phones and tablets

- When the board is one column (1000px wide or less), the order is: "Your Box" (size, list,
  total, Add to Cart), the box picture under it, then the Cookies / Brownies tabs, then the
  treats. The white panel becomes two white cards: one for your box, one for the treats (with
  the tabs tucked behind its top edge, as before).
- The box picture is smaller there (at most 240px wide, 60% of the card), so the treats
  come sooner.

## Thin lines between sections

- Where a section's top is drawn in the colour of the section above (a wave or strip), a
  height that isn't a whole number of pixels let a thin line of the background show at the
  seam. Each of these now overlaps by 1px: hero → Mystery Cookie, reviews → Life's Better
  (home), the header → products (Menu), and the header → the first band (Our Story, Events).

## Menu

- Removed the Cookie Monster cookie (and its picture, `public/images/cookies/cookie-monster.webp`):
  it isn't a real product.

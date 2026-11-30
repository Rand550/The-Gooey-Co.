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

import Fig, { FigImage } from '../ui/Fig.jsx';
import FigmaWave from '../ui/FigmaWave.jsx';
import './Hero.css';

/*
 * Hero — every number below is the layer's position in the Figma "FINAL WEBSITE" frame,
 * measured from the bottom of the navbar (Figma y − 123). On laptops they are used as-is
 * (scaled to the screen); on tablets and phones the treats become a 2-column grid.
 */
const treats = [
  {
    id: 'bueno',
    first: 'Bueno',
    second: 'Cookie',
    image: '/images/cookies/bueno.webp',
    backdrop: { x: -215, y: 70, w: 512, h: 501 },
    photo: { x: -212, y: 77, w: 488, h: 469 },
    label: { x: 132, y: 82, w: 303, accent: true },
    arrow: { src: '/images/decor/arrow-bueno.svg', x: 259.95, y: 127, w: 38, h: 44, rotate: 180, flipY: true },
  },
  {
    id: 'lotus-brownie',
    first: 'Lotus',
    second: 'Brownie',
    image: '/images/brownies/lotus.webp',
    backdrop: {
      src: '/images/decor/sticker-lotus.svg',
      x: 1097,
      y: -34,
      w: 670.426,
      h: 699.692,
      iw: 547,
      ih: 488.309,
      rotate: -114.35,
    },
    photo: { x: 1174.89, y: 18.33, w: 557.839, h: 549.226, iw: 472.491, ih: 461.321, rotate: -11.96 },
    label: { x: 968, y: 84, w: 209, accent: true },
    arrow: { src: '/images/decor/arrow-lotus.svg', x: 1114, y: 117, w: 49.803, h: 53.639, iw: 38, ih: 44, rotate: -18.13 },
  },
  {
    id: 'chocolate-brownie',
    first: 'Chocolate',
    second: 'Brownie',
    image: '/images/brownies/chocolate.webp',
    backdrop: { src: '/images/decor/sticker-chocolate.svg', x: 82.89, y: 674, w: 547, h: 376 },
    photo: { x: 51, y: 659, w: 594.807, h: 600.699, iw: 486.403, ih: 494.614, rotate: 14.51 },
    label: { x: 137.13, y: 563.4, w: 260, accent: true },
    arrow: {
      src: '/images/decor/arrow-chocolate.svg',
      x: 233.04,
      y: 607,
      w: 57.732,
      h: 58.115,
      iw: 38,
      ih: 44,
      rotate: 42.41,
    },
  },
  {
    id: 'bday',
    first: 'BDAY',
    second: 'Cookie',
    image: '/images/cookies/birthday.webp',
    backdrop: { x: 857, y: 696, w: 512, h: 509 },
    photo: { x: 871, y: 702, w: 485, h: 491 },
    // In the design "BDAY Cookie" is all brown (the other three labels have a pink second word).
    label: { x: 1141, y: 607, w: 260, accent: false },
    arrow: {
      src: '/images/decor/arrow-bday.svg',
      x: 1237.95,
      y: 651,
      w: 55.908,
      h: 57.634,
      iw: 38,
      ih: 44,
      rotate: 146.74,
      flipY: true,
    },
  },
];

function box({ x, y, w, h, iw, ih, rotate, flipY }) {
  return { x, y, w, h, iw, ih, rotate, flipY };
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="stage hero__stage" style={{ '--stage-h': 981 }}>
        {/* Lotus cookie peeking in at the top */}
        <Fig className="hero__circle hero__deco hero__peek" x={480.47} y={-339} w={512} h={501} aria-hidden="true" />
        <Fig
          className="hero__deco hero__peek"
          x={477}
          y={-307.13}
          w={558.06}
          h={449.273}
          iw={440.718}
          ih={550.701}
          rotate={90.97}
          aria-hidden="true"
        >
          <FigImage src="/images/cookies/lotus.webp" />
        </Fig>

        <Fig className="hero__deco hero__pin" x={322} y={231} w={248.123} h={144.204} iw={238.307} ih={70.09} rotate={-19.1}>
          <FigImage src="/images/decor/rolling-pin-hero.svg" fit="fill" />
        </Fig>
        <Fig className="hero__deco hero__whisk" x={973.88} y={448.75} w={210.5} h={217.1} iw={167.146} ih={176.672} rotate={16.48}>
          <FigImage src="/images/decor/whisk-hero.svg" fit="fill" />
        </Fig>
        {/* Cookie tray to the right of the lotus cookie, oven mitt left of the whisk under the heading */}
        <Fig className="hero__deco hero__tray" x={835} y={122} w={240} h={155}>
          <FigImage src="/images/events/cookie-tray.webp" />
        </Fig>
        <Fig className="hero__deco hero__mitt" x={522} y={630} w={165} h={213}>
          <FigImage src="/images/events/oven-mitt.webp" />
        </Fig>

        <ul className="hero__treats">
          {treats.map((treat) => (
            <li key={treat.id} className={`hero__treat hero__treat--${treat.id}`}>
              <div className="hero__media">
                {treat.backdrop.src ? (
                  <Fig className="hero__backdrop" {...box(treat.backdrop)}>
                    <FigImage src={treat.backdrop.src} fit="fill" />
                  </Fig>
                ) : (
                  <Fig className="hero__backdrop hero__circle" {...box(treat.backdrop)} />
                )}
                <Fig className="hero__photo" {...box(treat.photo)}>
                  <FigImage src={treat.image} alt={`${treat.first} ${treat.second}`} />
                </Fig>
              </div>
              <Fig as="p" className="hero__label" x={treat.label.x} y={treat.label.y} w={treat.label.w}>
                {treat.first}{' '}
                <span className={treat.label.accent ? 'hero__label-accent' : undefined}>{treat.second}</span>
              </Fig>
              <Fig className="hero__arrow hero__deco" {...box(treat.arrow)}>
                <FigImage src={treat.arrow.src} fit="fill" />
              </Fig>
            </li>
          ))}
        </ul>

        <div className="hero__copy">
          <h1 className="hero__title">
            <span className="hero__title-script">Made with Love,</span>
            <span className="hero__title-bold">Baked For You.</span>
          </h1>
          <p className="hero__tagline">Gooiest cookies in town.</p>
        </div>

        <FigmaWave className="hero__wave" color="var(--color-cream)" />
      </div>
    </section>
  );
}

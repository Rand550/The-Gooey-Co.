import ProductImage from '../ui/ProductImage.jsx';
import Decor from '../ui/Decor.jsx';
import Wave from '../ui/Wave.jsx';
import './Hero.css';

// Positions follow the Figma layout: treats sit on cream blobs and bleed off the edges on desktop.
const treats = [
  { id: 'bueno', first: 'Bueno', second: 'Cookie', image: '/images/cookies/bueno.png', position: 'top-left' },
  { id: 'lotus-brownie', first: 'Lotus', second: 'Brownie', image: '/images/brownies/lotus.png', position: 'top-right' },
  {
    id: 'chocolate-brownie',
    first: 'Chocolate',
    second: 'Brownie',
    image: '/images/brownies/chocolate.png',
    position: 'bottom-left',
  },
  { id: 'bday', first: 'BDAY', second: 'Cookie', image: '/images/cookies/birthday.png', position: 'bottom-right' },
];

function Arrow() {
  return (
    <svg className="hero__arrow" viewBox="0 0 38 44" aria-hidden="true" focusable="false">
      <path d="M30 4 C 12 8, 6 22, 10 38" />
      <path d="M3 30 L10 39 L17 31" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="hero">
      <Decor src="/images/cookies/top-cookie.png" className="hero__top-cookie" />
      <Decor src="/images/decor/rolling-pin.png" className="hero__rolling-pin" />
      <Decor src="/images/decor/whisk-bowl.png" className="hero__whisk" />

      <ul className="hero__treats">
        {treats.map((treat) => (
          <li key={treat.id} className={`hero__treat hero__treat--${treat.position}`}>
            <div className="hero__blob">
              <ProductImage
                src={treat.image}
                alt={`${treat.first} ${treat.second}`}
                className="hero__treat-image"
              />
            </div>
            <span className="hero__label">
              <Arrow />
              {treat.first} <span className="hero__label-accent">{treat.second}</span>
            </span>
          </li>
        ))}
      </ul>

      <div className="container hero__copy">
        <h1 className="hero__title">
          <span className="hero__title-script">Made with Love,</span>
          <span className="hero__title-bold">Baked For You.</span>
        </h1>
        <p className="hero__tagline">Gooiest cookies in town.</p>
      </div>

      <Wave color="var(--color-cream-deep)" />
    </section>
  );
}

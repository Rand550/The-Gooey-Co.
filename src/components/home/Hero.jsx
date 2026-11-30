import ProductImage from '../ui/ProductImage.jsx';
import Decor from '../ui/Decor.jsx';
import Wave from '../ui/Wave.jsx';
import './Hero.css';

// The four labelled treats. Their desktop positions come from the Figma frame (see Hero.css).
const treats = [
  { id: 'bueno', first: 'Bueno', second: 'Cookie', image: '/images/cookies/bueno.png', shape: 'round' },
  { id: 'lotus-brownie', first: 'Lotus', second: 'Brownie', image: '/images/brownies/lotus.png', shape: 'sticker' },
  {
    id: 'chocolate-brownie',
    first: 'Chocolate',
    second: 'Brownie',
    image: '/images/brownies/chocolate.png',
    shape: 'sticker',
  },
  { id: 'bday', first: 'BDAY', second: 'Cookie', image: '/images/cookies/birthday.png', shape: 'round' },
];

function Arrow() {
  return (
    <svg viewBox="0 0 38 44" aria-hidden="true" focusable="false">
      <path d="M30 4 C 12 8, 6 22, 10 38" />
      <path d="M3 30 L10 39 L17 31" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__stage">
        <div className="hero__top-cookie" aria-hidden="true">
          <Decor src="/images/cookies/top-cookie.png" className="hero__top-cookie-image" />
        </div>
        <Decor src="/images/decor/rolling-pin.png" className="hero__rolling-pin" />
        <Decor src="/images/decor/whisk-bowl.png" className="hero__whisk" />

        <div className="hero__copy">
          <h1 className="hero__title">
            <span className="hero__title-script">Made with Love,</span>
            <span className="hero__title-bold">Baked For You.</span>
          </h1>
          <p className="hero__tagline">Gooiest cookies in town.</p>
        </div>

        <ul className="hero__treats">
          {treats.map((treat) => (
            <li key={treat.id} className={`hero__treat hero__treat--${treat.id}`}>
              <div className={`hero__media hero__media--${treat.shape}`}>
                <ProductImage
                  src={treat.image}
                  alt={`${treat.first} ${treat.second}`}
                  className="hero__treat-image"
                />
              </div>
              <span className="hero__label">
                {treat.first} <span className="hero__label-accent">{treat.second}</span>
              </span>
              <span className="hero__arrow">
                <Arrow />
              </span>
            </li>
          ))}
        </ul>
      </div>

      <Wave color="var(--color-cream-deep)" />
    </section>
  );
}

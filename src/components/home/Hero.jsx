import ProductImage from '../ui/ProductImage.jsx';
import Decor from '../ui/Decor.jsx';
import Wave from '../ui/Wave.jsx';
import './Hero.css';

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

function CurvedArrow() {
  return (
    <svg className="hero__arrow" viewBox="0 0 60 40" aria-hidden="true" focusable="false">
      <path d="M4 6 C 20 2, 40 10, 48 30" />
      <path d="M40 26 L48 32 L52 22" />
    </svg>
  );
}

export default function Hero() {
  return (
    <section className="hero">
      <Decor src="/images/cookies/top-cookie.png" className="hero__top-cookie" />
      <Decor src="/images/decor/rolling-pin.png" className="hero__rolling-pin" />
      <Decor src="/images/decor/whisk-bowl.png" className="hero__whisk" />

      <div className="container hero__inner">
        <div className="hero__copy">
          <h1 className="hero__title">
            Made with Love,
            <br />
            <span className="hero__title-accent">Baked For You.</span>
          </h1>
          <p className="hero__tagline">Gooiest cookies in town.</p>
        </div>

        <ul className="hero__treats">
          {treats.map((treat) => (
            <li key={treat.id} className={`hero__treat hero__treat--${treat.position}`}>
              <ProductImage
                src={treat.image}
                alt={`${treat.first} ${treat.second}`}
                className="hero__treat-image"
              />
              <span className="hero__label">
                <CurvedArrow />
                {treat.first} <span className="hero__label-accent">{treat.second}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>

      <Wave color="var(--color-cream)" />
    </section>
  );
}

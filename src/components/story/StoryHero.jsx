import ProductImage from '../ui/ProductImage.jsx';
import Decor from '../ui/Decor.jsx';
import { Spark } from '../ui/SectionTitle.jsx';
import Wave from '../ui/Wave.jsx';
import './StoryHero.css';

// Treats on cream blobs around the title, bleeding off the edges like the Figma layout.
const treats = [
  { id: 'chocolate-cookie', alt: 'Chocolate caramel cookie', image: '/images/cookies/chocolate.png', position: 'left' },
  { id: 'lotus-cookie', alt: 'Lotus caramel cookie', image: '/images/cookies/lotus.png', position: 'top' },
  { id: 'blondie', alt: 'Golden caramel blondie', image: '/images/brownies/lotus.png', position: 'right' },
  { id: 'brownie', alt: 'Chocolate chip brownie', image: '/images/brownies/chocolate.png', position: 'bottom-left' },
  { id: 'cereal-cookie', alt: 'Cereal glazed cookie', image: '/images/cookies/birthday.png', position: 'bottom-right' },
];

// Shared by Our Story and Events (same Figma layout, different copy).
export default function StoryHero({
  title = 'About Us', // TODO: confirm the Our Story hero title from Figma (the CSS export didn't include it).
  text = 'Get to know the people behind the goo, and drop us a line whenever a craving hits!',
  waveColor = 'var(--color-lavender-light)',
}) {
  return (
    <section className="story-hero">
      <Decor src="/images/decor/rolling-pin.png" className="story-hero__rolling-pin" />
      <Decor src="/images/decor/whisk-bowl.png" className="story-hero__whisk" />

      <ul className="story-hero__treats">
        {treats.map((treat) => (
          <li key={treat.id} className={`story-hero__treat story-hero__treat--${treat.position}`}>
            <ProductImage src={treat.image} alt={treat.alt} className="story-hero__image" />
          </li>
        ))}
      </ul>

      <div className="container story-hero__copy">
        <h1 className="story-hero__title">
          <Spark className="story-hero__spark story-hero__spark--left" />
          {title}
          <Spark className="story-hero__spark story-hero__spark--right" />
        </h1>
        <p className="story-hero__text">{text}</p>
      </div>

      <Wave color={waveColor} />
    </section>
  );
}

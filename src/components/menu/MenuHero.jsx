import Decor from '../ui/Decor.jsx';
import ProductImage from '../ui/ProductImage.jsx';
import { Spark } from '../ui/SectionTitle.jsx';
import Wave from '../ui/Wave.jsx';
import './MenuHero.css';

// Pink header with a cookie and a brownie sitting on crumpled parchment at either side.
export default function MenuHero() {
  return (
    <section className="menu-hero">
      <div className="menu-hero__treat menu-hero__treat--left" aria-hidden="true">
        <Decor src="/images/decor/paper.png" className="menu-hero__paper" />
        <ProductImage src="/images/cookies/chocolate.png" alt="" className="menu-hero__image" />
      </div>
      <div className="menu-hero__treat menu-hero__treat--right" aria-hidden="true">
        <Decor src="/images/decor/paper.png" className="menu-hero__paper" />
        <ProductImage src="/images/brownies/chocolate.png" alt="" className="menu-hero__image" />
      </div>

      <Decor src="/images/decor/rolling-pin.png" className="menu-hero__rolling-pin" />
      <Decor src="/images/decor/whisk-bowl.png" className="menu-hero__whisk" />

      <div className="container menu-hero__copy">
        <h1 className="menu-hero__title">
          <Spark className="menu-hero__spark menu-hero__spark--left" />
          All Things Gooey!
          <Spark className="menu-hero__spark menu-hero__spark--right" />
        </h1>
        <p className="menu-hero__text">
          From chocolate-loaded classics to colorful creations, explore all the sweet treats we’ve baked just for you!
        </p>
      </div>

      <Wave color="var(--color-cream-deep)" />
    </section>
  );
}

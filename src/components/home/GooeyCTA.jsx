import Button from '../ui/Button.jsx';
import Decor from '../ui/Decor.jsx';
import ProductImage from '../ui/ProductImage.jsx';
import { Spark } from '../ui/SectionTitle.jsx';
import './GooeyCTA.css';

export default function GooeyCTA() {
  return (
    <section className="cta">
      <Decor src="/images/decor/mystery-cookie.png" className="cta__doodle" />
      <Decor src="/images/decor/whisk-upright.svg" className="cta__whisk" />

      <div className="container cta__grid">
        <ProductImage src="/images/decor/cookie-stack.png" alt="A stack of gooey cookies" className="cta__image" />

        <div className="cta__copy">
          <h2 className="cta__title">
            <Spark className="cta__spark cta__spark--left" />
            Life’s Better
            <br />
            with a Little Gooey!
            <Spark className="cta__spark cta__spark--right" />
          </h2>
          <p className="section__lead cta__text">
            Because the best moments deserve something sweet. Pick your favorites, treat yourself, and let the gooey
            goodness begin!
          </p>
          <Button to="/menu">Shop the Goodies</Button>
        </div>
      </div>
    </section>
  );
}

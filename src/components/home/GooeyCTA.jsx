import Button from '../ui/Button.jsx';
import ProductImage from '../ui/ProductImage.jsx';
import './GooeyCTA.css';

export default function GooeyCTA() {
  return (
    <section className="cta">
      <div className="container cta__grid">
        <ProductImage src="/images/decor/cookie-stack.png" alt="A stack of gooey cookies" className="cta__image" />

        <div className="cta__copy">
          <h2 className="cta__title">Life’s Better with a Little Gooey!</h2>
          {/* TODO: replace with the exact paragraph from the design. */}
          <p className="cta__text">
            Treat yourself, surprise a friend or make any day a little sweeter. Our cookies and brownies are baked
            fresh every day and delivered warm across Saida.
          </p>
          <Button to="/menu">Shop the Goodies</Button>
        </div>
      </div>
    </section>
  );
}

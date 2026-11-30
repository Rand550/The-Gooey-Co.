import { useState } from 'react';
import { useCart } from '../../context/CartContext.jsx';
import { mysteryCookie } from '../../data/products.js';
import Button from '../ui/Button.jsx';
import Decor from '../ui/Decor.jsx';
import ProductImage from '../ui/ProductImage.jsx';
import { Spark } from '../ui/SectionTitle.jsx';
import Wave from '../ui/Wave.jsx';
import './MysteryCookie.css';

export default function MysteryCookie() {
  const { addProduct } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addProduct(mysteryCookie);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 2000);
  };

  return (
    <section className="section section--cream-deep mystery">
      <div className="container mystery__grid">
        <div className="mystery__copy">
          <h2 className="mystery__title">
            Mystery{' '}
            <span className="mystery__nowrap">
              Cookie
              <Spark className="mystery__spark" />
            </span>
            <br />
            of the Week
          </h2>
          <p className="section__lead">
            Every week, we bake up something a little different! A brand-new cookie with a secret flavor, made to
            surprise you with every bite. No spoilers, no sneak peeks, just the same gooey goodness you love with an
            unexpected twist.
          </p>
          <p className="section__lead mystery__question">Think you can guess this week’s flavor?</p>
          <div className="mystery__actions">
            <Button onClick={handleAdd}>Add to Cart</Button>
            <span className="mystery__status" role="status">
              {added ? 'Added to your cart!' : ''}
            </span>
          </div>
        </div>

        <div className="mystery__visual">
          <Decor src="/images/decor/paper-pink.png" className="mystery__paper" />
          <Decor src="/images/decor/rolling-pin.png" className="mystery__rolling-pin" />
          <Decor src="/images/decor/whisk-bowl.png" className="mystery__whisk" />
          <span className="mystery__mark mystery__mark--1" aria-hidden="true">
            ?
          </span>
          <span className="mystery__mark mystery__mark--2" aria-hidden="true">
            ?
          </span>
          <ProductImage src={mysteryCookie.image} alt="Mystery cookie" className="mystery__image" />
        </div>
      </div>

      <Wave color="var(--color-pink)" />
    </section>
  );
}

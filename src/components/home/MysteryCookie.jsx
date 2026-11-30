import { useState } from 'react';
import { useCart } from '../../context/CartContext.jsx';
import { mysteryCookie } from '../../data/products.js';
import { formatPrice } from '../../utils/format.js';
import Button from '../ui/Button.jsx';
import ProductImage from '../ui/ProductImage.jsx';
import SectionTitle from '../ui/SectionTitle.jsx';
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
    <section className="section section--cream mystery">
      <div className="container mystery__grid">
        <div className="mystery__copy">
          <SectionTitle align="left">Mystery Cookie of the Week</SectionTitle>
          {/* TODO: replace with the exact paragraph from the design. */}
          <p className="mystery__text">
            Every week we bake one top-secret flavour that isn’t on the menu. It could be fruity, nutty, extra
            chocolatey or something totally new — you’ll only find out when you take the first bite.
          </p>
          <p className="mystery__question">Think you can guess this week’s flavor?</p>
          <div className="mystery__actions">
            <Button onClick={handleAdd}>Add to Cart · {formatPrice(mysteryCookie.price)}</Button>
            <span className="mystery__status" role="status">
              {added ? 'Added to your cart!' : ''}
            </span>
          </div>
        </div>

        <div className="mystery__visual">
          <span className="mystery__mark mystery__mark--1" aria-hidden="true">?</span>
          <span className="mystery__mark mystery__mark--2" aria-hidden="true">?</span>
          <span className="mystery__mark mystery__mark--3" aria-hidden="true">?</span>
          <ProductImage src={mysteryCookie.image} alt="Mystery cookie" className="mystery__image" />
        </div>
      </div>

      <Wave color="var(--color-pink)" />
    </section>
  );
}

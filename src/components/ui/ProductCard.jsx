import { useEffect, useRef, useState } from 'react';
import { useCart } from '../../context/CartContext.jsx';
import { formatPrice } from '../../utils/format.js';
import Button from './Button.jsx';
import ProductImage from './ProductImage.jsx';
import QuantityStepper from './QuantityStepper.jsx';
import './ProductCard.css';

/**
 * Cream product card (Figma: 411 × 524, 1px plum border, 39px radius).
 * The card scales as one piece: every size inside is a Figma card pixel (var(--cu)), so it keeps the
 * design's proportions at any width. `variant` picks the homepage ("home") or Menu ("menu") layout;
 * the photo is framed with the product's `art` data (see src/data/products.js).
 * Bottom row: price, a quantity stepper (from 1) and a round cart-icon "Add to Cart" button. The
 * button is greyed out at 0; it adds the picked amount to the cart, shows a tick for a moment and
 * resets the stepper to its starting amount.
 */

function CartIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 4h2.2l2.1 10.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.5-1.2L20 8H6.2" />
      <circle cx="9.5" cy="19.5" r="1.3" />
      <circle cx="17" cy="19.5" r="1.3" />
      <path d="M13 9.5v4M11 11.5h4" />
    </svg>
  );
}

function TickIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export default function ProductCard({ product, variant = 'home' }) {
  const { addProduct } = useCart();
  // Every card starts at 1 so "Add to Cart" works straight away
  const startQty = 1;
  const [pick, setPick] = useState(startQty);
  const [added, setAdded] = useState(false);
  const addedTimer = useRef();

  useEffect(() => () => window.clearTimeout(addedTimer.current), []);

  const handleAdd = () => {
    addProduct(product, pick);
    setAdded(true);
    window.clearTimeout(addedTimer.current);
    addedTimer.current = window.setTimeout(() => {
      setAdded(false);
      setPick(startQty);
    }, 1500);
  };

  const art = product.art?.[variant] || product.art?.menu || product.art?.home || {};
  const description = (variant === 'menu' && product.menuDescription) || product.description;

  const box = { '--x': art.x ?? 55, '--y': art.y ?? 5, '--w': art.w ?? 300, '--h': art.h ?? 300 };
  const rotated = art.iw !== undefined;

  return (
    <article className={`product-card product-card--${variant}`} style={{ '--text-y': art.textY || 0 }}>
      <div className="product-card__body" />
      <div className={`product-card__art${rotated ? ' product-card__art--rotated' : ''}`} style={box}>
        {rotated ? (
          <div
            className="product-card__art-inner"
            style={{ '--iw': art.iw, '--ih': art.ih, '--r': `${art.rotate || 0}deg` }}
          >
            <ProductImage src={product.image} alt={product.name} className="product-card__image" />
          </div>
        ) : (
          <ProductImage
            src={product.image}
            alt={product.name}
            className={`product-card__image${art.position === 'top' ? ' product-card__image--top' : ''}`}
          />
        )}
      </div>
      <h3 className="product-card__name">{product.name}</h3>
      <p className="product-card__description">{description}</p>
      <div className="product-card__row">
        <span className="product-card__price">{formatPrice(product.price)}</span>
        <QuantityStepper
          className="product-card__stepper"
          value={pick}
          onChange={setPick}
          min={startQty}
          label={product.name}
        />
        <Button
          className="product-card__add"
          onClick={handleAdd}
          disabled={added || pick === 0}
          aria-live="polite"
          aria-label={added ? 'Added to cart' : `Add ${product.name} to cart`}
          title="Add to Cart"
        >
          {added ? <TickIcon /> : <CartIcon />}
        </Button>
      </div>
    </article>
  );
}

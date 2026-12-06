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
 * Menu card: the stepper is bound directly to this product's quantity in the cart.
 * Homepage card: the stepper picks how many (from 0); once it is 1 or more an "Add to Cart"
 * button shows, which adds that many, says "Added!" and then resets the stepper to 0.
 */
export default function ProductCard({ product, variant = 'home' }) {
  const { getQuantity, setProductQuantity, addProduct } = useCart();
  const quantity = getQuantity(product.id);
  const isHome = variant === 'home';
  const [pick, setPick] = useState(0);
  const [added, setAdded] = useState(false);
  const addedTimer = useRef();

  useEffect(() => () => window.clearTimeout(addedTimer.current), []);

  const handleAdd = () => {
    addProduct(product, pick);
    setAdded(true);
    window.clearTimeout(addedTimer.current);
    addedTimer.current = window.setTimeout(() => {
      setAdded(false);
      setPick(0);
    }, 1500);
  };
  const art = product.art?.[variant] || product.art?.menu || product.art?.home || {};
  const description = (variant === 'menu' && product.menuDescription) || product.description;

  const box = { '--x': art.x ?? 55, '--y': art.y ?? 5, '--w': art.w ?? 300, '--h': art.h ?? 300 };
  const rotated = art.iw !== undefined;

  return (
    <article
      className={`product-card product-card--${variant}${isHome && pick > 0 ? ' product-card--with-add' : ''}`}
      style={{ '--text-y': art.textY || 0 }}
    >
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
      <span className="product-card__price">{formatPrice(product.price)}</span>
      {isHome ? (
        <>
          <QuantityStepper
            className="product-card__stepper"
            value={pick}
            onChange={setPick}
            label={product.name}
          />
          {pick > 0 && (
            <Button className="product-card__add" onClick={handleAdd} disabled={added} aria-live="polite">
              {added ? 'Added!' : 'Add to Cart'}
            </Button>
          )}
        </>
      ) : (
        <QuantityStepper
          className="product-card__stepper"
          value={quantity}
          onChange={(next) => setProductQuantity(product, next)}
          label={product.name}
        />
      )}
    </article>
  );
}

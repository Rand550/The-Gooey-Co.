import { useCart } from '../../context/CartContext.jsx';
import { formatPrice } from '../../utils/format.js';
import ProductImage from './ProductImage.jsx';
import QuantityStepper from './QuantityStepper.jsx';
import './ProductCard.css';

/** Cream card; the stepper is bound directly to this product's quantity in the cart. */
export default function ProductCard({ product }) {
  const { getQuantity, setProductQuantity } = useCart();
  const quantity = getQuantity(product.id);

  return (
    <article className="product-card">
      <div className="product-card__media">
        <ProductImage
          src={product.image}
          alt={product.name}
          className={`product-card__image${product.imageShape === 'round' ? ' product-card__image--round' : ''}`}
        />
      </div>
      <h3 className="product-card__name">{product.name}</h3>
      <p className="product-card__description">{product.description}</p>
      <div className="product-card__footer">
        <span className="product-card__price">{formatPrice(product.price)}</span>
        <QuantityStepper
          value={quantity}
          onChange={(next) => setProductQuantity(product, next)}
          label={product.name}
        />
      </div>
    </article>
  );
}

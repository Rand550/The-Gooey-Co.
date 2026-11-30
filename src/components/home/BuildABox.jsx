import { useState } from 'react';
import { allProducts, productsByCategory } from '../../data/products.js';
import { useCart } from '../../context/CartContext.jsx';
import { formatPrice } from '../../utils/format.js';
import Button from '../ui/Button.jsx';
import Decor from '../ui/Decor.jsx';
import ProductImage from '../ui/ProductImage.jsx';
import QuantityStepper from '../ui/QuantityStepper.jsx';
import SectionTitle from '../ui/SectionTitle.jsx';
import Tabs from '../ui/Tabs.jsx';
import Wave from '../ui/Wave.jsx';
import './BuildABox.css';

const MAX_ITEMS = 12;

const tabs = [
  { id: 'cookies', label: 'Cookies' },
  { id: 'brownies', label: 'Brownies' },
];

// Short tile names used in the Build a Box design.
const tileLabels = {
  'cookie-birthday': 'BDAY Cookie',
};

// Tile order from the Figma design (Build a Box shows cookies in a different order than the menu).
const tileOrder = {
  cookies: ['cookie-bueno', 'cookie-chocolate', 'cookie-birthday', 'cookie-oreo', 'cookie-lotus', 'cookie-pistachio'],
};

function getTiles(category) {
  const products = productsByCategory[category];
  const order = tileOrder[category];
  if (!order) return products;
  return order.map((id) => products.find((product) => product.id === id)).filter(Boolean);
}

function TrashIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
    </svg>
  );
}

export default function BuildABox() {
  const { addBox } = useCart();
  const [category, setCategory] = useState('cookies');
  const [box, setBox] = useState({}); // { [productId]: quantity }
  const [message, setMessage] = useState('');

  const count = Object.values(box).reduce((sum, qty) => sum + qty, 0);
  const remaining = MAX_ITEMS - count;
  const lines = allProducts
    .filter((product) => box[product.id] > 0)
    .map((product) => ({ product, quantity: box[product.id] }));
  const total = lines.reduce((sum, line) => sum + line.product.price * line.quantity, 0);

  const setItem = (id, quantity) => {
    setMessage('');
    setBox((current) => {
      const next = { ...current };
      if (quantity <= 0) delete next[id];
      else next[id] = quantity;
      return next;
    });
  };

  const handleAddToCart = () => {
    addBox(lines);
    setBox({});
    setMessage('Your box was added to the cart!');
  };

  return (
    <section id="build-a-box" className="section section--lavender-light build">
      <Decor src="/images/decor/whisk-upright.svg" className="build__whisk" />

      <div className="container">
        <SectionTitle subtitle="Pick your favorites and create your own box!">Build a Box</SectionTitle>

        <Tabs
          tabs={tabs}
          active={category}
          onChange={setCategory}
          variant="folder"
          label="Box category"
          idPrefix="build"
        />

        <div className="build__panel">
          <ul
            className="build__tiles"
            id="build-panel"
            role="tabpanel"
            aria-labelledby={`build-tab-${category}`}
          >
            {getTiles(category).map((product) => (
              <li key={product.id} className="build__tile">
                <ProductImage src={product.image} alt="" className="build__tile-image" />
                <span className="build__tile-name">{tileLabels[product.id] || product.name}</span>
                <span className="build__tile-price">{formatPrice(product.price)}</span>
                <button
                  type="button"
                  className="build__add"
                  onClick={() => setItem(product.id, (box[product.id] || 0) + 1)}
                  disabled={remaining <= 0}
                  aria-label={`Add ${product.name} to your box`}
                >
                  +
                </button>
              </li>
            ))}
          </ul>

          <aside className="build__side" aria-label="Your box">
            <div className="build__preview">
              <Decor src="/images/decor/gooey-box.png" className="build__box-image" />
            </div>

            <div className="build__summary">
            <div className="build__summary-head">
              <h3>Your Box</h3>
              <span className="build__count" aria-live="polite">
                {count}/{MAX_ITEMS}
              </span>
            </div>

            {lines.length === 0 ? (
              <p className="build__empty">Your box is empty — tap “+” on a treat to add it.</p>
            ) : (
              <ul className="build__lines" tabIndex={0} aria-label="Items in your box">
                {lines.map(({ product, quantity }) => (
                  <li key={product.id} className="build__line">
                    <ProductImage src={product.image} alt="" className="build__thumb" />
                    <span className="build__line-name">{product.name}</span>
                    <QuantityStepper
                      size="sm"
                      value={quantity}
                      min={1}
                      max={quantity + remaining}
                      onChange={(next) => setItem(product.id, next)}
                      label={product.name}
                    />
                    <span className="build__line-price">{formatPrice(product.price * quantity)}</span>
                    <button
                      type="button"
                      className="build__trash"
                      onClick={() => setItem(product.id, 0)}
                      aria-label={`Remove ${product.name} from your box`}
                    >
                      <TrashIcon />
                    </button>
                  </li>
                ))}
              </ul>
            )}

            <div className="build__total">
              <span>Total</span>
              <span>{formatPrice(total)}</span>
            </div>

            <Button className="build__cta" onClick={handleAddToCart} disabled={count === 0}>
              Add to Cart
            </Button>
            <p className="build__message" role="status">
              {message}
            </p>
            </div>
          </aside>
        </div>
      </div>

      <Wave color="var(--color-cream)" />
    </section>
  );
}

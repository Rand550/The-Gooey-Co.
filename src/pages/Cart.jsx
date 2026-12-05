import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import { contact } from '../data/site.js';
import { formatPrice } from '../utils/format.js';
import Button from '../components/ui/Button.jsx';
import ProductImage from '../components/ui/ProductImage.jsx';
import QuantityStepper from '../components/ui/QuantityStepper.jsx';
import { Spark } from '../components/ui/SectionTitle.jsx';
import Wave from '../components/ui/Wave.jsx';
import './Cart.css';

function buildWhatsAppMessage(lines, total) {
  const rows = ['Hi The Gooey & Co.! I’d like to order:', ''];
  lines.forEach((line) => {
    rows.push(`• ${line.quantity} × ${line.name} — ${formatPrice(line.price * line.quantity)}`);
    if (line.type === 'box' && line.items) {
      line.items.forEach((item) => rows.push(`    – ${item.quantity} × ${item.name}`));
    }
  });
  rows.push('', `Total: ${formatPrice(total)}`);
  return rows.join('\n');
}

function TrashIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6" />
    </svg>
  );
}

export default function Cart() {
  const { lines, total, setQuantity, remove, clear } = useCart();
  const whatsappLink = `${contact.whatsapp.link}?text=${encodeURIComponent(buildWhatsAppMessage(lines, total))}`;
  const itemCount = lines.reduce((sum, line) => sum + line.quantity, 0);

  return (
    <>
      {/* ---------- Hero ---------- */}
      <header className="cart-hero">
        <img src="/images/decor/rolling-pin-menu.svg" alt="" aria-hidden="true" className="cart-hero__doodle cart-hero__rolling-pin" />
        <img src="/images/decor/whisk-menu.svg" alt="" aria-hidden="true" className="cart-hero__doodle cart-hero__whisk" />

        <div className="container cart-hero__copy">
          <h1 className="cart-hero__title">
            <Spark className="cart-hero__spark" />
            Your Cart
            <Spark className="cart-hero__spark cart-hero__spark--right" />
          </h1>
          <p className="cart-hero__text">
            {lines.length === 0
              ? 'Nothing gooey in here yet, let’s fix that!'
              : `${itemCount} gooey ${itemCount === 1 ? 'treat' : 'treats'} waiting for you.`}
          </p>
        </div>

        <Wave color="var(--color-cream-deep)" />
      </header>

      {/* ---------- Body ---------- */}
      <section className="cart-body">
        <div className="container">
          {lines.length === 0 ? (
            <div className="cart__empty">
              <div className="cart__empty-media">
                <ProductImage src="/images/cookies/chocolate.webp" alt="" className="cart__empty-image" />
              </div>
              <h2 className="cart__empty-title">Your cart is empty</h2>
              <p className="cart__empty-text">Looks like you haven’t picked any treats yet.</p>
              <Button to="/menu">Shop the Goodies</Button>
            </div>
          ) : (
            <div className="cart">
              <ul className="cart__lines">
                {lines.map((line) => (
                  <li key={line.key} className={`cart__line cart__line--${line.type}`}>
                    <div className="cart__media">
                      <ProductImage src={line.image} alt="" className="cart__image" />
                    </div>

                    <div className="cart__info">
                      <h2 className="cart__name">{line.name}</h2>
                      {line.type === 'box' && line.items && (
                        <ul className="cart__box-items">
                          {line.items.map((item) => (
                            <li key={item.id}>
                              {item.quantity} × {item.name}
                            </li>
                          ))}
                        </ul>
                      )}
                      <p className="cart__unit">{formatPrice(line.price)} each</p>
                    </div>

                    <div className="cart__controls">
                      <QuantityStepper
                        value={line.quantity}
                        min={1}
                        onChange={(next) => setQuantity(line.key, next)}
                        label={line.name}
                      />
                      <span className="cart__line-total">{formatPrice(line.price * line.quantity)}</span>
                    </div>

                    <button
                      type="button"
                      className="cart__remove"
                      onClick={() => remove(line.key)}
                      aria-label={`Remove ${line.name} from cart`}
                      title="Remove"
                    >
                      <TrashIcon />
                    </button>
                  </li>
                ))}
              </ul>

              <aside className="cart__summary">
                <h2 className="cart__summary-title">Order Summary</h2>

                <dl className="cart__rows">
                  <div className="cart__row">
                    <dt>Items</dt>
                    <dd>{itemCount}</dd>
                  </div>
                  <div className="cart__row">
                    <dt>Delivery</dt>
                    <dd>{contact.delivery}</dd>
                  </div>
                </dl>

                <div className="cart__total">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>

                <div className="cart__actions">
                  <Button href={whatsappLink}>Order on WhatsApp</Button>
                  <Button variant="light" onClick={clear}>
                    Clear cart
                  </Button>
                </div>

                <p className="cart__note">
                  We’ll confirm your order and delivery time on WhatsApp. {contact.hours}.
                </p>

                <Link to="/menu" className="cart__continue">
                  ← Keep shopping
                </Link>
              </aside>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
import { useEffect, useRef } from 'react';
import { useCart } from '../../context/CartContext.jsx';
import { allProducts } from '../../data/products.js';
import { contact } from '../../data/site.js';
import { formatPrice } from '../../utils/format.js';
import Button from '../ui/Button.jsx';
import ProductImage from '../ui/ProductImage.jsx';
import './CartDrawer.css';

/*
 * Cart sidebar (Figma "Cart sidebar", 460px wide, full height, from the right edge).
 * Opened by "View Cart" in the navbar, the footer's "Cart" link or the /cart address.
 * Header: clear-cart button, "Your Cart", close button. Then the items (scrolling if
 * there are many), and at the bottom the total and "Order on WhatsApp".
 */

const categoryLabels = { cookies: 'Cookie', brownies: 'Brownie' };

function lineCategory(line) {
  if (line.type === 'box') return 'Box';
  const product = allProducts.find((item) => item.id === line.key);
  return categoryLabels[line.category || product?.category] || 'Treat';
}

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
    <svg viewBox="0 0 22 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M2 6h18M8 6V3h6v3M18 6l-1 15H5L4 6M9 11v6M13 11v6" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="M3 3l12 12M15 3L3 15" />
    </svg>
  );
}

function ChatIcon() {
  return (
    <svg viewBox="0 0 26 26" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M13 2.2a10.8 10.8 0 0 0-9.3 16.3L2.2 23.8l5.5-1.4A10.8 10.8 0 1 0 13 2.2Z"
        stroke="currentColor"
        strokeWidth="2.17"
        strokeLinejoin="round"
      />
      <path
        d="M9.6 7.4c.4 0 .7.1.9.6l.9 2c.1.3 0 .6-.1.8l-.7.8c.8 1.5 2 2.7 3.6 3.5l.8-.8c.2-.2.5-.3.8-.2l2 .9c.4.2.6.5.5.9-.2 1.4-1.4 2.2-2.8 2-3.6-.5-6.6-3.5-7.1-7.1-.2-1.4.6-2.6 1.2-3.4Z"
        fill="currentColor"
      />
    </svg>
  );
}

export default function CartDrawer() {
  const { lines, total, count, setQuantity, remove, clear, isOpen, closeCart } = useCart();
  const panelRef = useRef(null);
  const closeRef = useRef(null);

  const whatsappLink = `${contact.whatsapp.link}?text=${encodeURIComponent(buildWhatsAppMessage(lines, total))}`;

  // While open: no page scrolling behind, Escape closes, Tab stays inside the sidebar,
  // and focus goes back to whatever opened it (usually "View Cart") when it closes.
  useEffect(() => {
    if (!isOpen) return undefined;
    const opener = document.activeElement;
    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();

    const onKey = (event) => {
      if (event.key === 'Escape') {
        closeCart();
        return;
      }
      if (event.key !== 'Tab') return;
      const focusable = panelRef.current.querySelectorAll(
        'a[href], button:not(:disabled), [tabindex]:not([tabindex="-1"])',
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = overflow;
      document.removeEventListener('keydown', onKey);
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, [isOpen, closeCart]);

  return (
    <div className={`cart-drawer${isOpen ? ' is-open' : ''}`}>
      <div className="cart-drawer__backdrop" onClick={closeCart} aria-hidden="true" />

      <aside
        ref={panelRef}
        className="cart-drawer__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-drawer-title"
      >
        <header className="cart-drawer__head">
          <button
            type="button"
            className="cart-drawer__round"
            onClick={clear}
            disabled={lines.length === 0}
            aria-label="Clear cart"
            title="Clear cart"
          >
            <TrashIcon />
          </button>
          <h2 id="cart-drawer-title" className="cart-drawer__title">
            Your Cart
            <span className="visually-hidden">, {count} {count === 1 ? 'item' : 'items'}</span>
          </h2>
          <button
            ref={closeRef}
            type="button"
            className="cart-drawer__round cart-drawer__close"
            onClick={closeCart}
            aria-label="Close cart"
            title="Close"
          >
            <CloseIcon />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="cart-drawer__empty">
            <p className="cart-drawer__empty-title">Your cart is empty</p>
            <p className="cart-drawer__empty-text">Nothing gooey in here yet, let’s fix that!</p>
            <Button to="/menu" onClick={closeCart}>
              Shop the Goodies
            </Button>
          </div>
        ) : (
          <ul className="cart-drawer__items">
            {lines.map((line) => (
              <li key={line.key} className="cart-item">
                <span className="cart-item__media">
                  <ProductImage src={line.image} alt="" className="cart-item__image" />
                </span>
                <div className="cart-item__info">
                  <p className="cart-item__name">{line.name}</p>
                  <p className="cart-item__category">{lineCategory(line)}</p>
                  {line.type === 'box' && line.items && (
                    <p className="cart-item__contents">
                      {line.items.map((item) => `${item.quantity} × ${item.name}`).join(', ')}
                    </p>
                  )}
                </div>
                <div className="cart-item__side">
                  <div className="cart-item__qty" role="group" aria-label={`Quantity of ${line.name}`}>
                    <button
                      type="button"
                      onClick={() => setQuantity(line.key, line.quantity - 1)}
                      aria-label={line.quantity === 1 ? `Remove ${line.name} from cart` : `Remove one ${line.name}`}
                    >
                      −
                    </button>
                    <span aria-live="polite">{line.quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(line.key, line.quantity + 1)}
                      disabled={line.quantity >= 99}
                      aria-label={`Add one ${line.name}`}
                    >
                      +
                    </button>
                  </div>
                  <div className="cart-item__price-row">
                    <button
                      type="button"
                      className="cart-item__remove"
                      onClick={() => remove(line.key)}
                      aria-label={`Remove ${line.name} from cart`}
                      title="Remove"
                    >
                      <TrashIcon />
                    </button>
                    <p className="cart-item__price">{formatPrice(line.price * line.quantity)}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        <footer className="cart-drawer__foot">
          <p className="cart-drawer__total">
            <span>Total</span>
            <span className="cart-drawer__total-price">{formatPrice(total)}</span>
          </p>

          {lines.length > 0 ? (
            <a className="cart-drawer__order" href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <ChatIcon />
              Order on WhatsApp
            </a>
          ) : (
            <span className="cart-drawer__order is-disabled" aria-disabled="true">
              <ChatIcon />
              Order on WhatsApp
            </span>
          )}
          <p className="cart-drawer__note">We’ll confirm your order on WhatsApp</p>
        </footer>
      </aside>
    </div>
  );
}

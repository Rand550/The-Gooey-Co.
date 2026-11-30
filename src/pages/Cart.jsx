import { useCart } from '../context/CartContext.jsx';
import { contact } from '../data/site.js';
import { formatPrice } from '../utils/format.js';
import Button from '../components/ui/Button.jsx';
import ProductImage from '../components/ui/ProductImage.jsx';
import QuantityStepper from '../components/ui/QuantityStepper.jsx';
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

export default function Cart() {
  const { lines, total, setQuantity, remove, clear } = useCart();
  const whatsappLink = `${contact.whatsapp.link}?text=${encodeURIComponent(buildWhatsAppMessage(lines, total))}`;

  return (
    <>
      <header className="page-header">
        <div className="container">
          <h1 className="page-header__title">Your Cart</h1>
        </div>
        <Wave color="var(--color-cream)" />
      </header>

      <div className="container page-body cart">
        {lines.length === 0 ? (
          <div className="cart__empty">
            <p className="cart__empty-emoji" aria-hidden="true">
              🍪
            </p>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven’t picked any treats yet.</p>
            <Button to="/menu">Shop the Goodies</Button>
          </div>
        ) : (
          <>
            <ul className="cart__lines">
              {lines.map((line) => (
                <li key={line.key} className="cart__line">
                  <ProductImage src={line.image} alt="" className="cart__image" />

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
                    <button
                      type="button"
                      className="cart__remove"
                      onClick={() => remove(line.key)}
                      aria-label={`Remove ${line.name} from cart`}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="cart__summary">
              <div className="cart__total">
                <span>Total</span>
                <span>{formatPrice(total)}</span>
              </div>
              <p className="cart__note">Delivery: {contact.delivery}</p>
              <div className="cart__actions">
                <Button variant="light" onClick={clear}>
                  Clear cart
                </Button>
                <Button href={whatsappLink}>Order on WhatsApp</Button>
              </div>
            </div>
          </>
        )}
      </div>
    </>
  );
}

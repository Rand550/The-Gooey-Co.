import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import { contact } from '../../data/site.js';
import './Footer.css';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Build Your Box', to: '/#build-a-box' },
  { label: 'About Us', to: '/our-story' },
];

function FooterLogo() {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  return (
    <img
      src="/images/logo-footer.png"
      alt=""
      className="footer__logo"
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const { openCart } = useCart();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__grid">
          <div className="footer__brand">
            <Link to="/" className="footer__brand-link" aria-label="The Gooey & Co. — home">
              <FooterLogo />
              <span className="footer__name">The Gooey &amp; Co.</span>
            </Link>
            <p className="footer__tagline">
              The gooiest cookies in town.
              <br />
              Baked fresh in Saida, Lebanon.
            </p>
          </div>

          <nav className="footer__col footer__col--links" aria-label="Quick links">
            <h2 className="footer__heading">Quick Links</h2>
            <ul className="footer__list">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <Link to={link.to}>{link.label}</Link>
                </li>
              ))}
              <li>
                <button type="button" className="footer__link-button" onClick={openCart} aria-haspopup="dialog">
                  Cart
                </button>
              </li>
            </ul>
          </nav>

          <div className="footer__col footer__col--contact">
            <h2 className="footer__heading">Order &amp; Contact</h2>
            <ul className="footer__list">
              <li>
                WhatsApp:{' '}
                <a href={contact.whatsapp.link} target="_blank" rel="noopener noreferrer">
                  {contact.whatsapp.display}
                </a>
              </li>
              <li>
                Instagram:{' '}
                <a href={contact.instagram.link} target="_blank" rel="noopener noreferrer">
                  {contact.instagram.handle}
                </a>
              </li>
              <li>Delivery: {contact.delivery}</li>
              <li>Open: {contact.hours}</li>
            </ul>
          </div>
        </div>

        <p className="footer__bottom">© {year} The Gooey &amp; Co. All rights reserved.</p>
      </div>
    </footer>
  );
}

import { Link } from 'react-router-dom';
import { contact } from '../../data/site.js';
import Logo from './Logo.jsx';
import './Footer.css';

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'Menu', to: '/menu' },
  { label: 'Build Your Box', to: '/#build-a-box' },
  { label: 'About Us', to: '/our-story' },
  { label: 'Cart', to: '/cart' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo />
          <p>
            The gooiest cookies in town.
            <br />
            Baked fresh in Saida, Lebanon.
          </p>
        </div>

        <nav aria-label="Quick links">
          <h2 className="footer__heading">Quick Links</h2>
          <ul className="footer__list">
            {quickLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to}>{link.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="footer__heading">Order &amp; Contact</h2>
          <ul className="footer__list">
            <li>
              <span className="footer__label">WhatsApp:</span>{' '}
              <a href={contact.whatsapp.link} target="_blank" rel="noopener noreferrer">
                {contact.whatsapp.display}
              </a>
            </li>
            <li>
              <span className="footer__label">Instagram:</span>{' '}
              <a href={contact.instagram.link} target="_blank" rel="noopener noreferrer">
                {contact.instagram.handle}
              </a>
            </li>
            <li>
              <span className="footer__label">Delivery:</span> {contact.delivery}
            </li>
            <li>
              <span className="footer__label">Hours:</span> {contact.hours}
            </li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">© {year} The Gooey &amp; Co. All rights reserved.</div>
      </div>
    </footer>
  );
}

import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { navLinks } from '../../data/site.js';
import { useCart } from '../../context/CartContext.jsx';
import Logo from './Logo.jsx';
import Button from '../ui/Button.jsx';
import './Navbar.css';

export default function Navbar() {
  const { count, openCart, isOpen } = useCart();
  const [open, setOpen] = useState(false);
  const location = useLocation();

  // Close the mobile menu whenever the page changes.
  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Logo showName />

        <button
          type="button"
          className={`navbar__toggle${open ? ' is-open' : ''}`}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="main-menu"
          onClick={() => setOpen((value) => !value)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav id="main-menu" className={`navbar__menu${open ? ' is-open' : ''}`} aria-label="Main">
          <ul className="navbar__links">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) => `navbar__link${isActive ? ' is-active' : ''}`}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <Button
            className="navbar__cart"
            onClick={() => {
              setOpen(false);
              openCart();
            }}
            aria-label={`View cart, ${count} items`}
            aria-haspopup="dialog"
            aria-expanded={isOpen}
          >
            View Cart
            {count > 0 && (
              <span className="navbar__count" aria-hidden="true">
                {count}
              </span>
            )}
          </Button>
        </nav>
      </div>
    </header>
  );
}

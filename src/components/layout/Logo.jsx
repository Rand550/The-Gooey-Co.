import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Logo.css';

/** Shop logo; falls back to the shop name in text if /images/logo.png is missing. */
export default function Logo({ className = '', onClick }) {
  const [failed, setFailed] = useState(false);

  return (
    <Link to="/" className={`logo ${className}`} aria-label="The Gooey & Co. — home" onClick={onClick}>
      {failed ? (
        <span className="logo__text">The Gooey &amp; Co.</span>
      ) : (
        <img src="/images/logo.png" alt="The Gooey & Co." className="logo__image" onError={() => setFailed(true)} />
      )}
    </Link>
  );
}

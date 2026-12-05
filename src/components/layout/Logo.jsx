import { useState } from 'react';
import { Link } from 'react-router-dom';
import './Logo.css';

/**
 * Shop logo; falls back to the shop name in text if the image file is missing.
 * showName: also write the shop name beside the picture (the navbar does).
 */
export default function Logo({ src = '/images/logo.png', className = '', onClick, showName = false }) {
  const [failed, setFailed] = useState(false);

  return (
    <Link to="/" className={`logo ${className}`} aria-label="The Gooey & Co. — home" onClick={onClick}>
      {failed ? (
        <span className="logo__text">The Gooey &amp; Co.</span>
      ) : (
        <>
          <img src={src} alt="The Gooey & Co." className="logo__image" onError={() => setFailed(true)} />
          {showName && <span className="logo__name">The Gooey &amp; Co.</span>}
        </>
      )}
    </Link>
  );
}

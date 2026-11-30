import { useEffect, useState } from 'react';
import './ProductImage.css';

/** Product photo that falls back to a round cookie-coloured 🍪 placeholder if the file is missing. */
export default function ProductImage({ src, alt, className = '' }) {
  const [failed, setFailed] = useState(!src);

  useEffect(() => {
    setFailed(!src);
  }, [src]);

  if (failed) {
    return (
      <div className={`product-image product-image--fallback ${className}`} role="img" aria-label={alt}>
        <span aria-hidden="true">🍪</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`product-image ${className}`}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

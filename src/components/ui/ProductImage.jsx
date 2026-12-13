import { useEffect, useState } from 'react';
import SkeletonImage from './SkeletonImage.jsx';
import './ProductImage.css';

/** Product photo with a round loading skeleton; falls back to a round cookie-coloured 🍪 placeholder if the file is missing. */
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
    <SkeletonImage
      src={src}
      alt={alt}
      shape="round"
      className={`product-image ${className}`}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

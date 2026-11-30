import { useState } from 'react';
import './Decor.css';

/** Absolutely positioned decorative image. Hides itself if the file is missing. */
export default function Decor({ src, className = '', style }) {
  const [hidden, setHidden] = useState(false);
  if (hidden) return null;

  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      draggable="false"
      loading="lazy"
      className={`decor ${className}`}
      style={style}
      onError={() => setHidden(true)}
    />
  );
}

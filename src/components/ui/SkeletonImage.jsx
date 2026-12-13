import { useEffect, useRef, useState } from 'react';
import './Skeleton.css';

/**
 * An <img> that shows a shimmering skeleton in its place until the picture has loaded.
 * `shape="round"` makes the skeleton a circle/oval (for cookies); the default is a rounded box.
 * Every other prop goes straight to the <img>.
 */
export default function SkeletonImage({ src, className = '', shape = 'box', onLoad, onError, ...rest }) {
  const ref = useRef(null);
  const [loaded, setLoaded] = useState(false);

  // A new picture starts loading again; one already in the browser cache counts as loaded.
  useEffect(() => {
    const img = ref.current;
    setLoaded(Boolean(img && img.complete && img.naturalWidth > 0));
  }, [src]);

  return (
    <img
      ref={ref}
      src={src}
      className={`${className}${loaded ? '' : ` skeleton skeleton--${shape}`}`}
      aria-busy={loaded ? undefined : 'true'}
      onLoad={(event) => {
        setLoaded(true);
        onLoad?.(event);
      }}
      onError={(event) => {
        setLoaded(true);
        onError?.(event);
      }}
      {...rest}
    />
  );
}

import './Fig.css';

/**
 * Places an element exactly where it sits in the Figma frame.
 * x, y, w, h are Figma pixels relative to the section's stage; they scale with the screen
 * through var(--u) (1 Figma px). For rotated layers, Figma gives a bounding box (w × h) and the
 * layer's own size (iw × ih) plus its rotation (and skew): the layer is centred in the box and rotated.
 * Only used on laptops; on tablets and phones each section sets its own layout.
 */
export default function Fig({
  x,
  y,
  w,
  h,
  iw,
  ih,
  rotate = 0,
  skewX = 0,
  flipX = false,
  flipY = false,
  as: Tag = 'div',
  className = '',
  style,
  children,
  ...rest
}) {
  const vars = { '--x': x, '--y': y, '--w': w, ...(h !== undefined && { '--h': h }), ...style };
  const transform = [rotate && `rotate(${rotate}deg)`, skewX && `skewX(${skewX}deg)`, flipX && 'scaleX(-1)', flipY && 'scaleY(-1)']
    .filter(Boolean)
    .join(' ');

  if (iw === undefined) {
    return (
      <Tag className={`fig ${className}`} style={transform ? { ...vars, '--t': transform } : vars} {...rest}>
        {children}
      </Tag>
    );
  }

  return (
    <Tag className={`fig fig--box ${className}`} style={vars} {...rest}>
      <div className="fig__inner" style={{ '--iw': iw, '--ih': ih, '--t': transform || 'none' }}>
        {children}
      </div>
    </Tag>
  );
}

/** Decorative image that fills its Fig box. */
export function FigImage({ src, alt = '', fit = 'cover', className = '' }) {
  return (
    <img
      src={src}
      alt={alt}
      aria-hidden={alt ? undefined : 'true'}
      draggable="false"
      className={`fig__img fig__img--${fit} ${className}`}
    />
  );
}

import { Link } from 'react-router-dom';
import './Button.css';

/**
 * Plum pill button.
 * - `to`   → router <Link>
 * - `href` → external <a target="_blank">
 * - else   → <button>
 * variant: primary | light | pink | soft   size: sm | md
 */
export default function Button({ to, href, variant = 'primary', size = 'md', className = '', children, ...rest }) {
  const classes = ['btn', `btn--${variant}`, `btn--${size}`, className].filter(Boolean).join(' ');

  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}

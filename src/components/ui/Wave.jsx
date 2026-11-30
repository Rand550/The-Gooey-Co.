import './Wave.css';

/** SVG wave pinned to the bottom of a section, filled with the next section's colour. */
export default function Wave({ color = 'var(--color-cream)', flip = false, className = '' }) {
  return (
    <div className={`wave${flip ? ' wave--flip' : ''} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" focusable="false">
        <path
          d="M0,30 C240,90 480,90 720,55 C960,20 1200,10 1440,45 L1440,90 L0,90 Z"
          style={{ fill: color }}
        />
      </svg>
    </div>
  );
}

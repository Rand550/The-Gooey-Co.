import './Wave.css';

/** SVG wave pinned to the bottom of a section, filled with the next section's colour. */
export default function Wave({ color = 'var(--color-cream)', flip = false, className = '' }) {
  return (
    <div className={`wave${flip ? ' wave--flip' : ''} ${className}`} aria-hidden="true">
      <svg viewBox="0 0 1440 90" preserveAspectRatio="none" focusable="false">
        <path
          d="M0,42 C160,88 340,4 540,30 C740,56 880,92 1080,58 C1260,28 1350,22 1440,40 L1440,90 L0,90 Z"
          style={{ fill: color }}
        />
      </svg>
    </div>
  );
}

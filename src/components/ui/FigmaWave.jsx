import './FigmaWave.css';

// The wave shapes from the Figma file ("Vector 4/6" and "Vector 7").
const paths = {
  soft: {
    viewBox: '0 0 1608 118',
    d: 'M396 0C208 0 0 68 0 68L830 118L1608 68C1608 68 1416 0 1252 0C1088 0 980 42 830 42C680 42 584 0 396 0Z',
  },
  tall: {
    viewBox: '0 0 1612 175.389',
    d: 'M400 0C212 0 0 127.826 0 127.826L834 175.389L1612 101.072C1612 101.072 1420 0 1256 0C1092 0 984 62.4266 834 62.4266C684 62.4266 588 0 400 0Z',
  },
};

/**
 * A Figma wave, filled with the colour of the section it flows into.
 * Each section positions it in its own CSS (left/width in % of the screen, top/height in var(--u)).
 */
export default function FigmaWave({ shape = 'soft', color, className = '' }) {
  const { viewBox, d } = paths[shape];
  return (
    <div className={`figma-wave ${className}`} aria-hidden="true">
      <svg viewBox={viewBox} preserveAspectRatio="none" focusable="false">
        <path d={d} style={{ fill: color }} />
      </svg>
    </div>
  );
}

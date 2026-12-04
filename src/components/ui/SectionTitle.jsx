import './SectionTitle.css';

/** The three-line "spark" doodle from the design (exact Figma shape, "Group 45"). */
export function Spark({ className = '' }) {
  return (
    <svg className={`spark ${className}`} viewBox="0 0 23.7855 43.2207" aria-hidden="true" focusable="false">
      <path d="M18.7402 4.65714L3.91072 14.3033C3.91072 14.3033 2.92155 14.8608 2.04081 13.6807C1.11566 12.5291 0.0111205 10.9995 1.18338 9.94567C2.39506 8.90452 16.1845 0.909931 16.1845 0.909931C16.1845 0.909931 16.8384 0.415472 17.4631 1.34238C18.1223 2.32307 19.4606 4.12003 18.7402 4.65714Z" />
      <path d="M18.7402 38.5636L3.91072 28.9174C3.91072 28.9174 2.92155 28.3599 2.04081 29.54C1.11566 30.6916 0.0111205 32.2212 1.18338 33.275C2.39506 34.3162 16.1845 42.3108 16.1845 42.3108C16.1845 42.3108 16.8384 42.8052 17.4631 41.8783C18.1223 40.8976 19.4606 39.1007 18.7402 38.5636Z" />
      <path d="M23.0425 23.704L5.36718 24.4422C5.36718 24.4422 4.232 24.4175 4.07592 22.9534C3.86713 21.491 3.69672 19.612 5.24245 19.303C6.81563 19.025 22.7542 19.1774 22.7542 19.1774C22.7542 19.1774 23.5688 19.0854 23.6337 20.2013C23.7009 21.381 23.9361 23.6092 23.0425 23.704Z" />
    </svg>
  );
}

/** Splits a text title so the last word and the spark can stay together on one line. */
function splitLastWord(children) {
  if (typeof children !== 'string') return ['', children];
  const index = children.lastIndexOf(' ');
  return index === -1 ? ['', children] : [children.slice(0, index + 1), children.slice(index + 1)];
}

/** Display-font heading with the spark doodle after it, plus an optional subtitle. */
export default function SectionTitle({ children, subtitle, as: Tag = 'h2', align = 'left', className = '' }) {
  const [start, lastWord] = splitLastWord(children);

  return (
    <div className={`section-title section-title--${align} ${className}`}>
      <Tag className="section-title__heading">
        {start}
        <span className="section-title__nowrap">
          {lastWord}
          <Spark className="section-title__spark" />
        </span>
      </Tag>
      {subtitle && <p className="section-title__subtitle">{subtitle}</p>}
    </div>
  );
}

import './SectionTitle.css';

/** The three-line "spark" doodle from the design. */
export function Spark({ className = '' }) {
  return (
    <svg className={`spark ${className}`} viewBox="0 0 24 44" aria-hidden="true" focusable="false">
      <path d="M4 4 L16 12" />
      <path d="M5 21 L21 22" />
      <path d="M4 40 L16 32" />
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

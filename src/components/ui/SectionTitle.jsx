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

/** Display-font heading with the spark doodle after it, plus an optional subtitle. */
export default function SectionTitle({ children, subtitle, as: Tag = 'h2', align = 'left', className = '' }) {
  return (
    <div className={`section-title section-title--${align} ${className}`}>
      <Tag className="section-title__heading">
        {children}
        <Spark className="section-title__spark" />
      </Tag>
      {subtitle && <p className="section-title__subtitle">{subtitle}</p>}
    </div>
  );
}

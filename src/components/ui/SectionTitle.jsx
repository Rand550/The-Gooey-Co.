import './SectionTitle.css';

/** Display-font heading with the three-line "spark" doodle after it. */
export default function SectionTitle({ children, subtitle, as: Tag = 'h2', align = 'center', className = '' }) {
  return (
    <div className={`section-title section-title--${align} ${className}`}>
      <Tag className="section-title__heading">
        {children}
        <svg className="section-title__spark" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
          <path d="M6 20 L2 26" />
          <path d="M14 14 L14 4" />
          <path d="M22 20 L30 14" />
        </svg>
      </Tag>
      {subtitle && <p className="section-title__subtitle">{subtitle}</p>}
    </div>
  );
}

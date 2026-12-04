import './FilterBar.css';

function SearchIcon() {
  return (
    <svg className="filter-bar__search-icon" viewBox="0 0 25 25" aria-hidden="true" focusable="false">
      <path d="M21.3825 21.3824L16.9533 16.9532M19.3461 11.2003C19.3461 15.6991 15.6991 19.346 11.2004 19.346C6.70164 19.346 3.05469 15.6991 3.05469 11.2003C3.05469 6.70158 6.70164 3.05463 11.2004 3.05463C15.6991 3.05463 19.3461 6.70158 19.3461 11.2003Z" />
    </svg>
  );
}

/**
 * Pill filter tabs on the left and a search box on the right (Menu and Events pages).
 * `filters` = [{ id, label, width }] — width is the Figma pill width; `gap` the Figma space between pills.
 */
export default function FilterBar({
  filters,
  active,
  onFilter,
  query,
  onQuery,
  gap = 16,
  label = 'Show',
  placeholder = 'Search Goodies',
  className = '',
}) {
  return (
    <div className={`filter-bar ${className}`} style={{ '--gap': gap }}>
      <div className="filter-bar__filters" role="group" aria-label={label}>
        {filters.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`filter-bar__filter${active === item.id ? ' is-active' : ''}`}
            style={{ '--w': item.width }}
            aria-pressed={active === item.id}
            onClick={() => onFilter(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      <label className="filter-bar__search">
        <span className="visually-hidden">{placeholder}</span>
        <input
          type="search"
          value={query}
          onChange={(event) => onQuery(event.target.value)}
          placeholder={placeholder}
          className="filter-bar__search-input"
        />
        <SearchIcon />
      </label>
    </div>
  );
}

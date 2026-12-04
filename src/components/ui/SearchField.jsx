import { useId } from 'react';
import './SearchField.css';

/** Lavender pill search box with a magnifier icon (Menu + Events). */
export default function SearchField({ value, onChange, label, placeholder, className = '' }) {
  const id = useId();

  return (
    <div className={`search-field ${className}`}>
      <label htmlFor={id} className="visually-hidden">
        {label}
      </label>
      <input
        id={id}
        type="search"
        className="search-field__input"
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      <svg className="search-field__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <circle cx="11" cy="11" r="7" />
        <path d="M20 20l-3.5-3.5" />
      </svg>
    </div>
  );
}

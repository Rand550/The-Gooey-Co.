import { useRef } from 'react';
import './Tabs.css';

/**
 * tabs: [{ id, label }]
 * variant: "pill" (Freshly Baked) | "folder" (Build a Box — sits on top of a white panel)
 * The panel the tabs control should have id={`${idPrefix}-panel`} and role="tabpanel".
 */
export default function Tabs({ tabs, active, onChange, variant = 'pill', label, idPrefix = 'tabs', className = '' }) {
  const listRef = useRef(null);

  const handleKeyDown = (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    event.preventDefault();
    const index = tabs.findIndex((tab) => tab.id === active);
    const step = event.key === 'ArrowRight' ? 1 : -1;
    const nextIndex = (index + step + tabs.length) % tabs.length;
    onChange(tabs[nextIndex].id);
    listRef.current?.querySelectorAll('[role="tab"]')[nextIndex]?.focus();
  };

  return (
    <div
      ref={listRef}
      className={`tabs tabs--${variant} ${className}`}
      role="tablist"
      aria-label={label}
      onKeyDown={handleKeyDown}
    >
      {tabs.map((tab) => {
        const selected = tab.id === active;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`${idPrefix}-tab-${tab.id}`}
            aria-selected={selected}
            aria-controls={`${idPrefix}-panel`}
            tabIndex={selected ? 0 : -1}
            className={`tabs__tab${selected ? ' is-active' : ''}`}
            onClick={() => onChange(tab.id)}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

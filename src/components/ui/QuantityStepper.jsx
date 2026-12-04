import './QuantityStepper.css';

/** Pink pill "− n +" stepper. */
export default function QuantityStepper({ value, onChange, min = 0, max = 99, label = 'item', size = 'md', className = '' }) {
  const decrease = () => onChange(Math.max(min, value - 1));
  const increase = () => onChange(Math.min(max, value + 1));

  return (
    <div className={`stepper stepper--${size} ${className}`} role="group" aria-label={`Quantity of ${label}`}>
      <button
        type="button"
        className="stepper__btn"
        onClick={decrease}
        disabled={value <= min}
        aria-label={`Remove one ${label}`}
      >
        −
      </button>
      <span className="stepper__value" aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        className="stepper__btn"
        onClick={increase}
        disabled={value >= max}
        aria-label={`Add one ${label}`}
      >
        +
      </button>
    </div>
  );
}

import { useEffect, useRef, useState } from 'react';
import { contact } from '../../data/site.js';
import './BookingModal.css';

/**
 * "Book Your Spot" popup (Figma: 520 × 528 cream card on a dark overlay).
 * Frontend only: on Confirm it opens WhatsApp with the booking details filled in,
 * so the bakery can confirm the spot there.
 */
export default function BookingModal({ event, onClose }) {
  const dialogRef = useRef(null);
  const [people, setPeople] = useState(1);
  const [done, setDone] = useState(false);

  // Close with Escape, keep focus inside the popup and stop the page scrolling behind it.
  useEffect(() => {
    const dialog = dialogRef.current;
    const previous = document.activeElement;
    dialog.querySelector('input')?.focus();
    document.body.style.overflow = 'hidden';

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab') return;
      const items = dialog.querySelectorAll('button:not(:disabled), input, a[href]');
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
      previous?.focus?.();
    };
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const message = [
      `Hi The Gooey & Co.! I’d like to book: ${event.title} (${event.date}, ${event.time}).`,
      `Name: ${data.get('name')}`,
      data.get('age') && `Age: ${data.get('age')}`,
      data.get('phone') && `Phone: ${data.get('phone')}`,
      `Number of people: ${people}`,
    ]
      .filter(Boolean)
      .join('\n');
    window.open(`${contact.whatsapp.link}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setDone(true);
  };

  return (
    <div className="booking" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="booking__card" role="dialog" aria-modal="true" aria-labelledby="booking-title" ref={dialogRef}>
        <button type="button" className="booking__close" onClick={onClose} aria-label="Close">
          <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
            <path d="M3 3l10 10M13 3L3 13" />
          </svg>
        </button>

        <h2 id="booking-title" className="booking__title">
          Book Your Spot
        </h2>
        <p className="booking__intro">Fill in your details and we’ll confirm your booking on WhatsApp.</p>
        <p className="visually-hidden">
          {event.title}, {event.date}, {event.time}
        </p>

        {done ? (
          <div className="booking__done" role="status">
            <p>
              Thank you! We opened WhatsApp with your booking for <strong>{event.title}</strong>. Send the message and
              we’ll confirm your spot.
            </p>
            <button type="button" className="booking__confirm" onClick={onClose}>
              Done
            </button>
          </div>
        ) : (
          <form className="booking__form" onSubmit={handleSubmit}>
            <label className="booking__field booking__field--full">
              <span>Full Name</span>
              <input name="name" type="text" autoComplete="name" placeholder="e.g. Lara Haddad" required />
            </label>
            <label className="booking__field">
              <span>Age</span>
              <input name="age" type="number" min="1" max="120" inputMode="numeric" placeholder="e.g. 12" />
            </label>
            <label className="booking__field">
              <span>Phone Number</span>
              <input name="phone" type="tel" autoComplete="tel" placeholder="+961 __ ___ ___" required />
            </label>
            <div className="booking__field booking__field--full">
              <span id="booking-people">Number of People</span>
              <div className="booking__people" role="group" aria-labelledby="booking-people">
                <button
                  type="button"
                  onClick={() => setPeople((n) => Math.max(1, n - 1))}
                  disabled={people <= 1}
                  aria-label="One person fewer"
                >
                  −
                </button>
                <span aria-live="polite">{people}</span>
                <button
                  type="button"
                  onClick={() => setPeople((n) => Math.min(30, n + 1))}
                  disabled={people >= 30}
                  aria-label="One person more"
                >
                  +
                </button>
              </div>
            </div>
            <button type="submit" className="booking__confirm">
              Confirm Booking
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

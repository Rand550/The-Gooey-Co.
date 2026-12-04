import { useCallback, useMemo, useState } from 'react';
import BookingModal from '../components/events/BookingModal.jsx';
import Fig, { FigImage } from '../components/ui/Fig.jsx';
import FilterBar from '../components/ui/FilterBar.jsx';
import SectionTitle, { Spark } from '../components/ui/SectionTitle.jsx';
import TreatsHero from '../components/ui/TreatsHero.jsx';
import { events, partyPackages } from '../data/events.js';
import { testimonials } from '../data/testimonials.js';
import { formatPrice } from '../utils/format.js';
import './Events.css';

// Figma "Events" frame. Each section's positions are Figma pixels from the top of that section.

const filters = [
  { id: 'all', label: 'All', width: 72 },
  { id: 'workshops', label: 'Workshops', width: 123 },
  { id: 'events', label: 'Events', width: 122 },
];

// Sweet Moments reviews, in the design's order.
const momentReviews = ['rami', 'lea', 'maya'].map((id) => testimonials.find((review) => review.id === id));

function EventCard({ event, onBook }) {
  return (
    <article className="event-card">
      <img src={event.image} alt="" className="event-card__image" loading="lazy" />
      <h3 className="event-card__title">{event.title}</h3>
      <p className="event-card__text">{event.description}</p>
      <p className="event-card__when">
        <span>{event.date}</span>
        <span>{event.time}</span>
      </p>
      <p className="event-card__price">{formatPrice(event.price)}</p>
      <button type="button" className="event-card__book" onClick={() => onBook(event)}>
        Book<span className="visually-hidden"> {event.title}</span>
      </button>
    </article>
  );
}

function PartyForm() {
  const [selected, setSelected] = useState(partyPackages[0].id);
  const [sent, setSent] = useState(false);

  // Frontend only for now: the form checks the fields and thanks the visitor.
  // TODO: send the request somewhere (email service or WhatsApp) once there is a backend.
  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
    setSelected(partyPackages[0].id);
  };

  return (
    <form className="party" onSubmit={handleSubmit} onInput={() => sent && setSent(false)}>
      <fieldset className="party__packages">
        <legend className="party__heading">Choose a Package</legend>
        {partyPackages.map((item) => (
          <label key={item.id} className={`package${selected === item.id ? ' is-selected' : ''}`}>
            <input
              type="radio"
              name="package"
              value={item.id}
              checked={selected === item.id}
              onChange={() => setSelected(item.id)}
              className="visually-hidden"
            />
            <img src={item.icon} alt="" className="package__icon" />
            <span className="package__title">{item.title}</span>
            <span className="package__details">{item.details}</span>
          </label>
        ))}
      </fieldset>

      <div className="party__request">
        <h3 className="party__heading party__heading--request">Request a Date</h3>
        <div className="party__fields">
          <label className="party__field">
            <span>Name</span>
            <input name="name" type="text" autoComplete="name" required />
          </label>
          <label className="party__field">
            <span>Phone</span>
            <input name="phone" type="tel" autoComplete="tel" required />
          </label>
          <label className="party__field party__field--wide">
            <span>Date</span>
            <input name="date" type="date" required />
          </label>
          <label className="party__field party__field--wide">
            <span>Notes</span>
            <textarea name="notes" />
          </label>
        </div>
        <div className="party__actions">
          <button type="submit" className="party__send">
            Send Request
          </button>
          <p className="party__status" role="status">
            {sent ? 'Thank you! We’ll message you to confirm the date.' : ''}
          </p>
        </div>
      </div>
    </form>
  );
}

export default function Events() {
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [booking, setBooking] = useState(null);
  const closeBooking = useCallback(() => setBooking(null), []);

  const shown = useMemo(() => {
    const text = query.trim().toLowerCase();
    return events.filter(
      (event) => (filter === 'all' || event.type === filter) && (!text || event.title.toLowerCase().includes(text)),
    );
  }, [filter, query]);

  return (
    <>
      <TreatsHero
        className="events-hero"
        height={570}
        waveTop={495}
        waveColor="var(--color-cream-deep)"
        title="Workshops & Events"
        text="From cookie decorating to private baking parties, join us for sweet, hands-on experiences made for cookie lovers of all ages."
      >
        <Fig x={292} y={87} w={177} h={151}>
          <FigImage src="/images/decor/rolling-pin-menu.svg" fit="fill" />
        </Fig>
        <Fig x={1036.9} y={194} w={149} h={163}>
          <FigImage src="/images/decor/whisk-menu.svg" fit="fill" />
        </Fig>
        <Fig x={1042} y={154} w={39.83} h={49.22} iw={23.79} ih={43.22} rotate={-25.01}>
          <Spark className="treats-hero__spark" />
        </Fig>
        <Fig x={400.3} y={200.2} w={37.14} h={48.75} iw={23.79} ih={43.22} rotate={159.99} flipY>
          <Spark className="treats-hero__spark" />
        </Fig>
      </TreatsHero>

      {/* Cream band: Upcoming Events (Figma y 693, 897 tall) */}
      <section className="events-upcoming" aria-label="Upcoming Events">
        <div className="stage-container events-upcoming__inner">
          <SectionTitle
            className="section-title--figma events-upcoming__title"
            subtitle="Discover our upcoming workshops, get creative and make something delicious."
          >
            Upcoming Events
          </SectionTitle>

          <FilterBar
            className="events-upcoming__toolbar"
            filters={filters}
            active={filter}
            onFilter={setFilter}
            query={query}
            onQuery={setQuery}
            gap={17.5}
          />

          {shown.length > 0 ? (
            <div className="events-upcoming__grid">
              {shown.map((event) => (
                <EventCard key={event.id} event={event} onBook={setBooking} />
              ))}
            </div>
          ) : (
            <p className="events-upcoming__empty" role="status">
              No events match “{query.trim()}”. Try another search!
            </p>
          )}
        </div>

        <div className="stage events-upcoming__decor" style={{ '--stage-h': 0 }} aria-hidden="true">
          <Fig x={-117} y={820} w={254.04} h={193.08} iw={253.76} ih={71.65} rotate={-31.31}>
            <FigImage src="/images/decor/rolling-pin-reviews.svg" fit="fill" />
          </Fig>
          <Fig x={1361} y={819} w={240} h={216}>
            <FigImage src="/images/decor/cookie-doodle-cta.svg" fit="fill" />
          </Fig>
        </div>
      </section>

      {/* Lavender band: Host a Cookie Party (Figma y 1590, 817 tall) */}
      <section className="events-party" aria-label="Host a Cookie Party">
        <div className="events__pattern events__pattern--party" aria-hidden="true" />
        <svg className="events-party__wave" viewBox="0 0 1608 118" preserveAspectRatio="none" aria-hidden="true">
          <path d="M396 0C208 0 0 68 0 68L830 118L1608 68C1608 68 1416 0 1252 0C1088 0 980 42 830 42C680 42 584 0 396 0Z" />
        </svg>
        <div className="stage-container events-party__inner">
          <SectionTitle className="section-title--figma events-party__title" subtitle="Pick your favorites and create your own box!">
            Host a Cookie Party
          </SectionTitle>
          <PartyForm />
        </div>
      </section>

      {/* Pink band: Sweet Moments (Figma y 2407; positions measured from y 2336) */}
      <section className="events-moments" aria-label="Sweet Moments">
        <div className="stage events-moments__stage" style={{ '--stage-h': 860 }}>
          <div className="events-moments__head">
            <h2 className="events-moments__title">
              Sweet{' '}
              <span className="events__nowrap">
                Moments
                <Spark className="events-moments__spark" />
              </span>
            </h2>
            <p className="events-moments__subtitle">A peek at our workshops, events and all the cookie-filled fun!</p>
          </div>

          <div className="events-moments__photos">
            <Fig className="polaroid" x={-1} y={307} w={408.33} h={448.38} iw={310.38} ih={371.92} rotate={-17.6}>
              <FigImage src="/images/events/polaroid-1.webp" alt="Kids decorating heart cookies with icing" fit="fill" />
            </Fig>
            <Fig className="polaroid" x={391.54} y={278.41} w={417.27} h={476.8} iw={355.77} ih={427.14} rotate={8.85}>
              <FigImage src="/images/events/polaroid-2.webp" alt="Kids in chef hats at a cookie party" fit="fill" />
            </Fig>
            <Fig className="polaroid" x={662.76} y={244.37} w={345.24} h={374} iw={252.55} ih={303.06} rotate={-21.26}>
              <FigImage src="/images/events/polaroid-3.webp" alt="Piping bags of pastel icing next to cookies" fit="fill" />
            </Fig>
            <Fig className="events-moments__doodle" x={280.64} y={227.9} w={192.87} h={124.52} iw={187.52} ih={52.94} rotate={23.95}>
              <FigImage src="/images/decor/rolling-pin-reviews.svg" fit="fill" />
            </Fig>
            <Fig className="events-moments__doodle" x={689} y={544} w={119} h={108}>
              <FigImage src="/images/decor/cookie-doodle-cta.svg" fit="fill" />
            </Fig>
          </div>

          <ul className="moment-reviews">
            {momentReviews.map((review) => (
              <li key={review.id} className="moment-review">
                <div className="moment-review__stars" role="img" aria-label={`${review.rating} out of 5 stars`}>
                  {'★'.repeat(review.rating)}
                </div>
                <blockquote className="moment-review__quote">“{review.quote}”</blockquote>
                <div className="moment-review__person">
                  <span className="moment-review__avatar" aria-hidden="true">
                    {review.name.charAt(0)}
                  </span>
                  <div>
                    <p className="moment-review__name">{review.name}</p>
                    <p className="moment-review__favorite">Favorite: {review.favorite}</p>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {booking && <BookingModal event={booking} onClose={closeBooking} />}
    </>
  );
}

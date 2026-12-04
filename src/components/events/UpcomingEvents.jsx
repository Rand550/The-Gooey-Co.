import { useState } from 'react';
import { eventFilters, upcomingEvents } from '../../data/events.js';
import { contact } from '../../data/site.js';
import { formatPrice } from '../../utils/format.js';
import Button from '../ui/Button.jsx';
import Decor from '../ui/Decor.jsx';
import ProductImage from '../ui/ProductImage.jsx';
import SearchField from '../ui/SearchField.jsx';
import SectionTitle from '../ui/SectionTitle.jsx';
import Tabs from '../ui/Tabs.jsx';
import Wave from '../ui/Wave.jsx';

function bookingLink(event) {
  const text = `Hi The Gooey & Co.! I’d like to book a spot in the ${event.title} on ${event.date} (${event.time}).`;
  return `${contact.whatsapp.link}?text=${encodeURIComponent(text)}`;
}

function EventCard({ event }) {
  return (
    <article className="event-card">
      <ProductImage src={event.image} alt={event.title} className="event-card__image" />

      <div className="event-card__body">
        <h3 className="event-card__title">{event.title}</h3>
        <p className="event-card__text">{event.description}</p>
      </div>

      <p className="event-card__when">
        <span>{event.date}</span>
        <span>{event.time}</span>
      </p>

      <div className="event-card__footer">
        <span className="event-card__price">{formatPrice(event.price)}</span>
        <Button href={bookingLink(event)} variant="soft" size="sm" className="event-card__book" aria-label={`Book the ${event.title} on WhatsApp`}>
          Book
        </Button>
      </div>
    </article>
  );
}

export default function UpcomingEvents() {
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');

  const search = query.trim().toLowerCase();
  const events = upcomingEvents.filter(
    (event) =>
      (category === 'all' || event.category === category) &&
      (!search || `${event.title} ${event.description}`.toLowerCase().includes(search))
  );

  return (
    <section className="upcoming doodle-bg">
      <div className="container">
        <SectionTitle subtitle="Discover our upcoming workshops, get creative and make something delicious.">
          Upcoming Events
        </SectionTitle>

        <div className="upcoming__toolbar">
          <Tabs
            tabs={eventFilters}
            active={category}
            onChange={setCategory}
            variant="outline"
            label="Filter events"
            idPrefix="events"
          />
          <SearchField value={query} onChange={setQuery} label="Search events" placeholder="Search Events" />
        </div>

        <div className="upcoming__grid swipe-row" id="events-panel" role="tabpanel" aria-labelledby={`events-tab-${category}`}>
          {events.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>

        {events.length === 0 && (
          <p className="upcoming__empty" role="status">
            No events match “{query.trim()}”. Try another search!
          </p>
        )}
      </div>

      <Decor src="/images/decor/rolling-pin.png" className="upcoming__rolling-pin" />
      <Decor src="/images/decor/whisk-bowl.png" className="upcoming__whisk" />

      <Wave color="var(--color-lavender-light)" />
    </section>
  );
}

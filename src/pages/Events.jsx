import { contact } from '../data/site.js';
import Button from '../components/ui/Button.jsx';
import Wave from '../components/ui/Wave.jsx';

const eventsMessage = encodeURIComponent('Hi The Gooey & Co.! I’d like to ask about cookies for an event.');

export default function Events() {
  return (
    <>
      <header className="page-header">
        <div className="container">
          <h1 className="page-header__title">Events</h1>
          {/* TODO: replace with the real tagline. */}
          <p className="page-header__text">Birthdays, weddings, office treats and everything in between.</p>
          <div className="page-header__actions">
            <Button href={`${contact.whatsapp.link}?text=${eventsMessage}`}>Ask us on WhatsApp</Button>
          </div>
        </div>
        <Wave color="var(--color-cream)" />
      </header>

      <div className="container page-body" style={{ maxWidth: 760 }}>
        {/* TODO: replace this placeholder text with real event packages, minimum orders and pricing. */}
        <p>
          Planning a party or a special occasion? We bake custom cookie boxes, dessert tables and party favours for any
          size of event.
        </p>
        <p>
          Send us your date, the number of guests and any flavours you love, and we’ll put together something sweet
          for you.
        </p>
      </div>
    </>
  );
}

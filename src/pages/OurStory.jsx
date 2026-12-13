import { useState } from 'react';
import Button from '../components/ui/Button.jsx';
import Fig, { FigImage } from '../components/ui/Fig.jsx';
import SkeletonImage from '../components/ui/SkeletonImage.jsx';
import TreatsHero from '../components/ui/TreatsHero.jsx';
import { Spark } from '../components/ui/SectionTitle.jsx';
import { contact } from '../data/site.js';
import './OurStory.css';

// Figma "about us page". Each section's positions are Figma pixels from the top of that section.

const values = [
  {
    icon: 'oven',
    title: 'Baked Fresh Daily',
    text: ['Every batch comes out of the oven the', 'same day it reaches you: warm, soft', 'and gooey.'],
  },
  {
    icon: 'heart',
    title: 'Made with Love',
    text: ['Hand-scooped and topped by people who', 'are genuinely obsessed with cookies.'],
  },
  {
    icon: 'cookie',
    title: 'Real Ingredients',
    text: ['Real butter, rich chocolate and generous', 'toppings. Never skimpy, never boring.'],
  },
];

const details = [
  { icon: 'phone', label: 'WhatsApp', value: contact.whatsapp.display, href: contact.whatsapp.link },
  { icon: 'insta', label: 'Instagram', value: contact.instagram.handle, href: contact.instagram.link },
  { icon: 'pin', label: 'Delivery', value: contact.delivery },
  { icon: 'clock', label: 'Open', value: contact.hours },
];

/** Splits lines that the design breaks by hand; on small screens they just wrap. */
function Lines({ lines }) {
  return lines.map((line, index) => (
    <span key={line} className="lines__line">
      {line}
      {index < lines.length - 1 && ' '}
    </span>
  ));
}

function ContactForm() {
  const [sent, setSent] = useState(false);

  // Frontend only for now: the form checks the fields and thanks the visitor.
  // TODO: send the message somewhere (email service or WhatsApp) once there is a backend.
  const handleSubmit = (event) => {
    event.preventDefault();
    setSent(true);
    event.currentTarget.reset();
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit} onInput={() => sent && setSent(false)}>
      <h3 className="contact-form__title">Send us a message</h3>

      <div className="contact-form__fields">
        <label className="contact-form__field contact-form__field--name">
          <span className="contact-form__label">Name</span>
          <input name="name" type="text" autoComplete="name" placeholder="Your name" required />
        </label>
        <label className="contact-form__field contact-form__field--phone">
          <span className="contact-form__label">Phone</span>
          <input name="phone" type="tel" autoComplete="tel" placeholder="+961 ..." />
        </label>
        <label className="contact-form__field contact-form__field--email">
          <span className="contact-form__label">Email</span>
          <input name="email" type="email" autoComplete="email" placeholder="you@email.com" />
        </label>
        <label className="contact-form__field contact-form__field--message">
          <span className="contact-form__label">Message</span>
          <textarea name="message" placeholder="Tell us what you’re craving..." required />
        </label>
      </div>

      <div className="contact-form__actions">
        <Button type="submit" className="contact-form__submit">
          Send Message
        </Button>
        <p className="contact-form__status" role="status">
          {sent ? 'Thank you! We’ll get back to you soon.' : ''}
        </p>
      </div>
    </form>
  );
}

export default function OurStory() {
  return (
    <>
      <TreatsHero
        className="story-hero"
        height={577}
        waveTop={490}
        waveColor="var(--color-lavender-light)"
        title="Our Gooey Story"
        text="Get to know the people behind the goo, and drop us a line whenever a craving hits!"
      >
        <Fig x={327} y={85} w={177} h={151}>
          <FigImage src="/images/decor/rolling-pin-menu.svg" fit="fill" />
        </Fig>
        <Fig x={1015} y={191.9} w={149} h={163}>
          <FigImage src="/images/decor/whisk-menu.svg" fit="fill" />
        </Fig>
        <Fig x={1002} y={166} w={39.83} h={49.22} iw={23.79} ih={43.22} rotate={-25.01}>
          <Spark className="treats-hero__spark" />
        </Fig>
        <Fig x={470} y={182} w={23.79} h={43.22} flipX>
          <Spark className="treats-hero__spark" />
        </Fig>
      </TreatsHero>

      {/* Lavender band: Who Are We + What Makes Us Gooey (Figma y 700, 1086 tall) */}
      <section className="story-about" aria-labelledby="who-title">
        <div className="stage story-about__stage" style={{ '--stage-h': 1086 }}>
          <div className="story-who">
            <h2 id="who-title" className="story__title story-who__title">
              Who Are We
            </h2>
            <p className="story-who__text">
              <Lines
                lines={[
                  'The Gooey & Co. started with one simple idea: cookies',
                  'should be thick, soft in the middle and dripping with',
                  'goodness. What began as late night baking in a home kitchen in Saida turned into a little bakery with a big sweet tooth.',
                ]}
              />
            </p>
            <p className="story-who__text story-who__text--2">
              <Lines
                lines={[
                  'Every cookie and brownie is mixed, scooped and baked in small batches, using real butter, rich chocolate and',
                  'toppings we’d happily eat straight from the jar. No',
                  'shortcuts, just gooey goodness made fresh for you.',
                ]}
              />
            </p>
            <Button to="/menu" className="story-who__button">
              Explore the Menu
            </Button>
          </div>

          <div className="story-who__visual" aria-hidden="true">
            <div className="story-who__box" />
            <Fig className="story-who__stack" x={887} y={-46} w={450} h={519}>
              <SkeletonImage src="/images/decor/cookie-stack.webp" alt="" className="story-who__stack-img" loading="lazy" />
            </Fig>
            <Fig className="story-who__pin" x={768} y={-46} w={328.96} h={170.27} iw={316.59} ih={89.39} rotate={-15.4}>
              <FigImage src="/images/decor/rolling-pin-reviews.svg" fit="fill" />
            </Fig>
            <Fig className="story-who__whisk" x={1210.1} y={286.9} w={264.9} h={281.8} iw={201.3} ih={228.5} rotate={-19.09}>
              <FigImage src="/images/decor/whisk-cta.svg" fit="fill" />
            </Fig>
          </div>

          <div className="story-values">
            <h2 className="story__title story-values__title">
              What Makes Us <span className="story__nowrap">Gooey<Spark className="story-values__spark" /></span>
            </h2>
            <p className="story__subtitle story-values__subtitle">Three promises baked into every single bite.</p>
            <ul className="story-values__list">
              {values.map((value) => (
                <li key={value.title} className="value-card">
                  <img src={`/images/icons/${value.icon}.svg`} alt="" className="value-card__icon" />
                  <h3 className="value-card__title">{value.title}</h3>
                  <p className="value-card__text">
                    <Lines lines={value.text} />
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Cream band: Get in Touch (Figma y 1786, 718 tall) */}
      <section className="story-contact" aria-labelledby="contact-title">
        <div className="stage story-contact__stage" style={{ '--stage-h': 718 }}>
          <div className="story-contact__head">
            <h2 id="contact-title" className="story__title">
              Get in <span className="story__nowrap">Touch<Spark className="story-contact__spark" /></span>
            </h2>
            <p className="story__subtitle">Questions, custom orders or just want to say hi? We’d love to hear from you.</p>
          </div>

          <ContactForm />

          <aside className="contact-card" aria-label="Contact details">
            <ul className="contact-card__list">
              {details.map((item) => (
                <li key={item.label} className="contact-card__item">
                  <img src={`/images/icons/${item.icon}.svg`} alt="" className="contact-card__icon" />
                  <span className="contact-card__label">{item.label}</span>
                  {item.href ? (
                    <a className="contact-card__value" href={item.href} target="_blank" rel="noopener noreferrer">
                      {item.value}
                    </a>
                  ) : (
                    <span className="contact-card__value">{item.value}</span>
                  )}
                </li>
              ))}
            </ul>
            <p className="contact-card__note">
              <Lines
                lines={['Ordering for a party or event? Message us on', 'WhatsApp and we’ll put together a custom box.']}
              />
            </p>
          </aside>
        </div>
      </section>
    </>
  );
}

import { useState } from 'react';
import { contact } from '../../data/site.js';
import Button from '../ui/Button.jsx';
import SectionTitle from '../ui/SectionTitle.jsx';
import { ClockIcon, InstagramIcon, PhoneIcon, PinIcon } from './Icons.jsx';
import './ContactSection.css';

const details = [
  {
    label: 'WhatsApp',
    value: contact.whatsapp.display,
    href: contact.whatsapp.link,
    Icon: PhoneIcon,
  },
  {
    label: 'Instagram',
    value: contact.instagram.handle,
    href: contact.instagram.link,
    Icon: InstagramIcon,
  },
  { label: 'Delivery', value: contact.delivery, Icon: PinIcon },
  { label: 'Open', value: contact.hours, Icon: ClockIcon },
];

const emptyForm = { name: '', phone: '', email: '', message: '' };

// There's no backend, so sending opens WhatsApp with the message already filled in.
function buildWhatsAppLink({ name, phone, email, message }) {
  const extras = [phone.trim() && `Phone: ${phone.trim()}`, email.trim() && `Email: ${email.trim()}`].filter(Boolean);
  const parts = [`Hi The Gooey & Co.! My name is ${name.trim()}.`, message.trim()];
  if (extras.length) parts.push(extras.join('\n'));
  return `${contact.whatsapp.link}?text=${encodeURIComponent(parts.join('\n\n'))}`;
}

export default function ContactSection() {
  const [form, setForm] = useState(emptyForm);
  const [sent, setSent] = useState(false);

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    window.open(buildWhatsAppLink(form), '_blank', 'noopener,noreferrer');
    setSent(true);
    setForm(emptyForm);
  };

  return (
    <section className="story-contact" id="contact">
      <div className="container">
        {/* TODO: confirm heading + subtitle text from Figma (the CSS export didn't include them). */}
        <SectionTitle
          className="story-title"
          subtitle="Questions, custom orders or just a cookie craving? We’d love to hear from you."
        >
          Get in Touch
        </SectionTitle>

        <div className="story-contact__grid">
          <form className="story-contact__form" onSubmit={handleSubmit}>
            {/* TODO: confirm form title text from Figma. */}
            <h3 className="story-contact__form-title">Send us a message</h3>

            <div className="story-contact__row">
              <label className="story-contact__field">
                <span className="story-contact__label">Name</span>
                <input
                  className="story-contact__input"
                  type="text"
                  name="name"
                  placeholder="Your name"
                  autoComplete="name"
                  required
                  value={form.name}
                  onChange={update}
                />
              </label>
              <label className="story-contact__field">
                <span className="story-contact__label">Phone</span>
                <input
                  className="story-contact__input"
                  type="tel"
                  name="phone"
                  placeholder="+961 ..."
                  autoComplete="tel"
                  value={form.phone}
                  onChange={update}
                />
              </label>
            </div>

            <label className="story-contact__field">
              <span className="story-contact__label">Email</span>
              <input
                className="story-contact__input"
                type="email"
                name="email"
                placeholder="you@email.com"
                autoComplete="email"
                value={form.email}
                onChange={update}
              />
            </label>

            <label className="story-contact__field">
              <span className="story-contact__label">Message</span>
              <textarea
                className="story-contact__input story-contact__textarea"
                name="message"
                placeholder="Tell us what you’re craving..."
                rows={3}
                required
                value={form.message}
                onChange={update}
              />
            </label>

            <div className="story-contact__actions">
              <Button type="submit">Send Message</Button>
              <span className="story-contact__status" role="status">
                {sent ? 'Opening WhatsApp so you can send it!' : ''}
              </span>
            </div>
          </form>

          <aside className="story-contact__info" aria-label="Contact details">
            <ul className="story-contact__details">
              {details.map(({ label, value, href, Icon }) => (
                <li key={label} className="story-contact__detail">
                  <span className="story-contact__icon">
                    <Icon />
                  </span>
                  <span>
                    <span className="story-contact__detail-label">{label}</span>
                    {href ? (
                      <a className="story-contact__detail-value" href={href} target="_blank" rel="noopener noreferrer">
                        {value}
                      </a>
                    ) : (
                      <span className="story-contact__detail-value">{value}</span>
                    )}
                  </span>
                </li>
              ))}
            </ul>
            <p className="story-contact__note">
              Ordering for a party or event? Message us on WhatsApp and we’ll put together a custom box.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

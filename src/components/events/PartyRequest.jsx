import { useId, useState } from 'react';
import { partyPackages } from '../../data/events.js';
import { contact } from '../../data/site.js';
import Button from '../ui/Button.jsx';
import SectionTitle from '../ui/SectionTitle.jsx';
import Wave from '../ui/Wave.jsx';

const emptyForm = { name: '', phone: '', date: '', notes: '' };

function buildRequestLink(pkg, { name, phone, date, notes }) {
  const lines = [
    `Hi The Gooey & Co.! I’d like to host a ${pkg.title}.`,
    `Name: ${name.trim()}`,
    phone.trim() && `Phone: ${phone.trim()}`,
    `Date: ${date}`,
    notes.trim() && `Notes: ${notes.trim()}`,
  ].filter(Boolean);
  return `${contact.whatsapp.link}?text=${encodeURIComponent(lines.join('\n'))}`;
}

// "Host a Cookie Party": pick a package, fill in the date request, and it opens WhatsApp with the details.
export default function PartyRequest() {
  const [packageId, setPackageId] = useState(partyPackages[0].id);
  const [form, setForm] = useState(emptyForm);
  const id = useId();

  const update = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const pkg = partyPackages.find((item) => item.id === packageId);
    window.open(buildRequestLink(pkg, form), '_blank', 'noopener,noreferrer');
    setForm(emptyForm);
  };

  return (
    <section className="party">
      <div className="container">
        {/* TODO: confirm the subtitle; the design reuses the Build a Box line here. */}
        <SectionTitle subtitle="Pick a package, send us your date, and we’ll bring the cookie fun to you!">
          Host a Cookie Party
        </SectionTitle>

        <form className="party__panel" onSubmit={handleSubmit}>
          <fieldset className="party__packages">
            <legend className="party__heading">Choose a Package</legend>
            {partyPackages.map((pkg) => (
              <label key={pkg.id} className="party-package">
                <input
                  type="radio"
                  name="package"
                  value={pkg.id}
                  checked={packageId === pkg.id}
                  onChange={() => setPackageId(pkg.id)}
                  className="visually-hidden"
                />
                <img src={pkg.icon} alt="" className="party-package__icon" loading="lazy" />
                <span>
                  <span className="party-package__title">{pkg.title}</span>
                  <span className="party-package__details">{pkg.details}</span>
                </span>
              </label>
            ))}
          </fieldset>

          <div className="party__request">
            <h3 className="party__heading">Request a Date</h3>

            <div className="party__row">
              <div className="party__field">
                <label htmlFor={`${id}-name`}>Name</label>
                <input id={`${id}-name`} name="name" className="party__input" autoComplete="name" required value={form.name} onChange={update} />
              </div>
              <div className="party__field">
                <label htmlFor={`${id}-phone`}>Phone</label>
                <input id={`${id}-phone`} name="phone" type="tel" className="party__input" autoComplete="tel" value={form.phone} onChange={update} />
              </div>
            </div>

            <div className="party__field">
              <label htmlFor={`${id}-date`}>Date</label>
              <input id={`${id}-date`} name="date" type="date" className="party__input" required value={form.date} onChange={update} />
            </div>

            <div className="party__field">
              <label htmlFor={`${id}-notes`}>Notes</label>
              <textarea id={`${id}-notes`} name="notes" className="party__input party__textarea" value={form.notes} onChange={update} />
            </div>

            <Button type="submit" variant="soft" className="party__submit">
              Send Request
            </Button>
          </div>
        </form>
      </div>

      <Wave color="var(--color-pink)" />
    </section>
  );
}

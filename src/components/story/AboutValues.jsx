import Button from '../ui/Button.jsx';
import Decor from '../ui/Decor.jsx';
import ProductImage from '../ui/ProductImage.jsx';
import SectionTitle from '../ui/SectionTitle.jsx';
import Wave from '../ui/Wave.jsx';
import { CookieIcon, HeartIcon, OvenIcon } from './Icons.jsx';
import './AboutValues.css';

const values = [
  {
    title: 'Baked Fresh Daily',
    text: 'Every batch comes out of the oven the same day it reaches you: warm, soft and gooey.',
    Icon: OvenIcon,
  },
  {
    title: 'Made with Love',
    text: 'Hand-scooped and topped by people who are genuinely obsessed with cookies.',
    Icon: HeartIcon,
  },
  {
    title: 'Real Ingredients',
    text: 'Real butter, rich chocolate and generous toppings. Never skimpy, never boring.',
    Icon: CookieIcon,
  },
];

export default function AboutValues() {
  return (
    <section className="section section--lavender-light story-about">
      <div className="container">
        <div className="story-about__grid">
          <div className="story-about__copy">
            {/* TODO: confirm heading text from Figma (the CSS export didn't include it). */}
            <SectionTitle className="story-title">Our Story</SectionTitle>
            <p className="section__lead">
              The Gooey &amp; Co. started with one simple idea: cookies should be thick, soft in the middle and
              dripping with goodness. What began as late night baking in a home kitchen in Saida turned into a little
              bakery with a big sweet tooth.
            </p>
            <p className="section__lead">
              Every cookie and brownie is mixed, scooped and baked in small batches, using real butter, rich chocolate
              and toppings we’d happily eat straight from the jar. No shortcuts, just gooey goodness made fresh for
              you.
            </p>
            <div className="story-about__actions">
              <Button to="/menu">Explore the Menu</Button>
            </div>
          </div>

          <div className="story-about__visual">
            <Decor src="/images/decor/rolling-pin.png" className="story-about__rolling-pin" />
            <Decor src="/images/decor/whisk-bowl.png" className="story-about__whisk" />
            <ProductImage
              src="/images/decor/cookie-stack.png"
              alt="Four gooey cookies stacked on top of each other"
              className="story-about__image"
            />
          </div>
        </div>

        <div className="story-values">
          {/* TODO: confirm heading + subtitle text from Figma (the CSS export didn't include them). */}
          <SectionTitle className="story-title" subtitle="Three little promises baked into every box.">
            What Makes Us Gooey
          </SectionTitle>

          <ul className="story-values__grid">
            {values.map(({ title, text, Icon }) => (
              <li key={title} className="story-values__card">
                <span className="story-values__icon">
                  <Icon />
                </span>
                <h3 className="story-values__title">{title}</h3>
                <p className="story-values__text">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <Wave color="var(--color-cream-deep)" />
    </section>
  );
}

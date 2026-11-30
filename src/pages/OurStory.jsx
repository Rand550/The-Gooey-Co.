import Button from '../components/ui/Button.jsx';
import Wave from '../components/ui/Wave.jsx';

export default function OurStory() {
  return (
    <>
      <header className="page-header">
        <div className="container">
          <h1 className="page-header__title">Our Story</h1>
          {/* TODO: replace with the real tagline. */}
          <p className="page-header__text">How a love for gooey cookies became a little bakery in Saida.</p>
        </div>
        <Wave color="var(--color-cream)" />
      </header>

      <div className="container page-body" style={{ maxWidth: 760 }}>
        {/* TODO: replace this placeholder text with the real story of The Gooey & Co. */}
        <p>
          The Gooey &amp; Co. started in a home kitchen with one simple goal: bake the gooiest, most comforting cookies
          in town. What began as batches for friends and family quickly grew into a small bakery loved across Saida.
        </p>
        <p>
          Every cookie and brownie is still mixed, scooped and baked by hand, fresh every day, using real butter, good
          chocolate and a lot of love.
        </p>
        <div className="page-header__actions">
          <Button to="/menu">See the Menu</Button>
        </div>
      </div>
    </>
  );
}

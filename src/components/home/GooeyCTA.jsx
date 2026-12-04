import Button from '../ui/Button.jsx';
import Fig, { FigImage } from '../ui/Fig.jsx';
import FigmaWave from '../ui/FigmaWave.jsx';
import './GooeyCTA.css';

// Life's Better with a Little Gooey! — positions are Figma pixels from the top of the section (Figma y − 4179).
export default function GooeyCTA() {
  return (
    <section className="cta">
      <FigmaWave shape="tall" className="cta__wave" color="var(--color-cream)" />
      <div className="stage cta__stage" style={{ '--stage-h': 687 }}>
        <div className="cta__decor" aria-hidden="true">
          <Fig className="cta__doodle" x={426} y={542.55} w={258} h={232}>
            <FigImage src="/images/decor/cookie-doodle-cta.svg" fit="fill" />
          </Fig>
          <Fig className="cta__whisk" x={-33.6} y={-71.3} w={341.4} h={375.5} iw={266.33} ih={315.3} rotate={-15.62}>
            <FigImage src="/images/decor/whisk-cta.svg" fit="fill" />
          </Fig>
        </div>

        <Fig className="cta__stack" x={68} y={77.55} w={554} h={640}>
          <img
            src="/images/decor/cookie-stack.webp"
            alt="A stack of four gooey cookies"
            className="cta__stack-img"
            loading="lazy"
            draggable="false"
          />
        </Fig>

        <div className="cta__copy">
          <h2 className="cta__title">
            Life’s Better
            <br />
            with a Little Gooey!
          </h2>
          <p className="cta__text">
            Because the best moments deserve something sweet. Pick your favorites, treat yourself, and let the gooey
            goodness begin!
          </p>
          <Button to="/menu" className="cta__button">
            Shop the Goodies
          </Button>
        </div>

        <div className="cta__sparks" aria-hidden="true">
          <Fig className="cta__spark" x={1165.19} y={231.65} w={32.57} h={47.81} iw={21.87} ih={42.19} rotate={-19.63} skewX={-3.16}>
            <FigImage src="/images/decor/spark-cta-1.svg" fit="fill" />
          </Fig>
          <Fig className="cta__spark" x={744} y={318} w={37.05} h={47.96} iw={22.15} ih={40.85} rotate={149.42} skewX={-4.48}>
            <FigImage src="/images/decor/spark-cta-2.svg" fit="fill" />
          </Fig>
        </div>
      </div>
    </section>
  );
}

import { testimonials } from '../../data/testimonials.js';
import Fig, { FigImage } from '../ui/Fig.jsx';
import SectionTitle from '../ui/SectionTitle.jsx';
import './Testimonials.css';

// Figma: cream band from y 3546 to 4179 (633px). Positions are from the top of the band.
export default function Testimonials() {
  return (
    <section className="reviews">
      <div className="stage reviews__decor" style={{ '--stage-h': 0 }} aria-hidden="true">
        <Fig className="reviews__pin" x={1192} y={-27} w={394.369} h={204.127} iw={379.54} ih={107.157} rotate={-15.4}>
          <FigImage src="/images/decor/rolling-pin-reviews.svg" fit="fill" />
        </Fig>
        {/* One picture holds both hands; each box shows the left hand (the right one is mirrored) */}
        <Fig className="reviews__hand" x={-30} y={250} w={241} h={240}>
          <img src="/images/decor/hands.webp" alt="" className="reviews__hand-img" draggable="false" />
        </Fig>
        <Fig className="reviews__hand" x={1301} y={250} w={241} h={240} flipX>
          <img src="/images/decor/hands.webp" alt="" className="reviews__hand-img" draggable="false" />
        </Fig>
      </div>

      <div className="stage-container reviews__inner">
        <SectionTitle className="section-title--figma" subtitle="Real Bites. Real Reactions. Real Happy Customers.">
          What Our Cookie Lovers Say
        </SectionTitle>

        <ul className="reviews__grid">
          {testimonials.map((review) => (
            <li key={review.id} className="reviews__card">
              <div className="reviews__stars" role="img" aria-label={`${review.rating} out of 5 stars`}>
                {'★'.repeat(review.rating)}
              </div>
              <blockquote className="reviews__quote">“{review.quote}”</blockquote>
              <div className="reviews__person">
                <span className="reviews__avatar" aria-hidden="true">
                  {review.name.charAt(0)}
                </span>
                <div>
                  <p className="reviews__name">{review.name}</p>
                  <p className="reviews__favorite">Favorite: {review.favorite}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

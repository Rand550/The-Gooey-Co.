import { testimonials } from '../../data/testimonials.js';
import Decor from '../ui/Decor.jsx';
import SectionTitle from '../ui/SectionTitle.jsx';
import Wave from '../ui/Wave.jsx';
import './Testimonials.css';

export default function Testimonials() {
  return (
    <section className="section section--cream reviews">
      <Decor src="/images/decor/hand-left.png" className="reviews__hand reviews__hand--left" />
      {/* One hand image, mirrored in CSS for the right side. */}
      <Decor src="/images/decor/hand-left.png" className="reviews__hand reviews__hand--right" />
      <Decor src="/images/decor/rolling-pin.png" className="reviews__pin" />

      <div className="container">
        <SectionTitle subtitle="Real Bites. Real Reactions. Real Happy Customers.">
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

      <Wave color="var(--color-pink)" />
    </section>
  );
}

import { testimonials } from '../../data/testimonials.js';
import Decor from '../ui/Decor.jsx';
import ReviewCard from '../ui/ReviewCard.jsx';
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

        <ul className="reviews__grid swipe-row">
          {testimonials.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </ul>
      </div>

      <Wave color="var(--color-pink)" />
    </section>
  );
}

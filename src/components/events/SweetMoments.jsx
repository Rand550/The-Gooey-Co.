import { testimonials } from '../../data/testimonials.js';
import Decor from '../ui/Decor.jsx';
import ReviewCard from '../ui/ReviewCard.jsx';
import SectionTitle from '../ui/SectionTitle.jsx';

// The photos already come tilted inside white polaroid frames (transparent PNGs), so they're shown as-is.
const photos = [
  { src: '/images/events/moments-kids-decorating.png', alt: 'Two little girls decorating heart-shaped cookies with icing and sprinkles' },
  { src: '/images/events/moments-happy-kids.png', alt: 'Kids in chef hats laughing around a party table of cupcakes' },
  { src: '/images/events/moments-crema.png', alt: 'Pastel piping bags of icing fanned out next to plain sugar cookies' },
];

export default function SweetMoments() {
  return (
    <section className="moments">
      <div className="container">
        <SectionTitle subtitle="A peek at our workshops, events and all the cookie-filled fun!">Sweet Moments</SectionTitle>

        <div className="moments__layout">
          <div className="moments__gallery">
            {photos.map((photo, index) => (
              <img
                key={photo.src}
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className={`moments__photo moments__photo--${index + 1}`}
              />
            ))}
            <Decor src="/images/decor/rolling-pin.png" className="moments__rolling-pin" />
            <Decor src="/images/decor/whisk-bowl.png" className="moments__whisk" />
          </div>

          <ul className="moments__reviews swipe-row" aria-label="What our guests say">
            {testimonials.map((review) => (
              <ReviewCard key={review.id} review={review} className="review-card--cream" />
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

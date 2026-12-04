import './ReviewCard.css';

// One customer review: stars, quote, and an avatar with the reviewer's name + favourite treat.
// Used by the Home "What Our Cookie Lovers Say" section and the Events "Sweet Moments" section.
export default function ReviewCard({ review, className = '' }) {
  return (
    <li className={`review-card ${className}`.trim()}>
      <div className="review-card__stars" role="img" aria-label={`${review.rating} out of 5 stars`}>
        {'★'.repeat(review.rating)}
      </div>
      <blockquote className="review-card__quote">“{review.quote}”</blockquote>
      <div className="review-card__person">
        <span className="review-card__avatar" aria-hidden="true">
          {review.name.charAt(0)}
        </span>
        <div>
          <p className="review-card__name">{review.name}</p>
          <p className="review-card__favorite">Favorite: {review.favorite}</p>
        </div>
      </div>
    </li>
  );
}

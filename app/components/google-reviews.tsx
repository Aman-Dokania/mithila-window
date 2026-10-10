const reviews = [
  { author: "Anuja Sinha", rating: 5, quote: "Very nice and finish work offer by Mithila Windows." },
  { author: "Alok Singh", rating: 4, quote: "They guided me well and delivered quality work on time." },
  { author: "Mithilesh Kumar", rating: 5, quote: "Quality maintain nd service providing Expert" },
];

const googleReviewsUrl = "https://g.co/kgs/pBhsALS";

export function GoogleReviews() {
  return (
    <section className="reviews-section section-pad">
      <div className="page-width">
        <div className="reviews-heading">
          <div><p className="section-label">From Google</p><h2>Good work travels<br /><em>by word of mouth.</em></h2></div>
          <a className="google-rating" href={googleReviewsUrl} target="_blank" rel="noreferrer" aria-label="See Mithila Window's Google rating and reviews">
            <strong>4.9</strong><span className="rating-stars" aria-hidden="true">★★★★★</span><span>104 Google reviews</span>
          </a>
        </div>
        <div className="review-quotes">
          {reviews.map((review) => (
            <blockquote key={review.author}>
              <span className="quote-stars" aria-label={`${review.rating} out of 5 stars`}>{"★".repeat(review.rating)}{"☆".repeat(5 - review.rating)}</span>
              <p>“{review.quote}”</p>
              <footer>{review.author}<span>Google reviewer</span></footer>
            </blockquote>
          ))}
        </div>
        <div className="reviews-footnote"><span>Rating and excerpts checked 10 October 2026</span><a className="text-link dark-link" href={googleReviewsUrl} target="_blank" rel="noreferrer">Read all reviews on Google <span>↗</span></a></div>
      </div>
    </section>
  );
}
import React, { useState, useEffect } from 'react';

const OFFLINE_REVIEWS = [
  {
    quote: "An architectural masterpiece. Waking up to the sea mist rolling past the floor-to-ceiling glass in the Royal Suite felt like floating in a dream. The service is silent, invisible, yet impeccably perfect.",
    author: "Helena Sterling",
    avatar: "/favicon.svg",
    stay: "Stayed in Royal Infinity Suite"
  },
  {
    quote: "The Solace Spa is worth the visit alone. The thermal pool feels integrated into the cliff face. We spent three nights in the Serene Oasis Suite and left feeling completely recharged.",
    author: "Ryan Avery",
    avatar: "/favicon.svg",
    stay: "Stayed in Serene Oasis Suite"
  },
  {
    quote: "Unbelievable level of hospitality. The team arranged an in-villa dining session that was the highlight of our year. Aura Haven is not a hotel, it is a spiritual reset.",
    author: "Sophia Patel",
    avatar: "/favicon.svg",
    stay: "Stayed in Panoramic Coastal Villa"
  }
];

const SUITE_NAMES = ["Royal Infinity Suite", "Serene Oasis Suite", "Panoramic Coastal Villa"];

export default function ReviewsSection() {
  const [reviews, setReviews] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);

    fetch('https://dummyjson.com/quotes?limit=3&delay=1000')
      .then(res => {
        if (!res.ok) throw new Error("Quotes fetch failed");
        return res.json();
      })
      .then(data => {
        // Fetch user detail for each quote based on q.id
        const userRequests = data.quotes.map(q =>
          fetch(`https://dummyjson.com/users/${q.id}?delay=1000`)
            .then(res => {
              if (!res.ok) throw new Error("User fetch failed");
              return res.json();
            })
            .catch(() => ({
              firstName: q.author.split(' ')[0] || "Guest",
              lastName: q.author.split(' ')[1] || "",
              image: "/favicon.svg"
            }))
        );

        return Promise.all(userRequests).then(users => {
          if (active) {
            const mappedReviews = data.quotes.map((q, idx) => {
              const user = users[idx];
              return {
                quote: q.quote,
                author: `${user.firstName} ${user.lastName}`,
                avatar: user.image,
                stay: `Stayed in ${SUITE_NAMES[idx % SUITE_NAMES.length]}`
              };
            });
            setReviews(mappedReviews);
            setLoading(false);
          }
        });
      })
      .catch(err => {
        console.warn("Fallback to offline reviews:", err);
        if (active) {
          setReviews(OFFLINE_REVIEWS);
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  // Auto-rotator loop
  useEffect(() => {
    if (loading || reviews.length === 0) return;

    const interval = setInterval(() => {
      setCurrentIndex(prevIndex => (prevIndex + 1) % reviews.length);
    }, 7000);

    return () => clearInterval(interval);
  }, [loading, reviews]);

  const activeReview = reviews[currentIndex];

  return (
    <section className="reviews-section" id="reviews-section">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-tag">Sanctuary Testimonials</span>
          <h2 className="section-title">Whispers of Serenity</h2>
          <p className="section-description">
            A collection of real memories left behind by our guests who escaped into the Aura Haven experience.
          </p>
        </div>

        <div className="reviews-carousel-container">
          <div id="reviews-carousel">
            {loading ? (
              <div className="review-slide glass-panel">
                <div className="skeleton-review">
                  <div className="skeleton-line stars"></div>
                  <div className="skeleton-line quote-1"></div>
                  <div className="skeleton-line quote-2"></div>
                  <div className="skeleton-line author"></div>
                </div>
              </div>
            ) : (
              activeReview && (
                <div className="review-slide glass-panel" key={currentIndex}>
                  <div className="review-stars">★★★★★</div>
                  <p className="review-quote">"{activeReview.quote}"</p>
                  <div className="review-author-profile">
                    <img 
                      className="review-avatar" 
                      src={activeReview.avatar} 
                      alt={activeReview.author} 
                    />
                    <div className="review-author-info">
                      <span className="author-name">{activeReview.author}</span>
                      <span className="author-stay">{activeReview.stay}</span>
                    </div>
                  </div>
                </div>
              )
            )}
          </div>

          {!loading && reviews.length > 0 && (
            <div className="carousel-dots" id="carousel-dots">
              {reviews.map((_, idx) => (
                <span 
                  key={idx}
                  className={`carousel-dot ${currentIndex === idx ? 'active' : ''}`}
                  onClick={() => setCurrentIndex(idx)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

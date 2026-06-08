import React from 'react';

export default function AmenitiesSection() {
  return (
    <section className="amenities-section" id="amenities-section">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-tag">Curated Amenities</span>
          <h2 className="section-title">The Sanctuary Experience</h2>
          <p className="section-description">
            Aura Haven operates beyond basic accommodation, offering immersive spaces to rejuvenate your mind, body, and senses.
          </p>
        </div>

        <div className="amenities-grid">
          {/* Solace Mineral Spa */}
          <div className="amenity-card glass-panel">
            <div className="amenity-graphic-wrapper">
              <div className="amenity-vector-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="amenity-svg">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="url(#goldGradient)" strokeWidth="1.5" strokeDasharray="4 2" />
                  <path d="M50 25 C55 35, 65 35, 70 45 C75 55, 65 65, 50 75 C35 65, 25 55, 30 45 C35 35, 45 35, 50 25 Z" fill="url(#goldGradient)" opacity="0.15" />
                  <path d="M50 30 C53 38, 60 38, 64 45 C68 52, 60 60, 50 68 C40 60, 32 52, 36 45 C40 38, 47 38, 50 30 Z" fill="none" stroke="url(#goldGradient)" strokeWidth="2" />
                  <circle cx="50" cy="48" r="3" fill="url(#goldGradient)" />
                </svg>
              </div>
            </div>
            <div className="amenity-info">
              <h3>Solace Mineral Spa</h3>
              <p>
                Deep thermal salt water immersion, aromatherapy saunas, and personalized holistic massage therapy designed to ground your bio-rhythms.
              </p>
              <span className="amenity-detail">Open Daily: 8:00 AM — 10:00 PM</span>
            </div>
          </div>

          {/* Aether Culinary Lounge */}
          <div className="amenity-card glass-panel">
            <div className="amenity-graphic-wrapper">
              <div className="amenity-vector-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="amenity-svg">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="url(#goldGradient)" strokeWidth="1.5" strokeDasharray="4 2" />
                  <path d="M35 70 L65 70 L60 45 L40 45 Z" fill="url(#goldGradient)" opacity="0.15" />
                  <line x1="50" y1="20" x2="50" y2="45" stroke="url(#goldGradient)" strokeWidth="2" />
                  <circle cx="50" cy="20" r="2" fill="url(#goldGradient)" />
                  <path d="M30 45 L70 45 M35 55 L65 55 M40 65 L60 65" stroke="url(#goldGradient)" strokeWidth="1.5" />
                  <circle cx="50" cy="50" r="6" fill="none" stroke="url(#goldGradient)" strokeWidth="1.5" />
                </svg>
              </div>
            </div>
            <div className="amenity-info">
              <h3>Aether Culinary Lounge</h3>
              <p>
                Michelin-guide sensory dining directed by Chef Kaelen Vance. We utilize local bio-dynamic agriculture to orchestrate 7-course tastings.
              </p>
              <span className="amenity-detail">Tastings: 6:00 PM & 9:00 PM (Booking Required)</span>
            </div>
          </div>

          {/* Horizon Infinity Pool */}
          <div className="amenity-card glass-panel">
            <div className="amenity-graphic-wrapper">
              <div className="amenity-vector-icon">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" className="amenity-svg">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="url(#goldGradient)" strokeWidth="1.5" strokeDasharray="4 2" />
                  <path d="M25 50 C25 35, 75 35, 75 50 C75 65, 25 65, 25 50 Z" fill="none" stroke="url(#goldGradient)" strokeWidth="1.5" />
                  <path d="M30 50 C35 45, 65 45, 70 50" fill="none" stroke="url(#goldGradient)" strokeWidth="1.5" strokeDasharray="5 3" />
                  <path d="M20 58 C30 54, 40 62, 50 58 C60 54, 70 62, 80 58" fill="none" stroke="url(#goldGradient)" strokeWidth="2" />
                  <path d="M20 66 C30 62, 40 70, 50 66 C60 62, 70 70, 80 66" fill="none" stroke="url(#goldGradient)" strokeWidth="1" opacity="0.6" />
                </svg>
              </div>
            </div>
            <div className="amenity-info">
              <h3>Horizon Infinity Pool</h3>
              <p>
                Heated glass-walled saltwater pool hovering 60 feet above the ocean cliffs, blending seamlessly with the sky for dynamic sunset swims.
              </p>
              <span className="amenity-detail">Exclusive Access for All Suites</span>
            </div>
          </div>
        </div>

        {/* SVG Gradient definitions */}
        <svg style={{ width: 0, height: 0, position: 'absolute' }} aria-hidden="true">
          <defs>
            <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#c99355" />
              <stop offset="100%" stopColor="#e6bf83" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    </section>
  );
}

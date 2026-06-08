import React from 'react';

export default function Hero({
  checkIn,
  checkOut,
  guests,
  type,
  onCheckInChange,
  onCheckOutChange,
  onGuestsChange,
  onTypeChange,
  onSearch
}) {
  const handleSearchClick = () => {
    onSearch();
    document.getElementById('suites-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-section" id="hero-section">
      <div className="hero-overlay"></div>
      <div className="container hero-content">
        <span className="hero-subtitle">Resort & Spa Sanctuary</span>
        <h1 className="hero-title">Where Serenity Meets Luxury</h1>
        <p className="hero-description">
          Indulge in carefully curated architectural masterpieces designed to immerse you in breathtaking comfort, seclusion, and style.
        </p>
      </div>
      
      {/* Booking Bar Widget */}
      <div className="container booking-widget-container">
        <div className="booking-widget glass-panel">
          <div className="booking-widget-grid">
            <div className="widget-field">
              <label htmlFor="widget-checkin">Check-in</label>
              <input 
                type="date" 
                id="widget-checkin" 
                value={checkIn}
                onChange={(e) => onCheckInChange(e.target.value)}
              />
            </div>
            <div className="widget-field">
              <label htmlFor="widget-checkout">Check-out</label>
              <input 
                type="date" 
                id="widget-checkout" 
                value={checkOut}
                onChange={(e) => onCheckOutChange(e.target.value)}
              />
            </div>
            <div className="widget-field">
              <label htmlFor="widget-guests">Guests</label>
              <select 
                id="widget-guests"
                value={guests}
                onChange={(e) => onGuestsChange(parseInt(e.target.value))}
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
              </select>
            </div>
            <div className="widget-field">
              <label htmlFor="widget-type">Suite Type</label>
              <select 
                id="widget-type"
                value={type}
                onChange={(e) => onTypeChange(e.target.value)}
              >
                <option value="all">All Styles</option>
                <option value="premium">Premium Suite</option>
                <option value="executive">Executive Suite</option>
                <option value="signature">Signature Room</option>
              </select>
            </div>
            <div className="widget-action">
              <button 
                className="btn btn-primary btn-block" 
                id="widget-search-btn"
                onClick={handleSearchClick}
              >
                Search
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

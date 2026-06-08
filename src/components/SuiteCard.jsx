import React from 'react';

export default function SuiteCard({ suite, onReserve }) {
  // Ensure image path is relative to the root public folder
  const imageSrc = suite.image ? (suite.image.startsWith('/') ? suite.image : `/${suite.image}`) : '';

  return (
    <div className="suite-card glass-panel">
      <div className="suite-graphic-wrapper">
        <span className="suite-badge">{suite.badge}</span>
        <img className="suite-card-image" src={imageSrc} alt={suite.name} />
      </div>
      <div className="suite-card-body">
        <h3>{suite.name}</h3>
        <p className="suite-card-desc">{suite.desc}</p>
        <div className="suite-meta-details">
          <span className="meta-detail-item">
            <strong>Max:</strong> {suite.capacity} Guests
          </span>
          {suite.amenities && suite.amenities.map((amenity, idx) => (
            <span key={idx} className="meta-detail-item">{amenity}</span>
          ))}
        </div>
        <div className="suite-card-footer">
          <div className="suite-card-price">
            ₹{suite.price.toLocaleString('en-IN')} <span>/ Night</span>
          </div>
          <button 
            className="btn btn-primary reserve-btn-trigger" 
            onClick={() => onReserve(suite)}
          >
            Reserve Suite
          </button>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { calculateNights } from '../utils/helpers';

export default function BookingDrawer({
  isOpen,
  onClose,
  selectedRoom,
  checkIn,
  checkOut,
  guests,
  addons,
  onCheckInChange,
  onCheckOutChange,
  onGuestsChange,
  onAddonToggle,
  onProceedToCheckout
}) {
  if (!selectedRoom) return null;

  // Calculate pricing breakdown
  const activeNights = calculateNights(checkIn, checkOut);
  const roomCost = selectedRoom.price * activeNights;
  
  let addonsCost = 0;
  if (addons.breakfast) {
    addonsCost += 2500 * guests * activeNights;
  }
  if (addons.spa) {
    addonsCost += 8500;
  }
  if (addons.shuttle) {
    addonsCost += 5000;
  }

  const taxCost = Math.round((roomCost + addonsCost) * 0.12);
  const totalCost = Math.round(roomCost + addonsCost + taxCost);

  const imageSrc = selectedRoom.image ? (selectedRoom.image.startsWith('/') ? selectedRoom.image : `/${selectedRoom.image}`) : '';

  return (
    <>
      <div 
        className={`booking-drawer-overlay ${isOpen ? 'active' : ''}`} 
        onClick={onClose}
      />
      <div 
        className={`booking-drawer ${isOpen ? 'active' : ''}`} 
        role="dialog" 
        aria-labelledby="drawer-title-text"
      >
        <div className="drawer-header">
          <h2 id="drawer-title-text">Reserve Stay</h2>
          <button 
            className="drawer-close-btn" 
            aria-label="Close Reservation Drawer"
            onClick={onClose}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>
        
        <div className="drawer-content">
          <div className="selected-room-info">
            <div className="selected-room-card">
              <img className="selected-room-image" src={imageSrc} alt={selectedRoom.name} />
              <div className="selected-room-details">
                <h4>{selectedRoom.name}</h4>
                <span className="price-night">
                  ₹{selectedRoom.price.toLocaleString('en-IN')} per night &bull; Max capacity: {selectedRoom.capacity}
                </span>
              </div>
            </div>
          </div>

          <div className="drawer-dates-config">
            <h3>Stay Parameters</h3>
            <div className="dates-grid">
              <div className="form-group">
                <label htmlFor="drawer-checkin-input">Check-in</label>
                <input 
                  type="date" 
                  id="drawer-checkin-input" 
                  required 
                  value={checkIn}
                  onChange={(e) => onCheckInChange(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label htmlFor="drawer-checkout-input">Check-out</label>
                <input 
                  type="date" 
                  id="drawer-checkout-input" 
                  required 
                  value={checkOut}
                  onChange={(e) => onCheckOutChange(e.target.value)}
                />
              </div>
            </div>
            <div className="form-group">
              <label htmlFor="drawer-guests-select">Guests</label>
              <select 
                id="drawer-guests-select"
                value={guests}
                onChange={(e) => onGuestsChange(parseInt(e.target.value))}
              >
                <option value="1">1 Guest</option>
                <option value="2">2 Guests</option>
                <option value="3">3 Guests</option>
                <option value="4">4 Guests</option>
              </select>
            </div>
          </div>

          <div className="drawer-addons-config">
            <h3>Enhance Your Sanctuary</h3>
            <div className="addons-list">
              <label className="addon-item glass-panel">
                <input 
                  type="checkbox" 
                  id="addon-breakfast" 
                  checked={addons.breakfast}
                  onChange={(e) => onAddonToggle('breakfast', e.target.checked)}
                />
                <span className="addon-checkbox-custom"></span>
                <div className="addon-details">
                  <span className="addon-title">Gourmet Breakfast (+₹2,500/day per guest)</span>
                  <span className="addon-desc">Bio-dynamic fresh juices, artisan pastries, and farm eggs served in-suite.</span>
                </div>
              </label>
              
              <label className="addon-item glass-panel">
                <input 
                  type="checkbox" 
                  id="addon-spa" 
                  checked={addons.spa}
                  onChange={(e) => onAddonToggle('spa', e.target.checked)}
                />
                <span className="addon-checkbox-custom"></span>
                <div className="addon-details">
                  <span className="addon-title">Thermal Mineral Spa Pass (+₹8,500/stay)</span>
                  <span className="addon-desc">Unlimited access to the pools, saunas, and aromatherapy chambers.</span>
                </div>
              </label>

              <label className="addon-item glass-panel">
                <input 
                  type="checkbox" 
                  id="addon-shuttle" 
                  checked={addons.shuttle}
                  onChange={(e) => onAddonToggle('shuttle', e.target.checked)}
                />
                <span className="addon-checkbox-custom"></span>
                <div className="addon-details">
                  <span className="addon-title">Airport Chauffeur (+₹5,000/stay)</span>
                  <span className="addon-desc">Private electric sedan transfer from and to airport terminals.</span>
                </div>
              </label>
            </div>
          </div>

          <div className="drawer-breakdown-config">
            <h3>Pricing Summary</h3>
            <div className="breakdown-details">
              <div className="breakdown-row">
                <span>Room Cost ({activeNights} night{activeNights > 1 ? 's' : ''})</span>
                <span>₹{roomCost.toLocaleString('en-IN')}</span>
              </div>
              <div className="breakdown-row">
                <span>Sanctuary Add-ons</span>
                <span>₹{addonsCost.toLocaleString('en-IN')}</span>
              </div>
              <div className="breakdown-row">
                <span>Luxury Taxes & Fees (12%)</span>
                <span>₹{taxCost.toLocaleString('en-IN')}</span>
              </div>
              <hr className="breakdown-separator" />
              <div className="breakdown-row total-row">
                <span>Total Stay Cost</span>
                <span>₹{totalCost.toLocaleString('en-IN')}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="drawer-footer">
          <button 
            className="btn btn-primary btn-block" 
            onClick={() => onProceedToCheckout(totalCost)}
          >
            Proceed to Checkout
          </button>
        </div>
      </div>
    </>
  );
}

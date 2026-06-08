import React, { useState, useEffect } from 'react';

export default function CheckoutModal({
  isOpen,
  onClose,
  selectedRoom,
  totalCost,
  onConfirmBooking
}) {
  const [step, setStep] = useState('form'); // 'form' or 'success'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    requests: ''
  });
  const [receipt, setReceipt] = useState({
    refNum: '',
    roomName: '',
    formattedTotal: ''
  });

  // Reset state when modal is opened or closed
  useEffect(() => {
    if (isOpen) {
      setStep('form');
      setFormData({
        name: '',
        email: '',
        phone: '',
        requests: ''
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleInputChange = (field, val) => {
    setFormData(prev => ({
      ...prev,
      [field]: val
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedRoom) return;

    const receiptDetails = onConfirmBooking(formData);
    if (receiptDetails) {
      setReceipt(receiptDetails);
      setStep('success');
    }
  };

  const handleReturn = () => {
    onClose();
  };

  return (
    <>
      <div 
        className={`modal-overlay ${isOpen ? 'active' : ''}`} 
        onClick={onClose}
      />
      <div 
        className={`modal glass-panel ${isOpen ? 'active' : ''}`} 
        role="dialog" 
        aria-modal="true" 
        aria-labelledby="modal-title"
      >
        <button 
          className="modal-close-btn" 
          aria-label="Close booking process"
          onClick={onClose}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
        
        {/* Form Step */}
        <div className={`modal-step ${step === 'form' ? 'active' : ''}`}>
          <h3 id="modal-title">Secure Your Stay</h3>
          <p className="modal-desc">Enter your details to confirm your reservation. Payment is collected upon check-in.</p>
          <form id="checkout-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="chk-name">Full Name</label>
              <input 
                type="text" 
                id="chk-name" 
                required 
                placeholder="Alexander Mercer"
                value={formData.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label htmlFor="chk-email">Email Address</label>
              <input 
                type="email" 
                id="chk-email" 
                required 
                placeholder="alexander@mercer.com"
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label htmlFor="chk-phone">Phone Number</label>
              <input 
                type="tel" 
                id="chk-phone" 
                required 
                placeholder="+91 98765 43210"
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
              />
            </div>
            <div className="form-group">
              <label htmlFor="chk-requests">Special Sanctuary Requests</label>
              <input 
                type="text" 
                id="chk-requests" 
                placeholder="e.g. Feather-free pillows, quiet high floor"
                value={formData.requests}
                onChange={(e) => handleInputChange('requests', e.target.value)}
              />
            </div>
            <button type="submit" className="btn btn-primary btn-block">Confirm Reservation</button>
          </form>
        </div>

        {/* Success Step */}
        <div className={`modal-step ${step === 'success' ? 'active' : ''}`}>
          <div className="success-checkmark-wrapper">
            <div className="success-checkmark">
              <svg viewBox="0 0 52 52" className="checkmark-svg">
                <circle className="checkmark-circle" cx="26" cy="26" r="25" fill="none"/>
                <path className="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
              </svg>
            </div>
          </div>
          <h3>Sanctuary Reserved!</h3>
          <p>Your luxury reservation has been cataloged. A detailed travel itinerary and confirmation pack has been sent to your email.</p>
          <div className="success-order-details">
            <div className="success-receipt-item">
              <span className="label">Reference:</span>
              <strong>{receipt.refNum}</strong>
            </div>
            <div className="success-receipt-item">
              <span className="label">Room:</span>
              <strong>{receipt.roomName}</strong>
            </div>
            <div className="success-receipt-item">
              <span className="label">Total Stay Cost:</span>
              <strong>{receipt.formattedTotal}</strong>
            </div>
          </div>
          <button className="btn btn-secondary btn-block" onClick={handleReturn}>
            Return to Sanctuary
          </button>
        </div>
      </div>
    </>
  );
}

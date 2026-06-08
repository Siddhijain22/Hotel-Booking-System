import React, { useState } from 'react';

export default function CTASection() {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Welcome to the Aura Club. Priority updates will reach your inbox.');
    setEmail('');
  };

  return (
    <section className="cta-section">
      <div className="container cta-container glass-panel">
        <div className="cta-content">
          <h2>Escape the Noise</h2>
          <p>
            Join the Aura Club to receive private invites to seasonal sanctuary openings, off-menu chef tastings, and priority booking allocations.
          </p>
          <form className="cta-form" onSubmit={handleSubmit}>
            <input 
              type="email" 
              placeholder="Enter your private email address" 
              required 
              aria-label="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <button type="submit" className="btn btn-primary">Join Club</button>
          </form>
        </div>
      </div>
    </section>
  );
}

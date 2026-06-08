import React from 'react';

export default function Footer() {
  return (
    <footer className="footer" id="footer">
      <div className="container footer-grid">
        <div className="footer-col brand-col">
          <a href="#" className="logo">
            <span className="logo-accent">Aura</span> Haven
          </a>
          <p className="footer-brand-desc">
            Orchestrating absolute sensory comfort and privacy through micro-architectural innovation, organic design, and premium hospitality standards.
          </p>
          <div className="social-links">
            <a href="#" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="#" aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a href="#" aria-label="Twitter">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
              </svg>
            </a>
          </div>
        </div>
        
        <div className="footer-col">
          <h3>Resort Address</h3>
          <ul className="footer-links">
            <li>900 Sanctuary Heights</li>
            <li>Pacific Cliff Way</li>
            <li>Big Sur, CA 93920</li>
            <li><a href="tel:+18005559800" className="footer-contact-link">+1 (800) 555-9800</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>Guest Relations</h3>
          <ul className="footer-links">
            <li>Concierge desk 24/7</li>
            <li>Airport Chauffeur Dispatch</li>
            <li>Private Villa Tours</li>
            <li><a href="mailto:retreat@aurahaven.com" className="footer-contact-link">retreat@aurahaven.com</a></li>
          </ul>
        </div>

        <div className="footer-col">
          <h3>The Aura Club</h3>
          <p className="footer-links-info">
            Subscribers receive monthly allocations of our boutique hotel vouchers and priority suites booking lists.
          </p>
        </div>
      </div>
      <div className="footer-bottom container">
        <p>&copy; 2026 Aura Haven Hotel & Resorts. Crafted with precision for premium experiences. All Rights Reserved.</p>
      </div>
    </footer>
  );
}

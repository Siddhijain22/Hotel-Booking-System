import React, { useState, useEffect } from 'react';
import { testConnection, getClientIp } from '../utils/api';

export default function Header({ bookingCount, onOpenDrawer, hasDraft, onOpenApiDashboard }) {
  const [scrolled, setScrolled] = useState(false);
  const [apiStatus, setApiStatus] = useState('checking'); // 'checking' | 'online' | 'offline'
  const [clientIp, setClientIp] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    let isMounted = true;
    async function checkApiConnection() {
      try {
        const testRes = await testConnection();
        const ipRes = await getClientIp();
        
        if (isMounted) {
          if (testRes && (testRes.status === 'ok' || testRes.method === 'GET')) {
            setApiStatus('online');
          } else {
            setApiStatus('offline');
          }
          
          if (ipRes && ipRes.ip) {
            setClientIp(ipRes.ip);
          }
        }
      } catch (error) {
        console.error('Failed to fetch API status:', error);
        if (isMounted) {
          setApiStatus('offline');
        }
      }
    }
    
    checkApiConnection();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleBadgeClick = () => {
    if (hasDraft) {
      onOpenDrawer();
    } else {
      alert("No active booking drafts. Select a room suite below to start booking!");
    }
  };

  return (
    <header className={`main-header ${scrolled ? 'scrolled' : ''}`} id="main-header">
      <div className="container header-container">
        <a href="#" className="logo">
          <span className="logo-accent">Aura</span> Haven
        </a>
        <nav className="nav-menu">
          <ul>
            <li><a href="#suites-section" className="nav-link">Suites</a></li>
            <li><a href="#amenities-section" className="nav-link">Amenities</a></li>
            <li><a href="#reviews-section" className="nav-link">Reviews</a></li>
            <li><a href="#guest-directory-section" className="nav-link">Members</a></li>
            <li><a href="#footer" className="nav-link">Contact</a></li>
          </ul>
        </nav>
        <div className="header-actions">
          <div 
            className={`api-status-widget ${apiStatus}`} 
            title={clientIp ? `Your IP: ${clientIp} (Click to open API Dashboard)` : 'Click to open API Dashboard'}
            onClick={onOpenApiDashboard}
            style={{ cursor: 'pointer' }}
          >
            <span className="status-dot"></span>
            <span className="status-label">
              {apiStatus === 'checking' && 'Checking...'}
              {apiStatus === 'online' && (clientIp ? `${clientIp}` : 'API Online')}
              {apiStatus === 'offline' && 'API Offline'}
            </span>
          </div>

          <button 
            className="booking-status-btn" 
            aria-label="Open Booking Summary"
            onClick={handleBadgeClick}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
              <line x1="16" y1="2" x2="16" y2="6"></line>
              <line x1="8" y1="2" x2="8" y2="6"></line>
              <line x1="3" y1="10" x2="21" y2="10"></line>
            </svg>
            <span className="booking-count-badge">{bookingCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}


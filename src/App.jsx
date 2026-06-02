import React, { useState, useEffect, useMemo } from 'react';

// Setup Date Helpers
const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);
const threeDaysLater = new Date(tomorrow);
threeDaysLater.setDate(threeDaysLater.getDate() + 3);

const formatDateInput = (date) => {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
};

const calculateNights = (inStr, outStr) => {
  const inD = new Date(inStr);
  const outD = new Date(outStr);
  if (inD && outD && outD > inD) {
    return Math.ceil((outD.getTime() - inD.getTime()) / (1000 * 3600 * 24));
  }
  return 1;
};

export default function App() {
  // --- States ---
  const [rooms, setRooms] = useState([]);
  
  // Search parameters
  const [searchCheckIn, setSearchCheckIn] = useState(formatDateInput(tomorrow));
  const [searchCheckOut, setSearchCheckOut] = useState(formatDateInput(threeDaysLater));
  const [searchGuests, setSearchGuests] = useState(2);
  const [searchType, setSearchType] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Filter settings (triggered on search click)
  const [activeTabFilter, setActiveTabFilter] = useState('all');
  const [activeGuestsFilter, setActiveGuestsFilter] = useState(1);
  const [scrolled, setScrolled] = useState(false);
  
  // Booking Drawer state
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [drawerCheckIn, setDrawerCheckIn] = useState(formatDateInput(tomorrow));
  const [drawerCheckOut, setDrawerCheckOut] = useState(formatDateInput(threeDaysLater));
  const [drawerGuests, setDrawerGuests] = useState(2);
  const [drawerAddons, setDrawerAddons] = useState({
    breakfast: false,
    spa: false,
    shuttle: false
  });
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  
  // Checkout Modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalStep, setModalStep] = useState('form'); // 'form' or 'success'
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', requests: '' });
  const [confirmedBooking, setConfirmedBooking] = useState({ bookingId: '', roomName: '', totalCost: '' });
  const [bookingCount, setBookingCount] = useState(0);

  // Reviews Testimonials API states
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);

  // --- Effects ---
  
  // Scroll header effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fetch Rooms catalog from Express Server
  useEffect(() => {
    fetch('/api/rooms')
      .then(res => {
        if (!res.ok) throw new Error("Rooms fetch failed");
        return res.json();
      })
      .then(data => setRooms(data))
      .catch(err => console.error("Error loading rooms catalog:", err));
  }, []);

  // Fetch Reviews dynamically from dummyjson API with 1000ms delay
  useEffect(() => {
    setReviewsLoading(true);
    fetch('https://dummyjson.com/quotes?limit=3&delay=1000')
      .then(res => {
        if (!res.ok) throw new Error("Quotes fetch failed");
        return res.json();
      })
      .then(data => {
        const suiteNames = ["Royal Infinity Suite", "Serene Oasis Suite", "Panoramic Coastal Villa"];
        const mapped = data.quotes.map((q, idx) => ({
          quote: q.quote,
          author: q.author,
          stay: `Stayed in ${suiteNames[idx % suiteNames.length]}`
        }));
        setReviews(mapped);
      })
      .catch(err => {
        console.warn("Fallback to offline reviews:", err);
        // Fallback quotes
        setReviews([
          {
            quote: "An architectural masterpiece. Waking up to the sea mist rolling past the floor-to-ceiling glass in the Royal Suite felt like floating in a dream. The service is silent, invisible, yet impeccably perfect.",
            author: "Helena & Marcus Sterling",
            stay: "Stayed in Royal Infinity Suite"
          },
          {
            quote: "The Solace Spa is worth the visit alone. The thermal pool feels integrated into the cliff face. We spent three nights in the Serene Oasis Suite and left feeling completely recharged.",
            author: "Dr. Ryan Avery",
            stay: "Stayed in Serene Oasis Suite"
          },
          {
            quote: "Unbelievable level of hospitality. The team arranged an in-villa dining session that was the highlight of our year. Aura Haven is not a hotel, it is a spiritual reset.",
            author: "Sophia Patel",
            stay: "Stayed in Panoramic Coastal Villa"
          }
        ]);
      })
      .finally(() => {
        setReviewsLoading(false);
      });
  }, []);

  // Review Carousel Auto-Rotator
  useEffect(() => {
    if (reviews.length === 0 || reviewsLoading) return;
    const interval = setInterval(() => {
      setCurrentReviewIndex(prev => (prev + 1) % reviews.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [reviews, reviewsLoading]);

  // --- Handlers ---
  
  const handleCheckInChange = (val, isDrawer = false) => {
    const inD = new Date(val);
    if (isDrawer) {
      setDrawerCheckIn(val);
      const outD = new Date(drawerCheckOut);
      if (outD <= inD) {
        const newOut = new Date(inD);
        newOut.setDate(newOut.getDate() + 1);
        setDrawerCheckOut(formatDateInput(newOut));
      }
    } else {
      setSearchCheckIn(val);
      const outD = new Date(searchCheckOut);
      if (outD <= inD) {
        const newOut = new Date(inD);
        newOut.setDate(newOut.getDate() + 1);
        setSearchCheckOut(formatDateInput(newOut));
      }
    }
  };

  const handleCheckOutChange = (val, isDrawer = false) => {
    const outD = new Date(val);
    if (isDrawer) {
      setDrawerCheckOut(val);
      const inD = new Date(drawerCheckIn);
      if (outD <= inD) {
        const newIn = new Date(outD);
        newIn.setDate(newIn.getDate() - 1);
        setDrawerCheckIn(formatDateInput(newIn));
      }
    } else {
      setSearchCheckOut(val);
      const inD = new Date(searchCheckIn);
      if (outD <= inD) {
        const newIn = new Date(outD);
        newIn.setDate(newIn.getDate() - 1);
        setSearchCheckIn(formatDateInput(newIn));
      }
    }
  };

  const triggerSearch = () => {
    setActiveTabFilter(searchType);
    setActiveGuestsFilter(searchGuests);
    
    // Sync dates to drawer config
    setDrawerCheckIn(searchCheckIn);
    setDrawerCheckOut(searchCheckOut);
    setDrawerGuests(searchGuests);

    document.getElementById('suites-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTabClick = (tabVal) => {
    setActiveTabFilter(tabVal);
    setSearchType(tabVal);
  };

  const openDrawer = (roomObj) => {
    setSelectedRoom(roomObj);
    setDrawerAddons({ breakfast: false, spa: false, shuttle: false });
    
    // Sync active search params to drawer
    setDrawerCheckIn(searchCheckIn);
    setDrawerCheckOut(searchCheckOut);
    setDrawerGuests(searchGuests);

    setIsDrawerOpen(true);
  };

  const closeDrawer = () => {
    setIsDrawerOpen(false);
  };

  const toggleAddon = (key) => {
    setDrawerAddons(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // --- Dynamic Pricing Calculations ---
  const activeNights = useMemo(() => {
    return calculateNights(drawerCheckIn, drawerCheckOut);
  }, [drawerCheckIn, drawerCheckOut]);

  const pricingSummary = useMemo(() => {
    if (!selectedRoom) return { roomCost: 0, addonsCost: 0, taxCost: 0, total: 0 };
    
    const roomCost = selectedRoom.price * activeNights;
    let addonsCost = 0;
    
    if (drawerAddons.breakfast) {
      addonsCost += 2500 * drawerGuests * activeNights;
    }
    if (drawerAddons.spa) {
      addonsCost += 8500;
    }
    if (drawerAddons.shuttle) {
      addonsCost += 5000;
    }

    const taxCost = (roomCost + addonsCost) * 0.12;
    const total = roomCost + addonsCost + taxCost;

    return {
      roomCost,
      addonsCost,
      taxCost: Math.round(taxCost),
      total: Math.round(total)
    };
  }, [selectedRoom, activeNights, drawerGuests, drawerAddons]);

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (!selectedRoom) return;

    // Package payload
    const payload = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      roomId: selectedRoom.id,
      checkIn: drawerCheckIn,
      checkOut: drawerCheckOut,
      guests: drawerGuests,
      addons: drawerAddons,
      totalCost: `₹${pricingSummary.total.toLocaleString('en-IN')}`
    };

    // Post to persistent Node/Express backend
    fetch('/api/bookings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    })
      .then(res => {
        if (!res.ok) {
          return res.json().then(errData => { throw new Error(errData.error || "Server validation error") });
        }
        return res.json();
      })
      .then(data => {
        setConfirmedBooking({
          bookingId: data.bookingId,
          roomName: data.roomName,
          totalCost: data.totalCost
        });
        setBookingCount(prev => prev + 1);
        setModalStep('success');
      })
      .catch(err => {
        alert(`Reservation Error: ${err.message}`);
      });
  };

  const handleProceedToCheckout = () => {
    if (drawerGuests > selectedRoom.capacity) {
      alert(`Caution: The selected room capacity (${selectedRoom.capacity}) is exceeded by guest count (${drawerGuests}). Please pick a larger suite.`);
      return;
    }
    setIsDrawerOpen(false);
    setModalStep('form');
    setFormData({ name: '', email: '', phone: '', requests: '' });
    setIsModalOpen(true);
  };

  const closeCheckoutModal = () => {
    setIsModalOpen(false);
    if (modalStep === 'success') {
      setSelectedRoom(null); // Clear selected draft on successful booking
    }
  };

  // --- Filtering suite list logic ---
  const filteredSuitesList = useMemo(() => {
    return rooms.filter(suite => {
      const matchesTab = activeTabFilter === 'all' || suite.type === activeTabFilter;
      const matchesCapacity = suite.capacity >= activeGuestsFilter;
      const matchesSearchText = suite.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                               suite.desc.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesTab && matchesCapacity && matchesSearchText;
    });
  }, [rooms, activeTabFilter, activeGuestsFilter, searchQuery]);

  return (
    <>
      {/* Header Navigation */}
      <header className={`main-header ${scrolled ? 'scrolled' : ''}`} id="main-header">
        <div class="container header-container">
          <a href="#" class="logo">
            <span class="logo-accent">Aura</span> Haven
          </a>
          <nav class="nav-menu">
            <ul>
              <li><a href="#suites-section" class="nav-link">Suites</a></li>
              <li><a href="#amenities-section" class="nav-link">Amenities</a></li>
              <li><a href="#reviews-section" class="nav-link">Reviews</a></li>
              <li><a href="#footer" class="nav-link">Contact</a></li>
            </ul>
          </nav>
          <div class="header-actions">
            <button 
              class="booking-status-btn" 
              onClick={() => {
                if (selectedRoom) setIsDrawerOpen(true);
                else alert("No active booking drafts. Select a room suite below to start booking!");
              }}
              aria-label="Open Booking Summary"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              <span class="booking-count-badge">{bookingCount}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section class="hero-section" id="hero-section">
        <div class="hero-overlay"></div>
        <div class="container hero-content">
          <span class="hero-subtitle">Resort & Spa Sanctuary</span>
          <h1 class="hero-title">Where Serenity Meets Luxury</h1>
          <p class="hero-description">Indulge in carefully curated architectural masterpieces designed to immerse you in breathtaking comfort, seclusion, and style.</p>
        </div>
        
        {/* Booking Bar Widget */}
        <div class="container booking-widget-container">
          <div class="booking-widget glass-panel">
            <div class="booking-widget-grid">
              <div class="widget-field">
                <label htmlFor="widget-checkin">Check-in</label>
                <input 
                  type="date" 
                  id="widget-checkin" 
                  value={searchCheckIn} 
                  onChange={(e) => handleCheckInChange(e.target.value, false)}
                />
              </div>
              <div class="widget-field">
                <label htmlFor="widget-checkout">Check-out</label>
                <input 
                  type="date" 
                  id="widget-checkout" 
                  value={searchCheckOut} 
                  onChange={(e) => handleCheckOutChange(e.target.value, false)}
                />
              </div>
              <div class="widget-field">
                <label htmlFor="widget-guests">Guests</label>
                <select 
                  id="widget-guests" 
                  value={searchGuests} 
                  onChange={(e) => setSearchGuests(parseInt(e.target.value))}
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                </select>
              </div>
              <div class="widget-field">
                <label htmlFor="widget-type">Suite Type</label>
                <select 
                  id="widget-type" 
                  value={searchType} 
                  onChange={(e) => setSearchType(e.target.value)}
                >
                  <option value="all">All Styles</option>
                  <option value="premium">Premium Suite</option>
                  <option value="executive">Executive Suite</option>
                  <option value="signature">Signature Room</option>
                </select>
              </div>
              <div class="widget-action">
                <button class="btn btn-primary btn-block" onClick={triggerSearch}>Search</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Room Showcase Section */}
      <section class="suites-section" id="suites-section">
        <div class="container">
          <div class="section-header text-center">
            <span class="section-tag">Private Retreats</span>
            <h2 class="section-title">Exquisite Rooms & Suites</h2>
            <p class="section-description">Every suite is custom engineered to blend minimalist lines with organic materials, delivering panoramic views and unparalleled calm.</p>
          </div>

          {/* Filter Bar */}
          <div class="suites-filter-wrapper">
            <div class="search-box">
              <input 
                type="text" 
                placeholder="Search suite name..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <svg class="search-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
            </div>
            <div class="suites-tabs">
              <button class={`tab-btn ${activeTabFilter === 'all' ? 'active' : ''}`} onClick={() => handleTabClick('all')}>All Suites</button>
              <button class={`tab-btn ${activeTabFilter === 'premium' ? 'active' : ''}`} onClick={() => handleTabClick('premium')}>Premium</button>
              <button class={`tab-btn ${activeTabFilter === 'executive' ? 'active' : ''}`} onClick={() => handleTabClick('executive')}>Executive</button>
              <button class={`tab-btn ${activeTabFilter === 'signature' ? 'active' : ''}`} onClick={() => handleTabClick('signature')}>Signature</button>
            </div>
          </div>

          {/* Suites Grid */}
          <div class="suites-grid">
            {filteredSuitesList.length > 0 ? (
              filteredSuitesList.map(suite => (
                <div key={suite.id} class="suite-card glass-panel">
                  <div class="suite-graphic-wrapper">
                    <span class="suite-badge">{suite.badge}</span>
                    <div class="suite-css-art">
                      <div class="art-glow glow-gold"></div>
                      <div class="art-glow glow-blue"></div>
                      <div class="art-wireframe"></div>
                      <span class="art-icon">{suite.icon}</span>
                    </div>
                  </div>
                  <div class="suite-card-body">
                    <h3>{suite.name}</h3>
                    <p class="suite-card-desc">{suite.desc}</p>
                    <div class="suite-meta-details">
                      <span class="meta-detail-item"><strong>Max:</strong> {suite.capacity} Guests</span>
                      {suite.amenities.map((am, i) => (
                        <span key={i} class="meta-detail-item">{am}</span>
                      ))}
                    </div>
                    <div class="suite-card-footer">
                      <div class="suite-card-price">
                        ₹{suite.price.toLocaleString('en-IN')} <span>/ Night</span>
                      </div>
                      <button class="btn btn-primary" onClick={() => openDrawer(suite)}>
                        Reserve Suite
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div class="search-empty-state text-center" style={{ gridColumn: '1/-1', padding: '4rem 0', color: 'var(--text-muted)' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style={{ marginBottom: '1rem' }}>
                  <circle cx="11" cy="11" r="8"></circle>
                  <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                </svg>
                <p>No matching suites found.</p>
                <p class="empty-subtext" style={{ fontSize: '0.85rem', marginTop: '0.25rem' }}>Try adjusting your filters or search keywords.</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Amenities Section */}
      <section class="amenities-section" id="amenities-section">
        <div class="container">
          <div class="section-header text-center">
            <span class="section-tag">Curated Amenities</span>
            <h2 class="section-title">The Sanctuary Experience</h2>
            <p class="section-description">Aura Haven operates beyond basic accommodation, offering immersive spaces to rejuvenate your mind, body, and senses.</p>
          </div>

          <div class="amenities-grid">
            <div class="amenity-card glass-panel">
              <div class="amenity-graphic-wrapper">
                <div class="amenity-vector-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" class="amenity-svg">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="url(#goldGradient)" strokeWidth="1.5" strokeDasharray="4 2"/>
                    <path d="M50 25 C55 35, 65 35, 70 45 C75 55, 65 65, 50 75 C35 65, 25 55, 30 45 C35 35, 45 35, 50 25 Z" fill="url(#goldGradient)" opacity="0.15"/>
                    <path d="M50 30 C53 38, 60 38, 64 45 C68 52, 60 60, 50 68 C40 60, 32 52, 36 45 C40 38, 47 38, 50 30 Z" fill="none" stroke="url(#goldGradient)" strokeWidth="2"/>
                    <circle cx="50" cy="48" r="3" fill="url(#goldGradient)"/>
                  </svg>
                </div>
              </div>
              <div class="amenity-info">
                <h3>Solace Mineral Spa</h3>
                <p>Deep thermal salt water immersion, aromatherapy saunas, and personalized holistic massage therapy designed to ground your bio-rhythms.</p>
                <span class="amenity-detail">Open Daily: 8:00 AM — 10:00 PM</span>
              </div>
            </div>

            <div class="amenity-card glass-panel">
              <div class="amenity-graphic-wrapper">
                <div class="amenity-vector-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" class="amenity-svg">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="url(#goldGradient)" strokeWidth="1.5" strokeDasharray="4 2"/>
                    <path d="M35 70 L65 70 L60 45 L40 45 Z" fill="url(#goldGradient)" opacity="0.15"/>
                    <line x1="50" y1="20" x2="50" y2="45" stroke="url(#goldGradient)" strokeWidth="2"/>
                    <circle cx="50" cy="20" r="2" fill="url(#goldGradient)"/>
                    <path d="M30 45 L70 45 M35 55 L65 55 M40 65 L60 65" stroke="url(#goldGradient)" strokeWidth="1.5"/>
                    <circle cx="50" cy="50" r="6" fill="none" stroke="url(#goldGradient)" strokeWidth="1.5"/>
                  </svg>
                </div>
              </div>
              <div class="amenity-info">
                <h3>Aether Culinary Lounge</h3>
                <p>Michelin-guide sensory dining directed by Chef Kaelen Vance. We utilize local bio-dynamic agriculture to orchestrate 7-course tastings.</p>
                <span class="amenity-detail">Tastings: 6:00 PM & 9:00 PM (Booking Required)</span>
              </div>
            </div>

            <div class="amenity-card glass-panel">
              <div class="amenity-graphic-wrapper">
                <div class="amenity-vector-icon">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" class="amenity-svg">
                    <circle cx="50" cy="50" r="40" fill="none" stroke="url(#goldGradient)" strokeWidth="1.5" strokeDasharray="4 2"/>
                    <path d="M25 50 C25 35, 75 35, 75 50 C75 65, 25 65, 25 50 Z" fill="none" stroke="url(#goldGradient)" strokeWidth="1.5"/>
                    <path d="M30 50 C35 45, 65 45, 70 50" fill="none" stroke="url(#goldGradient)" strokeWidth="1.5" strokeDasharray="5 3"/>
                    <path d="M20 58 C30 54, 40 62, 50 58 C60 54, 70 62, 80 58" fill="none" stroke="url(#goldGradient)" strokeWidth="2"/>
                    <path d="M20 66 C30 62, 40 70, 50 66 C60 62, 70 70, 80 66" fill="none" stroke="url(#goldGradient)" strokeWidth="1" opacity="0.6"/>
                  </svg>
                </div>
              </div>
              <div class="amenity-info">
                <h3>Horizon Infinity Pool</h3>
                <p>Heated glass-walled saltwater pool hovering 60 feet above the ocean cliffs, blending seamlessly with the sky for dynamic sunset swims.</p>
                <span class="amenity-detail">Exclusive Access for All Suites</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SVG Gradient definitions */}
      <svg style={{ width: 0, height: 0, position: 'absolute' }} aria-hidden="true">
        <defs>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c99355" />
            <stop offset="100%" stopColor="#e6bf83" />
          </linearGradient>
        </defs>
      </svg>

      {/* Testimonials Section */}
      <section class="reviews-section" id="reviews-section">
        <div class="container">
          <div class="section-header text-center">
            <span class="section-tag">Sanctuary Testimonials</span>
            <h2 class="section-title">Whispers of Serenity</h2>
            <p class="section-description">A collection of real memories left behind by our guests who escaped into the Aura Haven experience.</p>
          </div>

          <div class="reviews-carousel-container">
            <div class="review-slide glass-panel">
              {reviewsLoading ? (
                /* Shimmering Skeleton Loader while fetching Quotes API (simulating the 1000ms delay) */
                <div class="skeleton-review">
                  <div class="skeleton-line stars"></div>
                  <div class="skeleton-line quote-1"></div>
                  <div class="skeleton-line quote-2"></div>
                  <div class="skeleton-line author"></div>
                </div>
              ) : (
                reviews.length > 0 && (
                  <>
                    <div class="review-stars">★★★★★</div>
                    <p class="review-quote">"{reviews[currentReviewIndex].quote}"</p>
                    <div class="review-author-info">
                      <span class="author-name">{reviews[currentReviewIndex].author}</span>
                      <span class="author-stay">{reviews[currentReviewIndex].stay}</span>
                    </div>
                  </>
                )
              )}
            </div>

            {!reviewsLoading && reviews.length > 0 && (
              <div class="carousel-dots">
                {reviews.map((_, idx) => (
                  <span 
                    key={idx}
                    className={`carousel-dot ${currentReviewIndex === idx ? 'active' : ''}`}
                    onClick={() => setCurrentReviewIndex(idx)}
                  ></span>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section class="cta-section">
        <div class="container cta-container glass-panel">
          <div class="cta-content">
            <h2>Escape the Noise</h2>
            <p>Join the Aura Club to receive private invites to seasonal sanctuary openings, off-menu chef tastings, and priority booking allocations.</p>
            <form class="cta-form" onSubmit={(e) => { e.preventDefault(); alert('Welcome to the Aura Club. Priority updates will reach your inbox.'); }}>
              <input type="email" placeholder="Enter your private email address" required aria-label="Email Address" />
              <button type="submit" class="btn btn-primary">Join Club</button>
            </form>
          </div>
        </div>
      </section>

      {/* Side Booking Drawer */}
      <div 
        className={`booking-drawer-overlay ${isDrawerOpen ? 'active' : ''}`} 
        onClick={closeDrawer}
      ></div>
      <div 
        className={`booking-drawer ${isDrawerOpen ? 'active' : ''}`} 
        role="dialog" 
        aria-labelledby="drawer-title-text" 
        aria-hidden={!isDrawerOpen}
      >
        <div class="drawer-header">
          <h2 id="drawer-title-text">Reserve Stay</h2>
          <button class="drawer-close-btn" onClick={closeDrawer} aria-label="Close Reservation Drawer">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          </button>
        </div>
        
        {selectedRoom && (
          <div class="drawer-content">
            <div class="selected-room-info">
              <div class="selected-room-card">
                <div class="selected-room-vector">{selectedRoom.icon}</div>
                <div class="selected-room-details">
                  <h4>{selectedRoom.name}</h4>
                  <span class="price-night">₹{selectedRoom.price.toLocaleString('en-IN')} per night &bull; Max capacity: {selectedRoom.capacity}</span>
                </div>
              </div>
            </div>

            <div class="drawer-dates-config">
              <h3>Stay Parameters</h3>
              <div class="dates-grid">
                <div class="form-group">
                  <label htmlFor="drawer-checkin-input">Check-in</label>
                  <input 
                    type="date" 
                    id="drawer-checkin-input"
                    value={drawerCheckIn} 
                    required
                    onChange={(e) => handleCheckInChange(e.target.value, true)}
                  />
                </div>
                <div class="form-group">
                  <label htmlFor="drawer-checkout-input">Check-out</label>
                  <input 
                    type="date" 
                    id="drawer-checkout-input"
                    value={drawerCheckOut} 
                    required
                    onChange={(e) => handleCheckOutChange(e.target.value, true)}
                  />
                </div>
              </div>
              <div class="form-group">
                <label htmlFor="drawer-guests-select">Guests</label>
                <select 
                  id="drawer-guests-select" 
                  value={drawerGuests}
                  onChange={(e) => setDrawerGuests(parseInt(e.target.value))}
                >
                  <option value="1">1 Guest</option>
                  <option value="2">2 Guests</option>
                  <option value="3">3 Guests</option>
                  <option value="4">4 Guests</option>
                </select>
              </div>
            </div>

            <div class="drawer-addons-config">
              <h3>Enhance Your Sanctuary</h3>
              <div class="addons-list">
                <label class="addon-item glass-panel">
                  <input 
                    type="checkbox" 
                    checked={drawerAddons.breakfast}
                    onChange={() => toggleAddon('breakfast')}
                  />
                  <span class="addon-checkbox-custom"></span>
                  <div class="addon-details">
                    <span class="addon-title">Gourmet Breakfast (+₹2,500/day per guest)</span>
                    <span class="addon-desc">Bio-dynamic fresh juices, artisan pastries, and farm eggs served in-suite.</span>
                  </div>
                </label>
                
                <label class="addon-item glass-panel">
                  <input 
                    type="checkbox" 
                    checked={drawerAddons.spa}
                    onChange={() => toggleAddon('spa')}
                  />
                  <span class="addon-checkbox-custom"></span>
                  <div class="addon-details">
                    <span class="addon-title">Thermal Mineral Spa Pass (+₹8,500/stay)</span>
                    <span class="addon-desc">Unlimited access to the pools, saunas, and aromatherapy chambers.</span>
                  </div>
                </label>

                <label class="addon-item glass-panel">
                  <input 
                    type="checkbox" 
                    checked={drawerAddons.shuttle}
                    onChange={() => toggleAddon('shuttle')}
                  />
                  <span class="addon-checkbox-custom"></span>
                  <div class="addon-details">
                    <span class="addon-title">Airport Chauffeur (+₹5,000/stay)</span>
                    <span class="addon-desc">Private electric sedan transfer from and to airport terminals.</span>
                  </div>
                </label>
              </div>
            </div>

            <div class="drawer-breakdown-config">
              <h3>Pricing Summary</h3>
              <div class="breakdown-details">
                <div class="breakdown-row">
                  <span>Room Cost ({activeNights} nights)</span>
                  <span>₹{pricingSummary.roomCost.toLocaleString('en-IN')}</span>
                </div>
                <div class="breakdown-row">
                  <span>Sanctuary Add-ons</span>
                  <span>₹{pricingSummary.addonsCost.toLocaleString('en-IN')}</span>
                </div>
                <div class="breakdown-row">
                  <span>Luxury Taxes & Fees (12%)</span>
                  <span>₹{pricingSummary.taxCost.toLocaleString('en-IN')}</span>
                </div>
                <hr class="breakdown-separator" />
                <div class="breakdown-row total-row">
                  <span>Total Stay Cost</span>
                  <span>₹{pricingSummary.total.toLocaleString('en-IN')}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        <div class="drawer-footer">
          <button class="btn btn-primary btn-block" onClick={handleProceedToCheckout}>Proceed to Checkout</button>
        </div>
      </div>

      {/* Checkout Modal */}
      <div className={`modal-overlay ${isModalOpen ? 'active' : ''}`} onClick={closeCheckoutModal}></div>
      <div 
        className={`modal glass-panel ${isModalOpen ? 'active' : ''}`} 
        role="dialog" 
        aria-modal="true" 
        aria-labelledby="modal-title"
      >
        <button class="modal-close-btn" onClick={closeCheckoutModal} aria-label="Close booking process">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
        
        {modalStep === 'form' ? (
          <div class="modal-step active" id="modal-step-form">
            <h3 id="modal-title">Secure Your Stay</h3>
            <p class="modal-desc">Enter your details to confirm your reservation. Payment is collected upon check-in.</p>
            <form id="checkout-form" onSubmit={handleCheckoutSubmit}>
              <div class="form-group">
                <label htmlFor="chk-name">Full Name</label>
                <input 
                  type="text" 
                  id="chk-name" 
                  required 
                  placeholder="Alexander Mercer"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                />
              </div>
              <div class="form-group">
                <label htmlFor="chk-email">Email Address</label>
                <input 
                  type="email" 
                  id="chk-email" 
                  required 
                  placeholder="alexander@mercer.com"
                  value={formData.email}
                  onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                />
              </div>
              <div class="form-group">
                <label htmlFor="chk-phone">Phone Number</label>
                <input 
                  type="tel" 
                  id="chk-phone" 
                  required 
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                />
              </div>
              <div class="form-group">
                <label htmlFor="chk-requests">Special Sanctuary Requests</label>
                <input 
                  type="text" 
                  id="chk-requests" 
                  placeholder="e.g. Feather-free pillows, quiet high floor"
                  value={formData.requests}
                  onChange={(e) => setFormData(prev => ({ ...prev, requests: e.target.value }))}
                />
              </div>
              <button type="submit" class="btn btn-primary btn-block">Confirm Reservation</button>
            </form>
          </div>
        ) : (
          <div class="modal-step active" id="modal-step-success">
            <div class="success-checkmark-wrapper">
              <div class="success-checkmark">
                <svg viewBox="0 0 52 52" class="checkmark-svg">
                  <circle class="checkmark-circle" cx="26" cy="26" r="25" fill="none"/>
                  <path class="checkmark-check" fill="none" d="M14.1 27.2l7.1 7.2 16.7-16.8"/>
                </svg>
              </div>
            </div>
            <h3>Sanctuary Reserved!</h3>
            <p>Your luxury reservation has been cataloged. A detailed travel itinerary and confirmation pack has been sent to your email.</p>
            <div class="success-order-details">
              <div class="success-receipt-item">
                <span class="label">Reference:</span>
                <strong>{confirmedBooking.bookingId}</strong>
              </div>
              <div class="success-receipt-item">
                <span class="label">Room:</span>
                <strong>{confirmedBooking.roomName}</strong>
              </div>
              <div class="success-receipt-item">
                <span class="label">Total Stay Cost:</span>
                <strong>{confirmedBooking.totalCost}</strong>
              </div>
            </div>
            <button class="btn btn-secondary btn-block" onClick={closeCheckoutModal}>Return to Sanctuary</button>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer class="footer" id="footer">
        <div class="container footer-grid">
          <div class="footer-col brand-col">
            <a href="#" class="logo">
              <span class="logo-accent">Aura</span> Haven
            </a>
            <p class="footer-brand-desc">Orchestrating absolute sensory comfort and privacy through micro-architectural innovation, organic design, and premium hospitality standards.</p>
            <div class="social-links">
              <a href="#" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
              </a>
              <a href="#" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
              </a>
              <a href="#" aria-label="Twitter">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path></svg>
              </a>
            </div>
          </div>
          
          <div class="footer-col">
            <h3>Resort Address</h3>
            <ul class="footer-links">
              <li>900 Sanctuary Heights</li>
              <li>Pacific Cliff Way</li>
              <li>Big Sur, CA 93920</li>
              <li><a href="tel:+18005559800" class="footer-contact-link">+1 (800) 555-9800</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h3>Guest Relations</h3>
            <ul class="footer-links">
              <li>Conceirge desk 24/7</li>
              <li>Airport Chauffeur Dispatch</li>
              <li>Private Villa Tours</li>
              <li><a href="mailto:retreat@aurahaven.com" class="footer-contact-link">retreat@aurahaven.com</a></li>
            </ul>
          </div>

          <div class="footer-col">
            <h3>The Aura Club</h3>
            <p class="footer-links-info">Subscribers receive monthly allocations of our boutique hotel vouchers and priority suites booking lists.</p>
          </div>
        </div>
        <div class="footer-bottom container">
          <p>&copy; 2026 Aura Haven Hotel & Resorts. Crafted with precision for premium experiences. All Rights Reserved.</p>
        </div>
      </footer>
    </>
  );
}

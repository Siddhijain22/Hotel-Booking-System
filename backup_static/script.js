// --- SUITES DATA MOCK DATABASE ---
const SUITES_DATA = [
  {
    id: "royal-infinity",
    name: "Royal Infinity Suite",
    type: "premium",
    capacity: 2,
    price: 35000,
    icon: "🌊",
    badge: "Most Requested",
    desc: "Perched on the highest cliff edge, featuring complete floor-to-ceiling glass panel facades looking out over the oceanic reef skyline.",
    amenities: ["Infinite Ocean View", "Private Hot Tub", "King Bed", "Champagne Butler"],
    image: "images/royal-infinity.png"
  },
  {
    id: "penthouse-exec",
    name: "Penthouse Executive Suite",
    type: "executive",
    capacity: 2,
    price: 28000,
    icon: "🌇",
    badge: "Top Rated",
    desc: "Epitomizes urban resort luxury, boasting private workspace chambers, direct helipad elevator, and a sunset observatory deck.",
    amenities: ["City Skyline View", "Study Chamber", "King Bed", "Espresso Bar"],
    image: "images/penthouse-exec.png"
  },
  {
    id: "panoramic-coast",
    name: "Panoramic Coastal Villa",
    type: "premium",
    capacity: 4,
    price: 48000,
    icon: "🏖️",
    badge: "Signature",
    desc: "A massive multi-level stone villa, integrating indoor lounge waterfalls, floating outdoor decks, and a private path to the beach.",
    amenities: ["Ocean Access", "Heated Pool", "2 King Beds", "Private Kitchen"],
    image: "images/panoramic-coast.png"
  },
  {
    id: "serene-oasis",
    name: "Serene Oasis Suite",
    type: "signature",
    capacity: 2,
    price: 18000,
    icon: "🌿",
    badge: "Popular",
    desc: "Embraced by towering redwood forests and thermal hot springs, built with organic cedar wood for ultimate respiratory calm.",
    amenities: ["Forest View", "Hot Spring Bath", "Queen Bed", "Yoga Mats"],
    image: "images/serene-oasis.png"
  },
  {
    id: "family-haven",
    name: "Sanctuary Family Suite",
    type: "signature",
    capacity: 4,
    price: 22000,
    icon: "👨‍👩‍👧‍👦",
    badge: "Spacious",
    desc: "Thoughtfully configured double-bedroom quarters, incorporating lounge entertainment hubs and child-safe glass terraces.",
    amenities: ["Garden View", "Lounge Hub", "2 Queen Beds", "Concierge Service"],
    image: "images/family-haven.png"
  }
];

// --- DATE HELPERS ---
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

// --- APP STATE ---
let state = {
  rooms: SUITES_DATA,
  // Search parameters
  searchCheckIn: formatDateInput(tomorrow),
  searchCheckOut: formatDateInput(threeDaysLater),
  searchGuests: 2,
  searchType: 'all',
  searchQuery: '',
  // Active filters applied to list
  activeTabFilter: 'all',
  activeGuestsFilter: 1,
  // Drawer config state
  selectedRoom: null,
  drawerCheckIn: formatDateInput(tomorrow),
  drawerCheckOut: formatDateInput(threeDaysLater),
  drawerGuests: 2,
  drawerAddons: {
    breakfast: false,
    spa: false,
    shuttle: false
  },
  // Bookings list
  bookings: []
};

// Load Bookings from local storage
try {
  const stored = localStorage.getItem('bookings');
  if (stored) {
    state.bookings = JSON.parse(stored);
  }
} catch (e) {
  console.error("Error reading bookings from localStorage:", e);
}

// --- DOM ELEMENTS ---
const elements = {
  header: document.getElementById('main-header'),
  bookingCountBadge: document.querySelector('.booking-count-badge'),
  bookingStatusBtn: document.querySelector('.booking-status-btn'),
  
  // Booking widget inputs
  widgetCheckIn: document.getElementById('widget-checkin'),
  widgetCheckOut: document.getElementById('widget-checkout'),
  widgetGuests: document.getElementById('widget-guests'),
  widgetType: document.getElementById('widget-type'),
  widgetSearchBtn: document.getElementById('widget-search-btn'),
  
  // Filter panel
  searchInput: document.getElementById('suite-search-input'),
  tabButtons: document.querySelectorAll('.tab-btn'),
  suitesGrid: document.getElementById('suites-grid'),
  
  // Drawer
  drawer: document.getElementById('booking-drawer'),
  drawerOverlay: document.getElementById('booking-drawer-overlay'),
  drawerCloseBtn: document.getElementById('drawer-close-btn'),
  drawerRoomIcon: document.getElementById('selected-room-icon'),
  drawerRoomName: document.getElementById('selected-room-name'),
  drawerRoomMeta: document.getElementById('selected-room-meta'),
  drawerCheckInInput: document.getElementById('drawer-checkin-input'),
  drawerCheckOutInput: document.getElementById('drawer-checkout-input'),
  drawerGuestsSelect: document.getElementById('drawer-guests-select'),
  addonBreakfast: document.getElementById('addon-breakfast'),
  addonSpa: document.getElementById('addon-spa'),
  addonShuttle: document.getElementById('addon-shuttle'),
  // Breakdown
  breakdownNights: document.getElementById('breakdown-nights'),
  breakdownRoomCost: document.getElementById('breakdown-room-cost'),
  breakdownAddonsCost: document.getElementById('breakdown-addons-cost'),
  breakdownTaxCost: document.getElementById('breakdown-tax-cost'),
  breakdownTotal: document.getElementById('breakdown-total'),
  drawerCheckoutBtn: document.getElementById('drawer-checkout-btn'),
  
  // Modal
  modal: document.getElementById('checkout-modal'),
  modalOverlay: document.getElementById('checkout-modal-overlay'),
  modalCloseBtn: document.getElementById('modal-close-btn'),
  modalStepForm: document.getElementById('modal-step-form'),
  modalStepSuccess: document.getElementById('modal-step-success'),
  checkoutForm: document.getElementById('checkout-form'),
  chkName: document.getElementById('chk-name'),
  chkEmail: document.getElementById('chk-email'),
  chkPhone: document.getElementById('chk-phone'),
  chkRequests: document.getElementById('chk-requests'),
  receiptRef: document.getElementById('receipt-ref'),
  receiptRoom: document.getElementById('receipt-room'),
  receiptTotal: document.getElementById('receipt-total'),
  returnBtn: document.getElementById('return-btn'),
  
  // Reviews slider
  reviewsCarousel: document.getElementById('reviews-carousel'),
  carouselDots: document.getElementById('carousel-dots')
};

// --- RENDER SUITES FUNCTION ---
const renderSuitesList = () => {
  const list = state.rooms.filter(suite => {
    const matchesTab = state.activeTabFilter === 'all' || suite.type === state.activeTabFilter;
    const matchesCapacity = suite.capacity >= state.activeGuestsFilter;
    const matchesSearchText = suite.name.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                             suite.desc.toLowerCase().includes(state.searchQuery.toLowerCase());
    return matchesTab && matchesCapacity && matchesSearchText;
  });

  if (list.length === 0) {
    elements.suitesGrid.innerHTML = `
      <div class="search-empty-state text-center" style="grid-column: 1/-1; padding: 4rem 0; color: var(--text-muted);">
        <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" style="margin-bottom: 1rem;">
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <p>No matching suites found.</p>
        <p class="empty-subtext" style="font-size: 0.85rem; margin-top: 0.25rem;">Try adjusting your filters or search keywords.</p>
      </div>
    `;
    return;
  }

  elements.suitesGrid.innerHTML = list.map(suite => `
    <div class="suite-card glass-panel" data-id="${suite.id}">
      <div class="suite-graphic-wrapper">
        <span class="suite-badge">${suite.badge}</span>
        <img class="suite-card-image" src="${suite.image}" alt="${suite.name}">
      </div>
      <div class="suite-card-body">
        <h3>${suite.name}</h3>
        <p class="suite-card-desc">${suite.desc}</p>
        <div class="suite-meta-details">
          <span class="meta-detail-item"><strong>Max:</strong> ${suite.capacity} Guests</span>
          ${suite.amenities.map(am => `<span class="meta-detail-item">${am}</span>`).join('')}
        </div>
        <div class="suite-card-footer">
          <div class="suite-card-price">
            ₹${suite.price.toLocaleString('en-IN')} <span>/ Night</span>
          </div>
          <button class="btn btn-primary reserve-btn-trigger" data-id="${suite.id}">
            Reserve Suite
          </button>
        </div>
      </div>
    </div>
  `).join('');

  // Add click listeners to Reserve buttons
  document.querySelectorAll('.reserve-btn-trigger').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const suiteId = e.target.getAttribute('data-id');
      const room = SUITES_DATA.find(r => r.id === suiteId);
      if (room) openDrawer(room);
    });
  });
};

// --- PRICING RECALCULATION ---
const updatePricingSummary = () => {
  if (!state.selectedRoom) return;

  const activeNights = calculateNights(state.drawerCheckIn, state.drawerCheckOut);
  const roomCost = state.selectedRoom.price * activeNights;
  let addonsCost = 0;

  if (state.drawerAddons.breakfast) {
    addonsCost += 2500 * state.drawerGuests * activeNights;
  }
  if (state.drawerAddons.spa) {
    addonsCost += 8500;
  }
  if (state.drawerAddons.shuttle) {
    addonsCost += 5000;
  }

  const taxCost = Math.round((roomCost + addonsCost) * 0.12);
  const total = Math.round(roomCost + addonsCost + taxCost);

  // Update UI Elements
  elements.breakdownNights.textContent = `Room Cost (${activeNights} night${activeNights > 1 ? 's' : ''})`;
  elements.breakdownRoomCost.textContent = `₹${roomCost.toLocaleString('en-IN')}`;
  elements.breakdownAddonsCost.textContent = `₹${addonsCost.toLocaleString('en-IN')}`;
  elements.breakdownTaxCost.textContent = `₹${taxCost.toLocaleString('en-IN')}`;
  elements.breakdownTotal.textContent = `₹${total.toLocaleString('en-IN')}`;
};

// --- DRAWER ACTIONS ---
const openDrawer = (room) => {
  state.selectedRoom = room;
  state.drawerAddons = { breakfast: false, spa: false, shuttle: false };

  // Sync inputs with search parameters
  state.drawerCheckIn = state.searchCheckIn;
  state.drawerCheckOut = state.searchCheckOut;
  state.drawerGuests = state.searchGuests;

  // Set inputs values
  elements.drawerCheckInInput.value = state.drawerCheckIn;
  elements.drawerCheckOutInput.value = state.drawerCheckOut;
  elements.drawerGuestsSelect.value = state.drawerGuests;

  elements.addonBreakfast.checked = false;
  elements.addonSpa.checked = false;
  elements.addonShuttle.checked = false;

  // Update Room description card
  elements.drawerRoomIcon.src = room.image;
  elements.drawerRoomName.textContent = room.name;
  elements.drawerRoomMeta.innerHTML = `₹${room.price.toLocaleString('en-IN')} per night &bull; Max capacity: ${room.capacity}`;

  updatePricingSummary();

  elements.drawer.classList.add('active');
  elements.drawerOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
};

const closeDrawer = () => {
  elements.drawer.classList.remove('active');
  elements.drawerOverlay.classList.remove('active');
  document.body.style.overflow = '';
};

// --- MODAL ACTIONS ---
const openCheckoutModal = () => {
  if (!state.selectedRoom) return;

  if (state.drawerGuests > state.selectedRoom.capacity) {
    alert(`Caution: The selected room capacity (${state.selectedRoom.capacity}) is exceeded by guest count (${state.drawerGuests}). Please pick a larger suite.`);
    return;
  }

  closeDrawer();
  
  // Reset Form
  elements.chkName.value = '';
  elements.chkEmail.value = '';
  elements.chkPhone.value = '';
  elements.chkRequests.value = '';

  elements.modalStepForm.classList.add('active');
  elements.modalStepSuccess.classList.remove('active');

  elements.modal.classList.add('active');
  elements.modalOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
};

const closeModal = () => {
  elements.modal.classList.remove('active');
  elements.modalOverlay.classList.remove('active');
  document.body.style.overflow = '';
  
  if (elements.modalStepSuccess.classList.contains('active')) {
    state.selectedRoom = null;
  }
};

// --- DATE ADJUSTMENT SYNCHRONIZERS ---
const handleCheckInChange = (val, isDrawer = false) => {
  const inD = new Date(val);
  if (isDrawer) {
    state.drawerCheckIn = val;
    const outD = new Date(state.drawerCheckOut);
    if (outD <= inD) {
      const newOut = new Date(inD);
      newOut.setDate(newOut.getDate() + 1);
      state.drawerCheckOut = formatDateInput(newOut);
      elements.drawerCheckOutInput.value = state.drawerCheckOut;
    }
    updatePricingSummary();
  } else {
    state.searchCheckIn = val;
    elements.widgetCheckIn.value = val;
    const outD = new Date(state.searchCheckOut);
    if (outD <= inD) {
      const newOut = new Date(inD);
      newOut.setDate(newOut.getDate() + 1);
      state.searchCheckOut = formatDateInput(newOut);
      elements.widgetCheckOut.value = state.searchCheckOut;
    }
  }
};

const handleCheckOutChange = (val, isDrawer = false) => {
  const outD = new Date(val);
  if (isDrawer) {
    state.drawerCheckOut = val;
    const inD = new Date(state.drawerCheckIn);
    if (outD <= inD) {
      const newIn = new Date(outD);
      newIn.setDate(newIn.getDate() - 1);
      state.drawerCheckIn = formatDateInput(newIn);
      elements.drawerCheckInInput.value = state.drawerCheckIn;
    }
    updatePricingSummary();
  } else {
    state.searchCheckOut = val;
    elements.widgetCheckOut.value = val;
    const inD = new Date(state.searchCheckIn);
    if (outD <= inD) {
      const newIn = new Date(outD);
      newIn.setDate(newIn.getDate() - 1);
      state.searchCheckIn = formatDateInput(newIn);
      elements.widgetCheckIn.value = state.searchCheckIn;
    }
  }
};

// --- REVIEWS / TESTIMONIALS CAROUSEL ---
let reviewsState = {
  data: [],
  currentIndex: 0,
  loading: true
};

const renderReviews = () => {
  if (reviewsState.loading) {
    elements.reviewsCarousel.innerHTML = `
      <div class="review-slide glass-panel">
        <div class="skeleton-review">
          <div class="skeleton-line stars"></div>
          <div class="skeleton-line quote-1"></div>
          <div class="skeleton-line quote-2"></div>
          <div class="skeleton-line author"></div>
        </div>
      </div>
    `;
    elements.carouselDots.innerHTML = '';
    return;
  }

  const review = reviewsState.data[reviewsState.currentIndex];
  if (!review) return;

  // Add fade slide keyframe rendering with user profile image avatar
  elements.reviewsCarousel.innerHTML = `
    <div class="review-slide glass-panel">
      <div class="review-stars">★★★★★</div>
      <p class="review-quote">"${review.quote}"</p>
      <div class="review-author-profile">
        <img class="review-avatar" src="${review.avatar}" alt="${review.author}">
        <div class="review-author-info">
          <span class="author-name">${review.author}</span>
          <span class="author-stay">${review.stay}</span>
        </div>
      </div>
    </div>
  `;

  // Draw dots
  elements.carouselDots.innerHTML = reviewsState.data.map((_, idx) => `
    <span class="carousel-dot ${reviewsState.currentIndex === idx ? 'active' : ''}" data-idx="${idx}"></span>
  `).join('');

  // Add click to dots
  document.querySelectorAll('.carousel-dot').forEach(dot => {
    dot.addEventListener('click', (e) => {
      reviewsState.currentIndex = parseInt(e.target.getAttribute('data-idx'));
      renderReviews();
    });
  });
};

const fetchReviews = () => {
  reviewsState.loading = true;
  renderReviews();

  fetch('https://dummyjson.com/quotes?limit=3&delay=1000')
    .then(res => {
      if (!res.ok) throw new Error("Quotes fetch failed");
      return res.json();
    })
    .then(data => {
      // Chain user detail fetch for each quote using q.id
      const userRequests = data.quotes.map(q =>
        fetch(`https://dummyjson.com/users/${q.id}?delay=1000`)
          .then(res => {
            if (!res.ok) throw new Error("User fetch failed");
            return res.json();
          })
          .catch(() => {
            // Fallback user info if user fetch fails
            return {
              firstName: q.author.split(' ')[0] || "Guest",
              lastName: q.author.split(' ')[1] || "",
              image: "favicon.svg"
            };
          })
      );

      return Promise.all(userRequests).then(users => {
        const suiteNames = ["Royal Infinity Suite", "Serene Oasis Suite", "Panoramic Coastal Villa"];
        reviewsState.data = data.quotes.map((q, idx) => {
          const user = users[idx];
          return {
            quote: q.quote,
            author: `${user.firstName} ${user.lastName}`,
            avatar: user.image,
            stay: `Stayed in ${suiteNames[idx % suiteNames.length]}`
          };
        });
      });
    })
    .catch(err => {
      console.warn("Fallback to offline reviews:", err);
      reviewsState.data = [
        {
          quote: "An architectural masterpiece. Waking up to the sea mist rolling past the floor-to-ceiling glass in the Royal Suite felt like floating in a dream. The service is silent, invisible, yet impeccably perfect.",
          author: "Helena Sterling",
          avatar: "favicon.svg",
          stay: "Stayed in Royal Infinity Suite"
        },
        {
          quote: "The Solace Spa is worth the visit alone. The thermal pool feels integrated into the cliff face. We spent three nights in the Serene Oasis Suite and left feeling completely recharged.",
          author: "Ryan Avery",
          avatar: "favicon.svg",
          stay: "Stayed in Serene Oasis Suite"
        },
        {
          quote: "Unbelievable level of hospitality. The team arranged an in-villa dining session that was the highlight of our year. Aura Haven is not a hotel, it is a spiritual reset.",
          author: "Sophia Patel",
          avatar: "favicon.svg",
          stay: "Stayed in Panoramic Coastal Villa"
        }
      ];
    })
    .finally(() => {
      reviewsState.loading = false;
      renderReviews();
      
      // Auto Rotator
      setInterval(() => {
        if (reviewsState.data.length === 0 || reviewsState.loading) return;
        reviewsState.currentIndex = (reviewsState.currentIndex + 1) % reviewsState.data.length;
        renderReviews();
      }, 7000);
    });
};

// --- INIT APP EVENT LISTENERS ---
const initApp = () => {
  // Set default values in widgets
  elements.widgetCheckIn.value = state.searchCheckIn;
  elements.widgetCheckOut.value = state.searchCheckOut;
  elements.widgetGuests.value = state.searchGuests;
  elements.widgetType.value = state.searchType;
  
  elements.bookingCountBadge.textContent = state.bookings.length;

  // Header Scroll handler
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      elements.header.classList.add('scrolled');
    } else {
      elements.header.classList.remove('scrolled');
    }
  });

  // Booking count status badge click handler
  elements.bookingStatusBtn.addEventListener('click', () => {
    if (state.selectedRoom) {
      openDrawer(state.selectedRoom);
    } else {
      alert("No active booking drafts. Select a room suite below to start booking!");
    }
  });

  // Date picker handlers
  elements.widgetCheckIn.addEventListener('change', (e) => handleCheckInChange(e.target.value, false));
  elements.widgetCheckOut.addEventListener('change', (e) => handleCheckOutChange(e.target.value, false));
  elements.drawerCheckInInput.addEventListener('change', (e) => handleCheckInChange(e.target.value, true));
  elements.drawerCheckOutInput.addEventListener('change', (e) => handleCheckOutChange(e.target.value, true));

  // Select input adjustments
  elements.widgetGuests.addEventListener('change', (e) => {
    state.searchGuests = parseInt(e.target.value);
  });
  elements.widgetType.addEventListener('change', (e) => {
    state.searchType = e.target.value;
  });
  elements.drawerGuestsSelect.addEventListener('change', (e) => {
    state.drawerGuests = parseInt(e.target.value);
    updatePricingSummary();
  });

  // Widget Search button
  elements.widgetSearchBtn.addEventListener('click', () => {
    state.activeTabFilter = state.searchType;
    state.activeGuestsFilter = state.searchGuests;
    
    // Sync dates to drawer parameters
    state.drawerCheckIn = state.searchCheckIn;
    state.drawerCheckOut = state.searchCheckOut;
    state.drawerGuests = state.searchGuests;

    // Sync tab button UI
    elements.tabButtons.forEach(btn => {
      if (btn.getAttribute('data-tab') === state.activeTabFilter) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    });

    renderSuitesList();
    document.getElementById('suites-section')?.scrollIntoView({ behavior: 'smooth' });
  });

  // Search input query
  elements.searchInput.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    renderSuitesList();
  });

  // Tab Buttons
  elements.tabButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      elements.tabButtons.forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      
      const tabVal = e.target.getAttribute('data-tab');
      state.activeTabFilter = tabVal;
      state.searchType = tabVal;
      elements.widgetType.value = tabVal;

      renderSuitesList();
    });
  });

  // Drawer overlays and closes
  elements.drawerCloseBtn.addEventListener('click', closeDrawer);
  elements.drawerOverlay.addEventListener('click', closeDrawer);

  // Addons configuration checkboxes
  elements.addonBreakfast.addEventListener('change', (e) => {
    state.drawerAddons.breakfast = e.target.checked;
    updatePricingSummary();
  });
  elements.addonSpa.addEventListener('change', (e) => {
    state.drawerAddons.spa = e.target.checked;
    updatePricingSummary();
  });
  elements.addonShuttle.addEventListener('change', (e) => {
    state.drawerAddons.shuttle = e.target.checked;
    updatePricingSummary();
  });

  // Drawer Proceed button
  elements.drawerCheckoutBtn.addEventListener('click', openCheckoutModal);

  // Modals closes
  elements.modalCloseBtn.addEventListener('click', closeModal);
  elements.modalOverlay.addEventListener('click', closeModal);
  elements.returnBtn.addEventListener('click', closeModal);

  // Checkout submission
  elements.checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!state.selectedRoom) return;

    const activeNights = calculateNights(state.drawerCheckIn, state.drawerCheckOut);
    const roomCost = state.selectedRoom.price * activeNights;
    let addonsCost = 0;
    if (state.drawerAddons.breakfast) {
      addonsCost += 2500 * state.drawerGuests * activeNights;
    }
    if (state.drawerAddons.spa) {
      addonsCost += 8500;
    }
    if (state.drawerAddons.shuttle) {
      addonsCost += 5000;
    }
    const taxCost = Math.round((roomCost + addonsCost) * 0.12);
    const totalCost = roomCost + addonsCost + taxCost;

    const refNum = `HAVEN-${Math.floor(1000 + Math.random() * 9000)}`;

    const newBooking = {
      bookingId: refNum,
      name: elements.chkName.value,
      email: elements.chkEmail.value,
      phone: elements.chkPhone.value,
      roomName: state.selectedRoom.name,
      roomId: state.selectedRoom.id,
      checkIn: state.drawerCheckIn,
      checkOut: state.drawerCheckOut,
      guests: state.drawerGuests,
      addons: state.drawerAddons,
      totalCost: `₹${totalCost.toLocaleString('en-IN')}`,
      createdAt: new Date().toISOString()
    };

    try {
      state.bookings.push(newBooking);
      localStorage.setItem('bookings', JSON.stringify(state.bookings));

      // Show success step UI
      elements.receiptRef.textContent = refNum;
      elements.receiptRoom.textContent = state.selectedRoom.name;
      elements.receiptTotal.textContent = newBooking.totalCost;

      elements.bookingCountBadge.textContent = state.bookings.length;

      elements.modalStepForm.classList.remove('active');
      elements.modalStepSuccess.classList.add('active');
    } catch (err) {
      alert(`Reservation Error: Failed to save booking to local storage. ${err.message}`);
    }
  });

  // Render initial items
  renderSuitesList();
  fetchReviews();
  fetchGuestDirectory();
};

// --- FETCH GUEST DIRECTORY (API FETCH) ---
const fetchGuestDirectory = () => {
  const userDataEl = document.getElementById("userData");
  if (!userDataEl) return;

  // Insert shimmering placeholder loading state
  userDataEl.innerHTML = Array(4).fill().map(() => `
    <div class="guest-card glass-panel loading">
      <div class="guest-avatar-wrapper">
        <div class="skeleton-avatar skeleton-line"></div>
      </div>
      <div class="guest-info" style="width: 100%; display: flex; flex-direction: column; align-items: center; gap: 0.6rem;">
        <div class="skeleton-line" style="width: 70%; height: 16px;"></div>
        <div class="skeleton-line" style="width: 50%; height: 12px;"></div>
        <div class="skeleton-line" style="width: 35%; height: 12px; margin-top: 0.4rem;"></div>
      </div>
    </div>
  `).join('');

  // Fetch users from API (simulated limit to 4 for clean layout)
  fetch('https://dummyjson.com/users?limit=4&delay=800')
    .then(res => {
      if (!res.ok) throw new Error("Users fetch failed");
      return res.json();
    })
    .then(data => {
      let output = "";
      data.users.forEach(user => {
        output += `
          <div class="guest-card glass-panel">
            <div class="guest-avatar-wrapper">
              <img class="guest-avatar" src="${user.image}" alt="${user.firstName} ${user.lastName}">
              <span class="guest-badge">Aura Club</span>
            </div>
            <div class="guest-info">
              <h3>${user.firstName} ${user.lastName}</h3>
              <p class="guest-email">${user.email}</p>
              <span class="guest-location">${user.address?.city || "Verified Member"}</span>
            </div>
          </div>
        `;
      });
      userDataEl.innerHTML = output;
    })
    .catch(err => {
      console.warn("Offline fallback for Guest Directory:", err);
      // Fallback guest data
      const fallbackGuests = [
        { firstName: "Emily", lastName: "Johnson", email: "emily.johnson@x.dummyjson.com", image: "favicon.svg", address: { city: "New York" } },
        { firstName: "Michael", lastName: "Williams", email: "michael.williams@x.dummyjson.com", image: "favicon.svg", address: { city: "London" } },
        { firstName: "Sophia", lastName: "Brown", email: "sophia.brown@x.dummyjson.com", image: "favicon.svg", address: { city: "Paris" } },
        { firstName: "James", lastName: "Miller", email: "james.miller@x.dummyjson.com", image: "favicon.svg", address: { city: "Tokyo" } }
      ];
      
      let output = "";
      fallbackGuests.forEach(user => {
        output += `
          <div class="guest-card glass-panel">
            <div class="guest-avatar-wrapper">
              <img class="guest-avatar" src="${user.image}" alt="${user.firstName} ${user.lastName}">
              <span class="guest-badge">Aura Club</span>
            </div>
            <div class="guest-info">
              <h3>${user.firstName} ${user.lastName}</h3>
              <p class="guest-email">${user.email}</p>
              <span class="guest-location">${user.address.city}</span>
            </div>
          </div>
        `;
      });
      userDataEl.innerHTML = output;
    });
};

document.addEventListener('DOMContentLoaded', initApp);

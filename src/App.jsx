import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import SuitesSection from './components/SuitesSection';
import AmenitiesSection from './components/AmenitiesSection';
import ReviewsSection from './components/ReviewsSection';
import MembersSection from './components/MembersSection';
import CTASection from './components/CTASection';
import BookingDrawer from './components/BookingDrawer';
import CheckoutModal from './components/CheckoutModal';
import ApiDashboardModal from './components/ApiDashboardModal';
import Footer from './components/Footer';

import { SUITES_DATA } from './data/suites';
import { 
  getTomorrowDate, 
  getThreeDaysLaterDate, 
  formatDateInput, 
  calculateNights 
} from './utils/helpers';

export default function App() {
  // Static suites list
  const rooms = SUITES_DATA;

  // Search parameters (Hero form widget)
  const [searchCheckIn, setSearchCheckIn] = useState(formatDateInput(getTomorrowDate()));
  const [searchCheckOut, setSearchCheckOut] = useState(formatDateInput(getThreeDaysLaterDate()));
  const [searchGuests, setSearchGuests] = useState(2);
  const [searchType, setSearchType] = useState('all');

  // Active filter state (Applies to SuitesSection card grid list)
  const [activeTabFilter, setActiveTabFilter] = useState('all');
  const [activeGuestsFilter, setActiveGuestsFilter] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  // Selected suite draft & Drawer configuration states
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [drawerCheckIn, setDrawerCheckIn] = useState(formatDateInput(getTomorrowDate()));
  const [drawerCheckOut, setDrawerCheckOut] = useState(formatDateInput(getThreeDaysLaterDate()));
  const [drawerGuests, setDrawerGuests] = useState(2);
  const [drawerAddons, setDrawerAddons] = useState({
    breakfast: false,
    spa: false,
    shuttle: false
  });

  // Toggles for active overlays
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isApiDashboardOpen, setIsApiDashboardOpen] = useState(false);

  // Bookings registry state loaded from local storage
  const [bookings, setBookings] = useState(() => {
    try {
      const stored = localStorage.getItem('bookings');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      console.error("Error reading bookings from localStorage:", e);
      return [];
    }
  });

  // Lock scrolling when dialogs are active
  useEffect(() => {
    if (isDrawerOpen || isCheckoutOpen || isApiDashboardOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isDrawerOpen, isCheckoutOpen, isApiDashboardOpen]);

  // Synchronize dates (Search Widget)
  const handleSearchCheckInChange = (val) => {
    setSearchCheckIn(val);
    const inD = new Date(val);
    const outD = new Date(searchCheckOut);
    if (outD <= inD) {
      const newOut = new Date(inD);
      newOut.setDate(newOut.getDate() + 1);
      setSearchCheckOut(formatDateInput(newOut));
    }
  };

  const handleSearchCheckOutChange = (val) => {
    setSearchCheckOut(val);
    const outD = new Date(val);
    const inD = new Date(searchCheckIn);
    if (outD <= inD) {
      const newIn = new Date(outD);
      newIn.setDate(newIn.getDate() - 1);
      setSearchCheckIn(formatDateInput(newIn));
    }
  };

  // Synchronize dates (Booking Drawer Widget)
  const handleDrawerCheckInChange = (val) => {
    setDrawerCheckIn(val);
    const inD = new Date(val);
    const outD = new Date(drawerCheckOut);
    if (outD <= inD) {
      const newOut = new Date(inD);
      newOut.setDate(newOut.getDate() + 1);
      setDrawerCheckOut(formatDateInput(newOut));
    }
  };

  const handleDrawerCheckOutChange = (val) => {
    setDrawerCheckOut(val);
    const outD = new Date(val);
    const inD = new Date(drawerCheckIn);
    if (outD <= inD) {
      const newIn = new Date(outD);
      newIn.setDate(newIn.getDate() - 1);
      setDrawerCheckIn(formatDateInput(newIn));
    }
  };

  // Synchronize search filters
  const handleSearchSubmit = () => {
    setActiveTabFilter(searchType);
    setActiveGuestsFilter(searchGuests);
    
    // Sync dates to drawer default parameters
    setDrawerCheckIn(searchCheckIn);
    setDrawerCheckOut(searchCheckOut);
    setDrawerGuests(searchGuests);
  };

  // Reserve suite button click handler
  const handleReserve = (room) => {
    setSelectedRoom(room);
    setDrawerAddons({ breakfast: false, spa: false, shuttle: false });
    
    // Sync drawer default fields with active search widgets parameters
    setDrawerCheckIn(searchCheckIn);
    setDrawerCheckOut(searchCheckOut);
    setDrawerGuests(searchGuests);
    
    setIsDrawerOpen(true);
  };

  // Addon checkbox toggle handler
  const handleAddonToggle = (addonName, checked) => {
    setDrawerAddons(prev => ({
      ...prev,
      [addonName]: checked
    }));
  };

  // Checkout transitions handler
  const handleProceedToCheckout = () => {
    if (!selectedRoom) return;

    if (drawerGuests > selectedRoom.capacity) {
      alert(`Caution: The selected room capacity (${selectedRoom.capacity}) is exceeded by guest count (${drawerGuests}). Please pick a larger suite.`);
      return;
    }

    setIsDrawerOpen(false);
    setIsCheckoutOpen(true);
  };

  // Booking details confirmation handler
  const handleConfirmBooking = (guestDetails) => {
    if (!selectedRoom) return null;

    const activeNights = calculateNights(drawerCheckIn, drawerCheckOut);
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

    const taxCost = Math.round((roomCost + addonsCost) * 0.12);
    const totalCostVal = roomCost + addonsCost + taxCost;
    const formattedTotal = `₹${totalCostVal.toLocaleString('en-IN')}`;
    const refNum = `HAVEN-${Math.floor(1000 + Math.random() * 9000)}`;

    const newBooking = {
      bookingId: refNum,
      name: guestDetails.name,
      email: guestDetails.email,
      phone: guestDetails.phone,
      roomName: selectedRoom.name,
      roomId: selectedRoom.id,
      checkIn: drawerCheckIn,
      checkOut: drawerCheckOut,
      guests: drawerGuests,
      addons: drawerAddons,
      totalCost: formattedTotal,
      createdAt: new Date().toISOString()
    };

    const updatedBookings = [...bookings, newBooking];
    setBookings(updatedBookings);
    localStorage.setItem('bookings', JSON.stringify(updatedBookings));

    return {
      refNum,
      roomName: selectedRoom.name,
      formattedTotal
    };
  };

  const handleCloseCheckoutModal = () => {
    setIsCheckoutOpen(false);
    setSelectedRoom(null);
  };

  return (
    <>
      <Header 
        bookingCount={bookings.length}
        hasDraft={!!selectedRoom}
        onOpenDrawer={() => setIsDrawerOpen(true)}
        onOpenApiDashboard={() => setIsApiDashboardOpen(true)}
      />
      
      <main>
        <Hero 
          checkIn={searchCheckIn}
          checkOut={searchCheckOut}
          guests={searchGuests}
          type={searchType}
          onCheckInChange={handleSearchCheckInChange}
          onCheckOutChange={handleSearchCheckOutChange}
          onGuestsChange={setSearchGuests}
          onTypeChange={setSearchType}
          onSearch={handleSearchSubmit}
        />
        
        <SuitesSection 
          rooms={rooms}
          activeTabFilter={activeTabFilter}
          setActiveTabFilter={setActiveTabFilter}
          activeGuestsFilter={activeGuestsFilter}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          onReserve={handleReserve}
        />
        
        <AmenitiesSection />
        
        <ReviewsSection />
        
        <MembersSection />
        
        <CTASection />
      </main>

      <Footer />

      {/* Overlays and Dialog drawers */}
      <BookingDrawer 
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        selectedRoom={selectedRoom}
        checkIn={drawerCheckIn}
        checkOut={drawerCheckOut}
        guests={drawerGuests}
        addons={drawerAddons}
        onCheckInChange={handleDrawerCheckInChange}
        onCheckOutChange={handleDrawerCheckOutChange}
        onGuestsChange={setDrawerGuests}
        onAddonToggle={handleAddonToggle}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <CheckoutModal 
        isOpen={isCheckoutOpen}
        onClose={handleCloseCheckoutModal}
        selectedRoom={selectedRoom}
        onConfirmBooking={handleConfirmBooking}
      />

      <ApiDashboardModal 
        isOpen={isApiDashboardOpen}
        onClose={() => setIsApiDashboardOpen(false)}
      />
    </>
  );
}

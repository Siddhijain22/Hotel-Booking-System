import React from 'react';
import SuiteCard from './SuiteCard';

export default function SuitesSection({
  rooms,
  activeTabFilter,
  setActiveTabFilter,
  activeGuestsFilter,
  searchQuery,
  setSearchQuery,
  onReserve
}) {
  // Filter rooms based on current criteria
  const filteredRooms = rooms.filter(suite => {
    const matchesTab = activeTabFilter === 'all' || suite.type === activeTabFilter;
    const matchesCapacity = suite.capacity >= activeGuestsFilter;
    const matchesSearchText = suite.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                             suite.desc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesCapacity && matchesSearchText;
  });

  const categories = [
    { id: 'all', label: 'All Suites' },
    { id: 'premium', label: 'Premium' },
    { id: 'executive', label: 'Executive' },
    { id: 'signature', label: 'Signature' }
  ];

  return (
    <section className="suites-section" id="suites-section">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-tag">Private Retreats</span>
          <h2 className="section-title">Exquisite Rooms & Suites</h2>
          <p className="section-description">
            Every suite is custom engineered to blend minimalist lines with organic materials, delivering panoramic views and unparalleled calm.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="suites-filter-wrapper">
          <div className="search-box">
            <input 
              type="text" 
              placeholder="Search suite name..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
          </div>
          <div className="suites-tabs">
            {categories.map(cat => (
              <button 
                key={cat.id}
                className={`tab-btn ${activeTabFilter === cat.id ? 'active' : ''}`}
                onClick={() => setActiveTabFilter(cat.id)}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Suites Grid */}
        <div className="suites-grid" id="suites-grid">
          {filteredRooms.length > 0 ? (
            filteredRooms.map(suite => (
              <SuiteCard 
                key={suite.id} 
                suite={suite} 
                onReserve={onReserve}
              />
            ))
          ) : (
            <div className="search-empty-state text-center" style={{ gridColumn: '1/-1', padding: '4rem 0', color: 'var(--text-muted)' }}>
              <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" style={{ marginBottom: '1rem' }}>
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <p>No matching suites found.</p>
              <p className="empty-subtext" style={{ fontSize: '0.85rem', marginTop: '0.25rem' }}>
                Try adjusting your filters or search keywords.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

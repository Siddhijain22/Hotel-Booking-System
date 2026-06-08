import React, { useState, useEffect } from 'react';

const FALLBACK_MEMBERS = [
  { firstName: "Emily", lastName: "Johnson", email: "emily.johnson@x.dummyjson.com", image: "/favicon.svg", address: { city: "New York" } },
  { firstName: "Michael", lastName: "Williams", email: "michael.williams@x.dummyjson.com", image: "/favicon.svg", address: { city: "London" } },
  { firstName: "Sophia", lastName: "Brown", email: "sophia.brown@x.dummyjson.com", image: "/favicon.svg", address: { city: "Paris" } },
  { firstName: "James", lastName: "Miller", email: "james.miller@x.dummyjson.com", image: "/favicon.svg", address: { city: "Tokyo" } }
];

export default function MembersSection() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);

    fetch('https://dummyjson.com/users?limit=4&delay=800')
      .then(res => {
        if (!res.ok) throw new Error("Users fetch failed");
        return res.json();
      })
      .then(data => {
        if (active) {
          setMembers(data.users);
          setLoading(false);
        }
      })
      .catch(err => {
        console.warn("Offline fallback for Guest Directory:", err);
        if (active) {
          setMembers(FALLBACK_MEMBERS);
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <section className="guest-directory-section" id="guest-directory-section">
      <div className="container">
        <div className="section-header text-center">
          <span className="section-tag">Aura Club Members</span>
          <h2 className="section-title">Our Growing Community</h2>
          <p className="section-description">
            Meet the distinguished members of the Aura Club who share our passion for architectural sanctuary and luxury.
          </p>
        </div>
        
        <div className="guest-grid" id="userData">
          {loading ? (
            Array(4).fill(0).map((_, idx) => (
              <div key={idx} className="guest-card glass-panel loading">
                <div className="guest-avatar-wrapper">
                  <div className="skeleton-avatar skeleton-line"></div>
                </div>
                <div className="guest-info" style={{ width: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.6rem' }}>
                  <div className="skeleton-line" style={{ width: '70%', height: '16px' }}></div>
                  <div className="skeleton-line" style={{ width: '50%', height: '12px' }}></div>
                  <div className="skeleton-line" style={{ width: '35%', height: '12px', marginTop: '0.4rem' }}></div>
                </div>
              </div>
            ))
          ) : (
            members.map((member, idx) => (
              <div key={idx} className="guest-card glass-panel">
                <div className="guest-avatar-wrapper">
                  <img 
                    className="guest-avatar" 
                    src={member.image || "/favicon.svg"} 
                    alt={`${member.firstName} ${member.lastName}`} 
                  />
                  <span className="guest-badge">Aura Club</span>
                </div>
                <div className="guest-info">
                  <h3>{member.firstName} {member.lastName}</h3>
                  <p className="guest-email">{member.email}</p>
                  <span className="guest-location">
                    {member.address?.city || "Verified Member"}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}

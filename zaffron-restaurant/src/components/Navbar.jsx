// src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Mobile Nav */}
      <nav className={`mobile-nav ${mobileOpen ? 'open' : ''}`}>
        <button className="mobile-close" onClick={() => setMobileOpen(false)}>✕</button>
        {['#story', '#menu', '#testimonials', '#reservation'].map((href, i) => (
          <a key={href} href={href} onClick={() => setMobileOpen(false)}>
            {['Our Story', 'Menu', 'Reviews', 'Reserve'][i]}
          </a>
        ))}
      </nav>

      {/* Main Navbar */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <a href="#home" className="navbar-brand">Zaff<span>ron</span></a>
        <div className="navbar-links">
          <a href="#story">Our Story</a>
          <a href="#menu">Menu</a>
          <a href="#testimonials">Reviews</a>
          <a href="#reservation">Reserve</a>
          <a href="#reservation" className="nav-reserve">Book a Table</a>
        </div>
        <button className="hamburger" onClick={() => setMobileOpen(true)}>
          <span /><span /><span />
        </button>
      </nav>
    </>
  );
}

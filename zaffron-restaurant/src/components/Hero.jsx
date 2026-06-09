// src/components/Hero.jsx
import React, { useEffect, useState } from 'react';

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setLoaded(true), 100); }, []);

  return (
    <section className="hero" id="home">
      <div className={`hero-bg ${loaded ? 'loaded' : ''}`} />
      <div className="hero-content">
        <div className="hero-eyebrow">Modern Indian Kitchen</div>
        <h1>Where every dish<br />tells a <em>story</em></h1>
        <p>Bold spices, timeless recipes, and soulful cooking —<br />crafted fresh from farm to flame, every single day.</p>
        <div className="hero-btns">
          <a href="#menu" className="btn btn-primary">Explore Our Menu</a>
          <a href="#reservation" className="btn btn-outline">Reserve a Table</a>
        </div>
      </div>
      <div className="hero-scroll">
        <div className="hero-scroll-line" />
        Scroll
      </div>
    </section>
  );
}

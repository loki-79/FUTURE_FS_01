// src/components/Story.jsx
import React from 'react';

export default function Story() {
  return (
    <section className="story" id="story">
      <div className="container">
        <div className="story-grid">
          <div className="story-images reveal">
            <div className="story-img-main">
              <img src="https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=800&q=80" alt="Chef cooking" loading="lazy" />
            </div>
            <div className="story-img-second">
              <img src="https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=600&q=80" alt="Indian spices" loading="lazy" />
            </div>
            <div className="story-badge">
              <strong>12+</strong>
              Years of<br />Flavour
            </div>
          </div>
          <div className="story-text reveal">
            <div className="section-eyebrow">Our Story</div>
            <h2 className="section-title">Rooted in tradition,<br /><em>alive with passion</em></h2>
            <p className="section-sub" style={{ marginBottom: '1.25rem' }}>
              Zaffron began in 2012 as a small family kitchen in Visakhapatnam. What started as a passion for authentic regional recipes has grown into one of the city's most loved dining destinations.
            </p>
            <p className="section-sub">
              Every dish we serve carries the warmth of home-cooked meals, elevated with fine ingredients and modern technique. From our tandoor to your table — with love.
            </p>
            <div className="story-stats">
              {[{ num: '48+', label: 'Menu Items' }, { num: '4.9★', label: 'Avg Rating' }, { num: '200+', label: 'Covers / Day' }].map(s => (
                <div key={s.label} style={{ textAlign: 'center' }}>
                  <span className="stat-num">{s.num}</span>
                  <span className="stat-label">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

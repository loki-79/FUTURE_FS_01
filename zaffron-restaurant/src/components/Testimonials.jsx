// src/components/Testimonials.jsx
import React from 'react';
import { testimonials } from '../data/menuItems';

export default function Testimonials() {
  return (
    <section className="testimonials-section" id="testimonials">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
          <div className="section-eyebrow" style={{ justifyContent: 'center' }}>What Guests Say</div>
          <h2 className="section-title" style={{ textAlign: 'center' }}>Loved by food <em>enthusiasts</em></h2>
        </div>
        <div className="testimonials-grid">
          {testimonials.map(t => (
            <div className="testimonial-card reveal" key={t.id}>
              <div className="testimonial-stars">{t.stars}</div>
              <div className="testimonial-quote">"</div>
              <p className="testimonial-text">{t.text}</p>
              <div className="testimonial-author">
                <div className="author-avatar">{t.initials}</div>
                <div>
                  <div className="author-name">{t.name}</div>
                  <div className="author-detail">{t.detail}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

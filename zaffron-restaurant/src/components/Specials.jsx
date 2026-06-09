
import React from 'react';
import { specials } from '../data/menuItems';

export default function Specials() {
  return (
    <div className="specials-banner">
      <div className="specials-inner container">
        <div className="specials-text reveal">
          <div className="section-eyebrow" style={{ color: 'var(--saffron)' }}>This Week</div>
          <h2 className="section-title" style={{ color: 'white' }}>Chef's <em>specials</em><br />not to miss</h2>
          <p className="section-sub">Rotating seasonal creations — crafted fresh, available only while they last.</p>
          <div className="specials-list">
            {specials.map(s => (
              <div className="special-item" key={s.id}>
                <span className="special-icon">{s.icon}</span>
                <div>
                  <div className="special-name">{s.name}</div>
                  <div className="special-desc">{s.desc}</div>
                </div>
                <span className="special-price">{s.price}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="specials-visual reveal">
          <img src="https://images.unsplash.com/photo-1574653853027-5382a3d23a15?w=800&q=80" alt="Chef's special" loading="lazy" />
          <div className="specials-visual-overlay">
            <div className="specials-visual-tag">Featured This Week</div>
            <div className="specials-visual-name">Raan-e-Zaffron</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// src/components/Menu.jsx
import React, { useState } from 'react';
import { CATEGORIES, menuItems } from '../data/menuItems';

export default function Menu() {
  const [active, setActive] = useState('All');

  const filtered = active === 'All'
    ? menuItems
    : menuItems.filter(item => item.category === active);

  return (
    <section className="menu-section" id="menu">
      <div className="container">
        <div className="menu-header">
          <div>
            <div className="section-eyebrow">What We Serve</div>
            <h2 className="section-title">A menu built for<br /><em>bold appetites</em></h2>
          </div>
          <div className="menu-tabs">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`tab-btn ${active === cat ? 'active' : ''}`}
                onClick={() => setActive(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        <div className="menu-grid">
          {filtered.map((item, i) => (
            <div
              key={item.id}
              className="menu-card"
              style={{ animationDelay: `${i * 0.06}s` }}
            >
              <div className="menu-card-img">
                <img src={item.img} alt={item.name} loading="lazy" />
                <span className={`menu-tag tag-${item.tag}`}>{item.tagLabel}</span>
              </div>
              <div className="menu-card-body">
                <div className="menu-card-name">{item.name}</div>
                <div className="menu-card-desc">{item.desc}</div>
                <div className="menu-card-footer">
                  <span className="menu-price">{item.price}</span>
                  <span className="menu-spice" title="Spice level">{item.spice}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

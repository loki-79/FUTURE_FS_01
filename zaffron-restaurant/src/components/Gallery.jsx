// src/components/Gallery.jsx
import React from 'react';
import { galleryImages } from '../data/menuItems';

// Duplicate images for seamless infinite scroll
const doubled = [...galleryImages, ...galleryImages];

export default function Gallery() {
  return (
    <div className="gallery-section">
      <div className="gallery-title">A taste of <em>Zaffron</em></div>
      <div style={{ overflow: 'hidden' }}>
        <div className="gallery-track">
          {doubled.map((img, i) => (
            <div className="gallery-item" key={i}>
              <img src={img.url} alt={img.alt} loading="lazy" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

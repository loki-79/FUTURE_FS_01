// src/components/Footer.jsx
import React from 'react';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <div className="footer-brand">Zaff<span>ron</span></div>
          <p className="footer-desc">Modern Indian Kitchen bringing bold, authentic flavours to Visakhapatnam since 2012.</p>
          <div className="footer-social">
            {['📸', '👍', '🐦', '▶️'].map((icon, i) => (
              <a key={i} href="#" className="social-btn" aria-label={['Instagram', 'Facebook', 'Twitter', 'YouTube'][i]}>{icon}</a>
            ))}
          </div>
        </div>
        <div className="footer-col">
          <h4>Navigate</h4>
          <ul>
            {[['#story', 'Our Story'], ['#menu', 'Menu'], ['#testimonials', 'Reviews'], ['#reservation', 'Reserve']].map(([href, label]) => (
              <li key={label}><a href={href}>{label}</a></li>
            ))}
          </ul>
        </div>
        <div className="footer-col">
          <h4>Hours</h4>
          <ul>
            {['Lunch: 12–3:30 PM', 'Dinner: 7–11 PM', 'Mon – Sun', 'Private Events'].map(t => (
              <li key={t}><a href="#">{t}</a></li>
            ))}
          </ul>
        </div>
        <div className="footer-col">
          <h4>Contact</h4>
          <ul>
            <li><a href="tel:+918910044222">+91 89100 44222</a></li>
            <li><a href="mailto:hello@zaffron.in">hello@zaffron.in</a></li>
            <li><a href="#">42 Beach Road, Vizag</a></li>
            <li><a href="#">Get Directions</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <p>© 2026 Zaffron. All rights reserved.</p>
        <p>Built with ❤️ for great food experiences</p>
      </div>
    </footer>
  );
}

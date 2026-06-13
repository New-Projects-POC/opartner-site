import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const socials = [
  { name: 'YouTube', icon: '▶', url: 'https://youtube.com', color: '#FF0000' },
  { name: 'Instagram', icon: '◈', url: 'https://instagram.com', color: '#E1306C' },
  { name: 'Facebook', icon: 'f', url: 'https://facebook.com', color: '#1877F2' },
  { name: 'Twitter', icon: 'X', url: 'https://x.com', color: '#0F172A' },
  { name: 'LinkedIn', icon: 'in', url: 'https://linkedin.com', color: '#0077B5' },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__wave">
        <svg viewBox="0 0 1440 60" preserveAspectRatio="none">
          <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" fill="#1A56DB" opacity="0.06" />
        </svg>
      </div>
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <div className="footer__logo">
              <div className="footer__logo-mark"><span>O</span></div>
              <span className="footer__logo-text">Opartner</span>
            </div>
            <p className="footer__tagline">
              Your hyperlocal community platform. Connecting people with nearby kitchens, water suppliers, rentals, services, and a marketplace — all for free.
            </p>
            <div className="footer__socials">
              {socials.map(s => (
                <a key={s.name} href={s.url} target="_blank" rel="noreferrer" className="footer__social" title={s.name} style={{ '--sc': s.color }}>
                  <span>{s.icon}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="footer__links-group">
            <h4>Navigate</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/features">Features</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/posts">Posts</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer__links-group">
            <h4>Features</h4>
            <ul>
              <li><Link to="/features">Kitchen Near You</Link></li>
              <li><Link to="/features">Water Suppliers</Link></li>
              <li><Link to="/features">Rentals</Link></li>
              <li><Link to="/features">Marketplace</Link></li>
              <li><Link to="/features">Services</Link></li>
            </ul>
          </div>

          <div className="footer__links-group">
            <h4>Contact</h4>
            <ul>
              <li><a href="mailto:support@opartner.app">support@opartner.app</a></li>
              <li><a href="mailto:hello@opartner.app">hello@opartner.app</a></li>
              <li><span>India 🇮🇳</span></li>
              <li><span>Response: within 24h</span></li>
            </ul>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© {new Date().getFullYear()} Opartner. All rights reserved. Free platform — we never charge users.</p>
          <a
            href="https://play.google.com/store"
            target="_blank"
            rel="noreferrer"
            className="footer__play-btn"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3.18 23.77A2 2 0 0 0 5 23l11-6.5-2.82-2.82-10 10.09zM21.34 10.42l-3-1.75-3.14 3.14 3.14 3.14 3.03-1.78a1.67 1.67 0 0 0-.03-2.75zM1.25 1.49A2 2 0 0 0 1 2.5v19a2 2 0 0 0 .25 1l.1.1 10.65-10.65v-.25L1.35 1.4z"/>
            </svg>
            Get on Play Store
          </a>
        </div>
      </div>
    </footer>
  );
}

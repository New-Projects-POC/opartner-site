import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Logo = () => (
  <Link to="/" className="navbar__logo">
    <div className="navbar__logo-mark">
      <span>O</span>
    </div>
    <span className="navbar__logo-text">Opartner</span>
  </Link>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMenuOpen(false); }, [location]);

  const links = [
    { label: 'Home', to: '/' },
    { label: 'Features', to: '/features' },
    { label: 'About', to: '/about' },
    { label: 'Posts', to: '/posts' },
    { label: 'Contact', to: '/contact' },
  ];

  const isActive = (to) => location.pathname === to;

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner container">
        <Logo />

        {/* Desktop links */}
        <ul className="navbar__links">
          {links.map(l => (
            <li key={l.to}>
              <Link to={l.to} className={`navbar__link ${isActive(l.to) ? 'navbar__link--active' : ''}`}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="navbar__actions">
          <a
            href="https://play.google.com/store"
            target="_blank"
            rel="noreferrer"
            className="navbar__cta"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M3.18 23.77A2 2 0 0 0 5 23l11-6.5-2.82-2.82-10 10.09zM21.34 10.42l-3-1.75-3.14 3.14 3.14 3.14 3.03-1.78a1.67 1.67 0 0 0-.03-2.75zM1.25 1.49A2 2 0 0 0 1 2.5v19a2 2 0 0 0 .25 1l.1.1 10.65-10.65v-.25L1.35 1.4z"/>
            </svg>
            Download App
          </a>
          <button
            className={`navbar__burger ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`navbar__mobile ${menuOpen ? 'navbar__mobile--open' : ''}`}>
        {links.map(l => (
          <Link key={l.to} to={l.to} className={`navbar__mobile-link ${isActive(l.to) ? 'active' : ''}`}>
            {l.label}
          </Link>
        ))}
        <a href="https://play.google.com/store" target="_blank" rel="noreferrer" className="btn-primary" style={{marginTop: 12, justifyContent: 'center'}}>
          Download App
        </a>
      </div>
    </nav>
  );
}

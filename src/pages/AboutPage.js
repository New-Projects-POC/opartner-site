import React from 'react';
import AnimOnScroll from '../components/AnimOnScroll';
import { Link } from 'react-router-dom';
import './AboutPage.css';

const problems = [
  { icon: '🍱', title: 'Finding daily meals', desc: 'People struggle to find home-cooked meal providers and tiffin services in their area, resorting to expensive restaurants or unhealthy options.' },
  { icon: '💧', title: 'Drinking water scarcity', desc: 'Locating reliable water can suppliers or RO providers nearby is a daily hassle, especially for those new to a city.' },
  { icon: '🏠', title: 'Rental hunting chaos', desc: 'Finding a PG, room or flat typically means calling brokers, paying commissions, and wading through outdated listings.' },
  { icon: '🔧', title: 'Local service discovery', desc: 'Electricians, plumbers, carpenters — trustworthy local professionals are nearly impossible to find without word-of-mouth.' },
  { icon: '🛒', title: 'Scattered marketplaces', desc: 'Selling a used phone or buying local furniture means posting on multiple groups and managing random calls from strangers.' },
  { icon: '📱', title: 'Too many apps', desc: 'People juggle WhatsApp groups, Facebook posts, local brokers and five different apps to solve what should be one simple problem.' },
];

const values = [
  { icon: '💸', title: 'Completely free', desc: 'Opartner is 100% free for every user — buyers, sellers, providers, and seekers alike. We are purely a connection medium.' },
  { icon: '🤝', title: 'Just a medium', desc: 'We do not charge for listings, leads, or connections. We simply bring people together so they can solve each other\'s problems.' },
  { icon: '🌏', title: 'Hyperlocal first', desc: 'Every result is location-aware. We surface what matters within your own neighbourhood, not city-wide noise.' },
  { icon: '🛡️', title: 'Safe & community-driven', desc: 'Verified accounts, controlled listings, and community-based interactions make Opartner a trustworthy local ecosystem.' },
];

const team = [
  { name: 'Opartner Team', role: 'Founders & Developers', avatar: 'OT', color: '#1A56DB' },
  { name: 'Support Desk', role: 'User Support', avatar: 'SD', color: '#059669' },
  { name: 'Community', role: 'Local Partners', avatar: 'CP', color: '#FF6B35' },
];

export default function AboutPage() {
  return (
    <main>
      {/* Hero */}
      <section className="page-hero about-hero">
        <div className="container">
          <AnimOnScroll animation="fadeUp">
            <div className="section-tag">About Opartner</div>
            <h1 className="about-hero__title">
              Built for the people <br />
              <span className="about-hero__accent">next to you</span>
            </h1>
            <p className="about-hero__sub">
              Opartner is a hyperlocal community platform that helps people discover, connect with, buy from, and sell to nearby individuals and service providers — all in one place, all for free.
            </p>
          </AnimOnScroll>
        </div>
      </section>

      {/* Story */}
      <section className="about-story">
        <div className="container about-story__grid">
          <AnimOnScroll animation="slideLeft">
            <div className="about-story__text">
              <div className="section-tag">Our Story</div>
              <h2>One platform instead of a hundred WhatsApp groups</h2>
              <p>
                In cities and towns across India, people struggle every day with the same challenges — finding a reliable home-cooked meal, sourcing drinking water, hunting for a PG, hiring a local electrician, or selling a second-hand phone.
              </p>
              <p>
                The solutions exist, but they're scattered. A WhatsApp group for food, a Facebook post for rentals, a broker for PGs, a neighbour's contact for plumbers. Everyone wastes time, and good providers miss potential customers.
              </p>
              <p>
                Opartner was built to solve this by creating a single local ecosystem — one app where every local need meets a local solution.
              </p>
            </div>
          </AnimOnScroll>
          <AnimOnScroll animation="slideRight" delay={0.1}>
            <div className="about-story__visual">
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=500&fit=crop"
                alt="Community"
                className="about-story__img"
              />
              <div className="about-story__badge">
                <span className="about-story__badge-icon">🇮🇳</span>
                <div>
                  <strong>Made in India</strong>
                  <span>for Indian communities</span>
                </div>
              </div>
            </div>
          </AnimOnScroll>
        </div>
      </section>

      {/* What we're solving */}
      <section className="about-problems">
        <div className="container">
          <AnimOnScroll>
            <div className="about-problems__header">
              <div className="section-tag">What We're Solving</div>
              <h2>Real problems people face every day</h2>
              <p>These are the exact frustrations Opartner was built to eliminate.</p>
            </div>
          </AnimOnScroll>
          <div className="about-problems__grid">
            {problems.map((p, i) => (
              <AnimOnScroll key={i} delay={i * 0.07}>
                <div className="about-problem-card card-3d">
                  <span className="about-problem-card__icon">{p.icon}</span>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
              </AnimOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Free forever */}
      <section className="about-free">
        <div className="container">
          <AnimOnScroll>
            <div className="about-free__card">
              <div className="about-free__icon">💸</div>
              <h2 className="about-free__title">We will never charge you. Not now, not ever.</h2>
              <p className="about-free__body">
                Opartner is purely a medium — a bridge that connects people who need something with people who can provide it. We do not charge users for browsing, listing, calling, or chatting. There are no subscription fees, no commission charges, no lead fees, and no hidden costs.
              </p>
              <p className="about-free__body">
                Our platform exists so that a family can find a nearby kitchen, a student can find a PG, a homeowner can hire a plumber, and a seller can find a buyer — all without paying a single rupee to us. The value is in the connection itself.
              </p>
              <div className="about-free__pills">
                {['No listing fees','No commissions','No subscription','No hidden charges','No lead costs','Always free'].map(t => (
                  <span key={t} className="about-free__pill">{t}</span>
                ))}
              </div>
            </div>
          </AnimOnScroll>
        </div>
      </section>

      {/* Values */}
      <section className="about-values">
        <div className="container">
          <AnimOnScroll>
            <div className="about-values__header">
              <div className="section-tag">Our Values</div>
              <h2>What Opartner stands for</h2>
            </div>
          </AnimOnScroll>
          <div className="about-values__grid">
            {values.map((v, i) => (
              <AnimOnScroll key={i} delay={i * 0.08}>
                <div className="about-value-card">
                  <span className="about-value-card__icon">{v.icon}</span>
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                </div>
              </AnimOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta">
        <div className="container about-cta__inner">
          <AnimOnScroll>
            <h2>Join your local community today</h2>
            <p>Download Opartner free and start discovering what's right around you.</p>
            <div className="about-cta__btns">
              <a href="https://play.google.com/store" target="_blank" rel="noreferrer" className="btn-primary">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M3.18 23.77A2 2 0 0 0 5 23l11-6.5-2.82-2.82-10 10.09zM21.34 10.42l-3-1.75-3.14 3.14 3.14 3.14 3.03-1.78a1.67 1.67 0 0 0-.03-2.75zM1.25 1.49A2 2 0 0 0 1 2.5v19a2 2 0 0 0 .25 1l.1.1 10.65-10.65v-.25L1.35 1.4z"/>
                </svg>
                Download on Play Store
              </a>
              <Link to="/contact" className="btn-outline">Contact Us →</Link>
            </div>
          </AnimOnScroll>
        </div>
      </section>
    </main>
  );
}

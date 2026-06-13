import React from 'react';
import { Link } from 'react-router-dom';
import PhoneSwiper from '../components/PhoneSwiper';
import AnimOnScroll from '../components/AnimOnScroll';
import './HomePage.css';

/* ─── Image pools ─── */
const heroImages = [
  { src: 'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=400&h=700&fit=crop', alt: 'Kitchen near you' },
  { src: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=700&fit=crop', alt: 'Rentals' },
  { src: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=400&h=700&fit=crop', alt: 'Marketplace' },
  { src: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=400&h=700&fit=crop', alt: 'Services' },
  { src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=700&fit=crop', alt: 'Food' },
  { src: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=400&h=700&fit=crop', alt: 'Water' },
];

const featureSections = [
  {
    tag: 'Kitchen Near You',
    title: 'Home-cooked food, tiffin & mess services near you',
    desc: 'Finding daily meals used to mean scrolling through dozens of WhatsApp groups. Opartner brings every nearby kitchen, tiffin service, and mess onto one clean screen — with menus, photos, and pricing visible before you even make a call.',
    bullets: [
      'Browse home kitchens & tiffin services',
      'Daily meal subscriptions & mess services',
      'View menus, photos & pricing upfront',
      'Call or chat with kitchen owners directly',
    ],
    color: '#FF6B35',
    bgColor: '#FFF0E8',
    images: [
      { src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400&h=700&fit=crop', alt: 'Meals' },
      { src: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=700&fit=crop', alt: 'Tiffin' },
      { src: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&h=700&fit=crop', alt: 'Home food' },
      { src: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400&h=700&fit=crop', alt: 'Food delivery' },
    ],
    phoneLeft: true,
  },
  {
    tag: 'Services Near You',
    title: 'Find trusted local professionals in minutes',
    desc: 'No more asking neighbours for plumber numbers or waiting for a call-back from random apps. Electricians, carpenters, painters, mechanics, tutors — discover verified local professionals by simply opening Opartner and browsing.',
    bullets: [
      'Electricians, plumbers, carpenters, painters',
      'Mechanics, tutors & technicians',
      'View profiles, work photos & expertise',
      'Direct contact — no middlemen',
    ],
    color: '#1A56DB',
    bgColor: '#EFF6FF',
    images: [
      { src: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=400&h=700&fit=crop', alt: 'Electrician' },
      { src: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=700&fit=crop', alt: 'Plumber' },
      { src: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=700&fit=crop', alt: 'Carpenter' },
      { src: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&h=700&fit=crop', alt: 'Painter' },
    ],
    phoneLeft: false,
  },
  {
    tag: 'Rentals',
    title: 'Rooms, PGs, flats & commercial spaces near you',
    desc: 'Brokers add cost. Opartner removes them. Property owners list their spaces with photos, rent details, and location. Seekers browse, shortlist, and contact landlords directly — no commission, no delays.',
    bullets: [
      'Rooms, PG accommodations & flats',
      'Houses & commercial spaces',
      'Photos, rent & location details',
      'Contact landlords directly',
    ],
    color: '#7C3AED',
    bgColor: '#F5F3FF',
    images: [
      { src: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=700&fit=crop', alt: 'Flat' },
      { src: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=700&fit=crop', alt: 'Room' },
      { src: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400&h=700&fit=crop', alt: 'PG' },
      { src: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=400&h=700&fit=crop', alt: 'Interior' },
    ],
    phoneLeft: true,
  },
  {
    tag: 'Marketplace',
    title: 'Buy and sell locally — new, used & refurbished',
    desc: 'A community-driven buy-and-sell platform for your neighbourhood. Post a phone, bike, laptop, or sofa in under a minute. Buyers browse, compare, and reach sellers directly with no platform fees involved.',
    bullets: [
      'Phones, laptops, furniture, bikes & more',
      'New, used & refurbished products',
      'Upload photos/videos with your listing',
      'Buyers contact sellers directly',
    ],
    color: '#059669',
    bgColor: '#ECFDF5',
    images: [
      { src: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=400&h=700&fit=crop', alt: 'Electronics' },
      { src: 'https://images.unsplash.com/photo-1591815302525-756a9bcc3425?w=400&h=700&fit=crop', alt: 'Phone' },
      { src: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=700&fit=crop', alt: 'Furniture' },
      { src: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=400&h=700&fit=crop', alt: 'Bike' },
    ],
    phoneLeft: false,
  },
  {
    tag: 'Water Suppliers',
    title: 'Find drinking water & RO suppliers in your area',
    desc: 'Running out of drinking water cans should never be stressful. Opartner shows every nearby water can supplier and RO provider with their details and contact information so you can get delivery sorted in minutes.',
    bullets: [
      'Water can & RO water providers nearby',
      'Drinking water delivery services',
      'Supplier profiles with contact info',
      'Quick call or chat to place orders',
    ],
    color: '#0891B2',
    bgColor: '#ECFEFF',
    images: [
      { src: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=400&h=700&fit=crop', alt: 'Water' },
      { src: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=400&h=700&fit=crop', alt: 'Water delivery' },
      { src: 'https://images.unsplash.com/photo-1527482937786-6608f6e14c15?w=400&h=700&fit=crop', alt: 'Pure water' },
      { src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=700&fit=crop', alt: 'Supply' },
    ],
    phoneLeft: true,
  },
  {
    tag: 'In-App Chat & Calls',
    title: 'Connect directly — no middlemen, no hassle',
    desc: 'Every interaction on Opartner is direct. Call kitchen owners, chat with landlords, negotiate with sellers, and coordinate service requests — all within the app with full conversation history and media sharing.',
    bullets: [
      'Direct phone calls to any provider',
      'In-app chat with conversation history',
      'Share photos & videos in chat',
      'Easy negotiation with sellers & landlords',
    ],
    color: '#DB2777',
    bgColor: '#FDF2F8',
    images: [
      { src: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&h=700&fit=crop', alt: 'Chat' },
      { src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=700&fit=crop', alt: 'Communication' },
      { src: 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?w=400&h=700&fit=crop', alt: 'Connect' },
      { src: 'https://images.unsplash.com/photo-1574169208507-84376144848b?w=400&h=700&fit=crop', alt: 'Call' },
    ],
    phoneLeft: false,
  },
];

const stats = [
  { value: '10K+', label: 'App Downloads' },
  { value: '6', label: 'Feature Categories' },
  { value: '100%', label: 'Free Forever' },
  { value: '24h', label: 'Support Response' },
];

export default function HomePage() {
  return (
    <main className="home">
      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero__bg-dots" />
        <div className="hero__blue-blob" />
        <div className="container hero__inner">
          {/* Left */}
          <AnimOnScroll animation="slideLeft">
            <div className="hero__content">
              <div className="section-tag">
                <span className="hero__live-dot" />
                Live on Google Play
              </div>
              <h1 className="hero__headline">
                Your local<br />
                <span className="hero__gradient-text">community</span><br />
                one app.
              </h1>
              <p className="hero__sub">
                Discover nearby kitchens, water suppliers, rentals, local service providers, and a marketplace for buying and selling — all connected through direct calls and in-app chat. Completely free for everyone.
              </p>
              <div className="hero__actions">
                <a
                  href="https://play.google.com/store"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary hero__play-btn"
                >
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.18 23.77A2 2 0 0 0 5 23l11-6.5-2.82-2.82-10 10.09zM21.34 10.42l-3-1.75-3.14 3.14 3.14 3.14 3.03-1.78a1.67 1.67 0 0 0-.03-2.75zM1.25 1.49A2 2 0 0 0 1 2.5v19a2 2 0 0 0 .25 1l.1.1 10.65-10.65v-.25L1.35 1.4z"/>
                  </svg>
                  Download on Play Store
                </a>
                <Link to="/features" className="btn-outline">Explore Features →</Link>
              </div>
              <div className="hero__stats">
                {stats.map(s => (
                  <div key={s.label} className="hero__stat">
                    <span className="hero__stat-value">{s.value}</span>
                    <span className="hero__stat-label">{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </AnimOnScroll>
          {/* Right — auto-swapping phone */}
          <AnimOnScroll animation="slideRight" delay={0.1}>
            <div className="hero__phone">
              <PhoneSwiper images={heroImages} interval={2600} />
            </div>
          </AnimOnScroll>
        </div>
      </section>

      {/* ── FEATURES — alternating layout ── */}
      {featureSections.map((feat, idx) => (
        <section
          key={idx}
          className="feat-section"
          style={{ background: idx % 2 === 0 ? 'white' : '#F8FAFC' }}
        >
          <div className="container feat-section__inner">
            {/* Phone column */}
            <AnimOnScroll
              animation={feat.phoneLeft ? 'slideLeft' : 'slideRight'}
              className={`feat-section__phone-col ${feat.phoneLeft ? 'order-first' : 'order-last'}`}
            >
              <div className="feat-section__phone-wrap" style={{ '--feat-color': feat.color, '--feat-bg': feat.bgColor }}>
                <div className="feat-section__phone-bg" />
                <PhoneSwiper images={feat.images} interval={3000 + idx * 200} />
              </div>
            </AnimOnScroll>

            {/* Text column */}
            <AnimOnScroll
              animation={feat.phoneLeft ? 'slideRight' : 'slideLeft'}
              delay={0.1}
              className="feat-section__text-col"
            >
              <div className="section-tag" style={{ background: feat.bgColor, color: feat.color, borderColor: feat.color + '30' }}>
                {feat.tag}
              </div>
              <h2 className="feat-section__title">{feat.title}</h2>
              <p className="feat-section__desc">{feat.desc}</p>
              <ul className="feat-section__bullets">
                {feat.bullets.map((b, i) => (
                  <li key={i} style={{ '--bc': feat.color }}>
                    <span className="feat-section__bullet-dot" style={{ background: feat.color }} />
                    {b}
                  </li>
                ))}
              </ul>
              <a
                href="https://play.google.com/store"
                target="_blank"
                rel="noreferrer"
                className="btn-primary feat-section__cta"
                style={{ background: feat.color, boxShadow: `0 4px 0 ${feat.color}88` }}
              >
                Try it free →
              </a>
            </AnimOnScroll>
          </div>
        </section>
      ))}

      {/* ── DOWNLOAD BANNER ── */}
      <section className="home-cta">
        <div className="home-cta__bg" />
        <div className="container home-cta__inner">
          <AnimOnScroll>
            <p className="home-cta__eyebrow">Available now on Android</p>
            <h2 className="home-cta__title">Ready to explore what's around you?</h2>
            <p className="home-cta__sub">Join thousands of locals on Opartner. Free to download, free to use — always.</p>
            <a href="https://play.google.com/store" target="_blank" rel="noreferrer" className="btn-primary home-cta__btn">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.18 23.77A2 2 0 0 0 5 23l11-6.5-2.82-2.82-10 10.09zM21.34 10.42l-3-1.75-3.14 3.14 3.14 3.14 3.03-1.78a1.67 1.67 0 0 0-.03-2.75zM1.25 1.49A2 2 0 0 0 1 2.5v19a2 2 0 0 0 .25 1l.1.1 10.65-10.65v-.25L1.35 1.4z"/>
              </svg>
              Download on Google Play
            </a>
            <p className="home-cta__fine">Free · Android · India</p>
          </AnimOnScroll>
        </div>
      </section>
    </main>
  );
}

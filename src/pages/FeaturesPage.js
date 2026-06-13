import React from 'react';
import AnimOnScroll from '../components/AnimOnScroll';
import './FeaturesPage.css';

const features = [
  { icon: '🍱', title: 'Kitchen Near You', color: '#FF6B35', bg: '#FFF0E8',
    points: ['Home-cooked food & tiffin services','Daily meal subscriptions','Mess services','Upload menus & photos','Share pricing','Receive inquiries directly'] },
  { icon: '💧', title: 'Water Suppliers', color: '#0891B2', bg: '#ECFEFF',
    points: ['Water can suppliers nearby','RO water providers','Drinking water delivery','Business profiles','Quick inquiry & contact'] },
  { icon: '🏠', title: 'Rentals', color: '#7C3AED', bg: '#F5F3FF',
    points: ['Rooms & PG accommodations','Flats & houses','Commercial spaces','Upload property photos','Add rent & location details','No broker needed'] },
  { icon: '🛒', title: 'Marketplace', color: '#059669', bg: '#ECFDF5',
    points: ['Buy & sell new/used/refurbished','Phones, laptops, furniture, bikes','Upload photos & videos','List in under a minute','Buyers contact you directly','Zero platform fees'] },
  { icon: '🔧', title: 'Services Near You', color: '#1A56DB', bg: '#EFF6FF',
    points: ['Electricians & plumbers','Carpenters & painters','Mechanics & technicians','Tutors & other professionals','Work photos & profiles','Direct contact'] },
  { icon: '📞', title: 'Direct Calls', color: '#DB2777', bg: '#FDF2F8',
    points: ['Call kitchen owners','Call landlords','Call water suppliers','Call service providers','Call product sellers','No routing or delay'] },
  { icon: '💬', title: 'In-App Chat', color: '#D97706', bg: '#FFFBEB',
    points: ['Chat with any provider','Conversation history','Easy negotiation','Delivery coordination','Service request tracking','Share images in chat'] },
  { icon: '📸', title: 'Media Sharing', color: '#6D28D9', bg: '#F5F3FF',
    points: ['Upload product images','Share listing videos','Kitchen profile photos','Service portfolio photos','Property photos','High-quality previews'] },
];

export default function FeaturesPage() {
  return (
    <main>
      <section className="page-hero" style={{ textAlign: 'center' }}>
        <div className="container">
          <AnimOnScroll>
            <div className="section-tag">All Features</div>
            <h1 className="features-hero__title">Everything you need, locally</h1>
            <p className="features-hero__sub">
              Eight powerful features that together form your complete hyperlocal community platform.
            </p>
          </AnimOnScroll>
        </div>
      </section>

      <section className="features-grid-section">
        <div className="container">
          <div className="features-grid">
            {features.map((f, i) => (
              <AnimOnScroll key={i} delay={i * 0.06}>
                <div className="feat-card card-3d" style={{ '--fc': f.color, '--fb': f.bg }}>
                  <div className="feat-card__icon-wrap">
                    <span>{f.icon}</span>
                  </div>
                  <h3 className="feat-card__title">{f.title}</h3>
                  <ul className="feat-card__list">
                    {f.points.map((p, j) => (
                      <li key={j}>
                        <span className="feat-card__check">✓</span>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </AnimOnScroll>
            ))}
          </div>
        </div>
      </section>

      <section className="features-cta">
        <div className="container" style={{ textAlign: 'center' }}>
          <AnimOnScroll>
            <h2>All features. Zero cost.</h2>
            <p>Download Opartner and use every feature for free, forever.</p>
            <a href="https://play.google.com/store" target="_blank" rel="noreferrer" className="btn-primary" style={{ marginTop: 24, display: 'inline-flex' }}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.18 23.77A2 2 0 0 0 5 23l11-6.5-2.82-2.82-10 10.09zM21.34 10.42l-3-1.75-3.14 3.14 3.14 3.14 3.03-1.78a1.67 1.67 0 0 0-.03-2.75zM1.25 1.49A2 2 0 0 0 1 2.5v19a2 2 0 0 0 .25 1l.1.1 10.65-10.65v-.25L1.35 1.4z"/>
              </svg>
              Download Free on Play Store
            </a>
          </AnimOnScroll>
        </div>
      </section>
    </main>
  );
}

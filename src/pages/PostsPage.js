import React, { useState } from 'react';
import AnimOnScroll from '../components/AnimOnScroll';
import './PostsPage.css';

const posts = [
  { type: 'video', id: 'dQw4w9WgXcQ', thumb: 'https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg', title: 'How Opartner connects your local community', desc: 'See how people around India are discovering kitchens, rentals and services using Opartner.', tag: 'Featured', date: 'Jun 2025' },
  { type: 'video', id: 'jNQXAC9IVRw', thumb: 'https://img.youtube.com/vi/jNQXAC9IVRw/hqdefault.jpg', title: 'Find home-cooked meals near you — Kitchen feature', desc: 'A walkthrough of how the Kitchen Near You feature works for meal seekers and kitchen owners.', tag: 'Kitchen', date: 'May 2025' },
  { type: 'image', src: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=700&h=420&fit=crop', title: 'Explore local kitchens around your area', desc: 'Hundreds of home kitchens and tiffin services are now listed on Opartner across Indian cities.', tag: 'Food', date: 'May 2025' },
  { type: 'image', src: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=700&h=420&fit=crop', title: 'Finding your next rental just got simpler', desc: 'Browse rooms, PGs and flats near you with photos, rent details and direct landlord contact.', tag: 'Rental', date: 'Apr 2025' },
  { type: 'video', id: 'M7lc1UVf-VE', thumb: 'https://img.youtube.com/vi/M7lc1UVf-VE/hqdefault.jpg', title: 'Local marketplace — buy and sell with your neighbours', desc: 'See how users are listing and buying products locally without platform fees.', tag: 'Marketplace', date: 'Apr 2025' },
  { type: 'image', src: 'https://images.unsplash.com/photo-1621905251918-48416bd8575a?w=700&h=420&fit=crop', title: 'Hire local service providers in minutes', desc: 'Electricians, plumbers, carpenters — find trusted professionals through Opartner.', tag: 'Services', date: 'Mar 2025' },
  { type: 'video', id: 'YkgkThdzX-8', thumb: 'https://img.youtube.com/vi/YkgkThdzX-8/hqdefault.jpg', title: 'Opartner is now live on Google Play', desc: 'The official launch announcement — download Opartner and start exploring your local community.', tag: 'Announcement', date: 'Mar 2025' },
  { type: 'image', src: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=700&h=420&fit=crop', title: 'Water suppliers near you — never run dry again', desc: 'Find reliable water can and RO suppliers in your neighbourhood through Opartner.', tag: 'Water', date: 'Feb 2025' },
  { type: 'image', src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=700&h=420&fit=crop', title: 'Building stronger local communities together', desc: 'How Opartner is helping neighbourhoods across India stay connected and self-sufficient.', tag: 'Community', date: 'Jan 2025' },
];

const tagColors = {
  Featured: '#1A56DB', Kitchen: '#FF6B35', Food: '#FF6B35', Rental: '#7C3AED',
  Marketplace: '#059669', Services: '#1A56DB', Announcement: '#DB2777',
  Water: '#0891B2', Community: '#D97706',
};

export default function PostsPage() {
  const [playing, setPlaying] = useState(null);
  const [filter, setFilter] = useState('All');
  const tags = ['All', ...Array.from(new Set(posts.map(p => p.tag)))];

  const filtered = filter === 'All' ? posts : posts.filter(p => p.tag === filter);

  return (
    <main>
      <section className="page-hero" style={{ textAlign: 'center' }}>
        <div className="container">
          <AnimOnScroll>
            <div className="section-tag">Posts & Media</div>
            <h1 className="posts-hero__title">Latest from Opartner</h1>
            <p className="posts-hero__sub">Videos, updates and community stories.</p>
          </AnimOnScroll>
          <AnimOnScroll delay={0.1}>
            <div className="posts-filters">
              {tags.map(t => (
                <button
                  key={t}
                  className={`posts-filter-btn ${filter === t ? 'active' : ''}`}
                  onClick={() => { setFilter(t); setPlaying(null); }}
                >
                  {t}
                </button>
              ))}
            </div>
          </AnimOnScroll>
        </div>
      </section>

      <section className="posts-section">
        <div className="container">
          <div className="posts-grid">
            {filtered.map((p, i) => {
              const tc = tagColors[p.tag] || '#1A56DB';
              return (
                <AnimOnScroll key={i} delay={(i % 3) * 0.07}>
                  <div className="post-card card-3d">
                    <div className="post-card__media" onClick={() => p.type === 'video' && setPlaying(playing === i ? null : i)}>
                      {p.type === 'video' && playing === i ? (
                        <iframe
                          src={`https://www.youtube.com/embed/${p.id}?autoplay=1`}
                          title={p.title}
                          frameBorder="0"
                          allow="autoplay; encrypted-media"
                          allowFullScreen
                          className="post-card__iframe"
                        />
                      ) : (
                        <>
                          <img src={p.type === 'video' ? p.thumb : p.src} alt={p.title} className="post-card__img" />
                          {p.type === 'video' && (
                            <div className="post-card__play-overlay">
                              <div className="post-card__play-btn">
                                <svg viewBox="0 0 24 24" fill="white" width="22" height="22">
                                  <path d="M8 5v14l11-7z"/>
                                </svg>
                              </div>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                    <div className="post-card__body">
                      <div className="post-card__meta">
                        <span className="post-card__tag" style={{ background: tc + '18', color: tc, border: `1px solid ${tc}30` }}>{p.tag}</span>
                        <span className="post-card__date">{p.date}</span>
                      </div>
                      <h3 className="post-card__title">{p.title}</h3>
                      <p className="post-card__desc">{p.desc}</p>
                    </div>
                  </div>
                </AnimOnScroll>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}

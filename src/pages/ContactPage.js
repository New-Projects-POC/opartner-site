import React, { useState } from 'react';
import AnimOnScroll from '../components/AnimOnScroll';
import './ContactPage.css';

const contactInfo = [
  { icon: '📧', label: 'User Support', value: 'support@opartner.app', href: 'mailto:support@opartner.app' },
  { icon: '📩', label: 'General Contact', value: 'hello@opartner.app', href: 'mailto:hello@opartner.app' },
  { icon: '📍', label: 'Location', value: 'India 🇮🇳', href: null },
  { icon: '⏰', label: 'Response Time', value: 'Within 24 hours', href: null },
];

const socials = [
  { name: 'YouTube', icon: '▶', url: 'https://youtube.com', color: '#FF0000' },
  { name: 'Instagram', icon: '◈', url: 'https://instagram.com', color: '#E1306C' },
  { name: 'Facebook', icon: 'f', url: 'https://facebook.com', color: '#1877F2' },
  { name: 'Twitter / X', icon: 'X', url: 'https://x.com', color: '#0F172A' },
  { name: 'LinkedIn', icon: 'in', url: 'https://linkedin.com', color: '#0077B5' },
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', msg: '' });
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.msg.trim()) e.msg = 'Message is required';
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setSent(true);
    setForm({ name: '', email: '', subject: '', msg: '' });
    setErrors({});
  };

  return (
    <main>
      <section className="page-hero" style={{ textAlign: 'center' }}>
        <div className="container">
          <AnimOnScroll>
            <div className="section-tag">Get in Touch</div>
            <h1 className="contact-hero__title">We'd love to hear from you</h1>
            <p className="contact-hero__sub">Questions, feedback, or just want to say hi — we're here.</p>
          </AnimOnScroll>
        </div>
      </section>

      <section className="contact-section">
        <div className="container contact-section__grid">
          {/* Left */}
          <AnimOnScroll animation="slideLeft">
            <div className="contact-info-panel">
              <h2>Contact information</h2>
              <p>Reach out to our team and we'll get back to you within 24 hours.</p>

              <div className="contact-info-list">
                {contactInfo.map((c, i) => (
                  <div key={i} className="contact-info-item">
                    <span className="contact-info-item__icon">{c.icon}</span>
                    <div>
                      <span className="contact-info-item__label">{c.label}</span>
                      {c.href
                        ? <a href={c.href} className="contact-info-item__value link">{c.value}</a>
                        : <span className="contact-info-item__value">{c.value}</span>
                      }
                    </div>
                  </div>
                ))}
              </div>

              <div className="contact-social-block">
                <p className="contact-social-block__label">Follow us</p>
                <div className="contact-social-btns">
                  {socials.map(s => (
                    <a key={s.name} href={s.url} target="_blank" rel="noreferrer" className="contact-social-btn" title={s.name} style={{ '--sc': s.color }}>
                      <span>{s.icon}</span>
                      <span className="contact-social-btn__name">{s.name}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="contact-app-box">
                <div className="contact-app-box__text">
                  <strong>Download Opartner</strong>
                  <span>Free on Android</span>
                </div>
                <a href="https://play.google.com/store" target="_blank" rel="noreferrer" className="btn-primary" style={{ padding: '10px 20px', fontSize: 14 }}>
                  Play Store ↗
                </a>
              </div>
            </div>
          </AnimOnScroll>

          {/* Right — form */}
          <AnimOnScroll animation="slideRight" delay={0.1}>
            <div className="contact-form-panel">
              {sent ? (
                <div className="contact-success">
                  <div className="contact-success__icon">✅</div>
                  <h3>Message sent!</h3>
                  <p>Thanks for reaching out. We'll respond within 24 hours at your email address.</p>
                  <button className="btn-primary" onClick={() => setSent(false)} style={{ marginTop: 20 }}>
                    Send another message
                  </button>
                </div>
              ) : (
                <>
                  <h2>Send a message</h2>
                  <form onSubmit={handleSubmit} noValidate>
                    <div className="form-row">
                      <div className="form-group">
                        <label>Your name *</label>
                        <input
                          type="text"
                          placeholder="Full name"
                          value={form.name}
                          onChange={e => setForm(p => ({...p, name: e.target.value}))}
                          className={errors.name ? 'error' : ''}
                        />
                        {errors.name && <span className="form-error">{errors.name}</span>}
                      </div>
                      <div className="form-group">
                        <label>Email address *</label>
                        <input
                          type="email"
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={e => setForm(p => ({...p, email: e.target.value}))}
                          className={errors.email ? 'error' : ''}
                        />
                        {errors.email && <span className="form-error">{errors.email}</span>}
                      </div>
                    </div>
                    <div className="form-group">
                      <label>Subject</label>
                      <input
                        type="text"
                        placeholder="What's this about?"
                        value={form.subject}
                        onChange={e => setForm(p => ({...p, subject: e.target.value}))}
                      />
                    </div>
                    <div className="form-group">
                      <label>Message *</label>
                      <textarea
                        rows={5}
                        placeholder="Tell us how we can help..."
                        value={form.msg}
                        onChange={e => setForm(p => ({...p, msg: e.target.value}))}
                        className={errors.msg ? 'error' : ''}
                      />
                      {errors.msg && <span className="form-error">{errors.msg}</span>}
                    </div>
                    <button type="submit" className="btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px', fontSize: 16 }}>
                      Send Message →
                    </button>
                  </form>
                </>
              )}
            </div>
          </AnimOnScroll>
        </div>
      </section>
    </main>
  );
}

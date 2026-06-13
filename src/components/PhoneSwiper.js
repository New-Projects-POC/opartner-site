import React, { useState, useEffect } from 'react';
import './PhoneSwiper.css';

export default function PhoneSwiper({ images, interval = 2800 }) {
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTransitioning(true);
      setTimeout(() => {
        setCurrent(c => (c + 1) % images.length);
        setTransitioning(false);
      }, 400);
    }, interval);
    return () => clearInterval(timer);
  }, [images.length, interval]);

  return (
    <div className="phone-swiper float">
      {/* Phone shell */}
      <div className="phone-swiper__shell">
        <div className="phone-swiper__notch">
          <span className="phone-swiper__speaker" />
        </div>
        <div className="phone-swiper__screen">
          {images.map((img, i) => (
            <img
              key={i}
              src={img.src}
              alt={img.alt || `Screen ${i + 1}`}
              className={`phone-swiper__img ${i === current ? 'active' : ''} ${transitioning && i === current ? 'out' : ''}`}
            />
          ))}
          {/* Status bar */}
          <div className="phone-swiper__status">
            <span>9:41</span>
            <div className="phone-swiper__icons">
              <span>●●●</span>
            </div>
          </div>
        </div>
        <div className="phone-swiper__homearea">
          <span className="phone-swiper__home-pill" />
        </div>
      </div>
      {/* Dots */}
      <div className="phone-swiper__dots">
        {images.map((_, i) => (
          <button
            key={i}
            className={`phone-swiper__dot ${i === current ? 'active' : ''}`}
            onClick={() => setCurrent(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

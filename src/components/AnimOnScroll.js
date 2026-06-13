import React, { useEffect, useRef, useState } from 'react';

export default function AnimOnScroll({ children, animation = 'fadeUp', delay = 0, threshold = 0.12, style = {}, className = '' }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);

  const animMap = {
    fadeUp: 'anim-fade-up',
    slideLeft: 'anim-slide-left',
    slideRight: 'anim-slide-right',
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: visible ? undefined : 0,
        animationName: visible ? undefined : 'none',
        animationDelay: `${delay}s`,
        ...( visible ? {} : {} ),
        ...style,
      }}
    >
      <div
        className={visible ? animMap[animation] : ''}
        style={{ animationDelay: `${delay}s`, animationFillMode: 'both' }}
      >
        {children}
      </div>
    </div>
  );
}

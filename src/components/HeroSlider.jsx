import { useState, useEffect } from 'react';
import './HeroSlider.css';

const slides = [
  {
    id: 1,
    img: 'https://cdn.shopify.com/s/files/1/0620/1629/1045/collections/Hydra-Glow-Moisturizer-Collection-Banner-1920x720.jpg?v=1766408608',
    badge: 'NEW LAUNCH',
    title: 'Hydra Glow\nCollection',
    subtitle: 'SPF 50+ Sunscreen • Vitamin C Serum • Hydrating Mist',
    cta: 'SHOP NOW >>',
    tag: 'FLAT 30% OFF',
    accent: '#00728c',
    pill: '#fecd1a',
  },
  {
    id: 2,
    img: 'https://cdn.shopify.com/s/files/1/0620/1629/1045/collections/3BestsellersFreeOnOrderAbove699__CollectionBanner.jpg?v=1741330635',
    badge: 'BESTSELLER',
    title: 'Bestsellers\nOn Us',
    subtitle: '3 Bestsellers FREE on orders above ₹699',
    cta: 'SHOP NOW >>',
    tag: 'BUY 2 GET 1 FREE',
    accent: '#c2185b',
    pill: '#fecd1a',
  },
  {
    id: 3,
    img: 'https://cdn.shopify.com/s/files/1/0620/1629/1045/collections/Flash-Sale-Collection-Banner-1920x720.jpg?v=1724490378',
    badge: 'FLASH SALE',
    title: 'Flash Sale\nIs Live!',
    subtitle: 'Cruelty-free • Dermatologist Tested • No Harmful Chemicals',
    cta: 'SHOP NOW >>',
    tag: 'UPTO 40% OFF',
    accent: '#e53935',
    pill: '#fecd1a',
  },
];

export default function HeroSlider({ setActivePage }) {
  const [current, setCurrent] = useState(0);
  const [animating, setAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => goTo((current + 1) % slides.length), 4500);
    return () => clearInterval(timer);
  }, [current]);

  const goTo = (idx) => {
    if (animating) return;
    setAnimating(true);
    setCurrent(idx);
    setTimeout(() => setAnimating(false), 600);
  };

  const s = slides[current];

  return (
    <div className="hero" style={{ background: '#e8f4f8' }}>
      {/* Full-bleed banner image */}
      <img
        key={s.id}
        src={s.img}
        alt={s.title}
        className={`hero__banner-img ${animating ? 'hero__banner-img--fade' : ''}`}
      />
      {/* Scrim overlay for text readability */}
      <div className="hero__scrim" />

      <div className={`hero__content ${animating ? 'hero__content--fade' : ''}`}>
        <div className="hero__left">
          <span className="hero__badge" style={{ background: s.accent, color: '#fff' }}>{s.badge}</span>
          <h1 className="hero__title" style={{ color: '#fff' }}>{s.title}</h1>
          <p className="hero__subtitle" style={{ color: 'rgba(255,255,255,0.9)' }}>{s.subtitle}</p>
          <div className="hero__cta-row">
            <button className="hero__cta" onClick={() => setActivePage('best-sellers')}
              style={{ background: s.pill, color: '#111' }}>
              {s.cta}
            </button>
            <span className="hero__tag" style={{ color: '#fecd1a' }}>🎉 {s.tag}</span>
          </div>
        </div>
      </div>

      {/* Dots */}
      <div className="hero__dots">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`hero__dot ${i === current ? 'hero__dot--active' : ''}`}
            onClick={() => goTo(i)}
            aria-label={`Slide ${i + 1}`}
          />
        ))}
      </div>

      {/* Arrows */}
      <button className="hero__arrow hero__arrow--left" onClick={() => goTo((current - 1 + slides.length) % slides.length)}>‹</button>
      <button className="hero__arrow hero__arrow--right" onClick={() => goTo((current + 1) % slides.length)}>›</button>
    </div>
  );
}

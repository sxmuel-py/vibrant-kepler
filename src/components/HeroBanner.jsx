import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    id: 1,
    label: 'New Arrivals 2025',
    title: 'Premium Wall-Hung Toilets & Concealed Systems',
    sub: 'European engineering meets Nigerian style. Shop the latest rimless WC collection.',
    cta: 'Browse Toilets',
    link: '/?cat=toilets',
    image: '/products/toilet-wallhung.jpg',
  },
  {
    id: 2,
    label: 'Up to 20% Off',
    title: 'Rainfall Shower Systems & Thermostatic Valves',
    sub: 'Transform your bathroom. Premium concealed shower sets now with complimentary installation guides.',
    cta: 'Shop Showers',
    link: '/?cat=showers',
    image: '/products/shower-system.jpg',
  },
  {
    id: 3,
    label: 'Best Sellers',
    title: 'Matte Black & Brushed Brass Faucet Collection',
    sub: 'Solid brass construction. PVD-coated finishes that last a lifetime. Request a quote today.',
    cta: 'View Faucets',
    link: '/?cat=faucets',
    image: '/products/faucet-brushedbrass.jpg',
  },
];

const HeroBanner = () => {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef(null);

  const goTo = (idx) => {
    setCurrent((idx + slides.length) % slides.length);
  };

  const resetTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => setCurrent(c => (c + 1) % slides.length), 5000);
  };

  useEffect(() => {
    resetTimer();
    return () => clearInterval(timerRef.current);
  }, []);

  const handleNav = (dir) => { goTo(current + dir); resetTimer(); };
  const handleDot = (i) => { goTo(i); resetTimer(); };

  return (
    <div className="hero-banner">
      {slides.map((slide, i) => (
        <div key={slide.id} className={`hero-slide ${i === current ? 'active' : ''}`}>
          <img src={slide.image} alt={slide.title} className="hero-slide-img" />
          <div className="hero-slide-overlay" />
          <div className="hero-slide-content">
            <p className="hero-label">{slide.label}</p>
            <h2 className="hero-title">{slide.title}</h2>
            <p className="hero-sub">{slide.sub}</p>
            <Link to={slide.link} className="hero-cta">
              {slide.cta} <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      ))}

      {/* Arrows */}
      <button className="hero-arrow hero-arrow-prev" onClick={() => handleNav(-1)} aria-label="Previous slide">
        <ChevronLeft size={16} />
      </button>
      <button className="hero-arrow hero-arrow-next" onClick={() => handleNav(1)} aria-label="Next slide">
        <ChevronRight size={16} />
      </button>

      {/* Dots */}
      <div className="hero-controls">
        {slides.map((_, i) => (
          <button
            key={i}
            className={`hero-dot ${i === current ? 'active' : ''}`}
            onClick={() => handleDot(i)}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroBanner;

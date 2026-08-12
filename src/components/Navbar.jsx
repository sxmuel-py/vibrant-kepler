import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, PhoneCall, FileText, BookMarked, Menu, X, MapPin, Clock } from 'lucide-react';

const Navbar = ({ searchQuery, onSearchChange }) => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header>
      {/* ── Top Utility Bar ── */}
      <div className="topbar">
        <div className="topbar-inner">
          <div className="topbar-left">
            <span className="topbar-item">
              <MapPin size={11} />
              Lagos Island & Ikeja, Lagos
            </span>
            <span className="topbar-divider" />
            <span className="topbar-item">
              <PhoneCall size={11} />
              +234 909 158 3533
            </span>
            <span className="topbar-divider" />
            <span className="topbar-item">
              <Clock size={11} />
              Mon – Sat: 8:00am – 6:00pm
            </span>
          </div>
          <div className="topbar-right">
            <a
              href="https://wa.me/2349091583533"
              target="_blank"
              rel="noreferrer"
              className="topbar-link wa-link"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 00-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.487"/>
              </svg>
              WhatsApp: +234 909 158 3533
            </a>
            <span className="topbar-divider" />
            <a href="#" className="topbar-link">Track Order</a>
          </div>
        </div>
      </div>

      {/* ── Main Navigation ── */}
      <nav className="mainnav">
        <div className="mainnav-inner">
          {/* Logo */}
          <Link to="/" className="nav-logo">
            <div className="logo-mark">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 3C12 3 6 8 6 13a6 6 0 0012 0c0-5-6-10-6-10z" fill="white" opacity="0.9"/>
                <rect x="8" y="20" width="8" height="2" rx="1" fill="white" opacity="0.5"/>
              </svg>
            </div>
            <div className="logo-wordmark">
              <span className="logo-wordmark-top">AQUA SANITARY</span>
              <span className="logo-wordmark-sub">Premium Sanitaryware</span>
            </div>
          </Link>

          {/* Search */}
          <div className="nav-search-wrap">
            <Search size={16} className="nav-search-icon" />
            <input
              type="text"
              className="nav-search-input"
              placeholder="Search by product name, SKU, or category..."
              value={searchQuery}
              onChange={e => onSearchChange(e.target.value)}
            />
          </div>

          {/* Actions */}
          <div className="nav-actions">
            <a
              href="https://wa.me/2349091583533"
              target="_blank"
              rel="noreferrer"
              className="nav-action-btn nav-btn-primary"
            >
              <FileText size={15} />
              Request Quote
            </a>
            <button className="nav-action-btn nav-btn-ghost">
              <BookMarked size={15} />
              Saved
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;

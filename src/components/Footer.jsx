import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Footer = () => (
  <footer className="footer">
    <div className="footer-inner">
      <div>
        <div className="footer-brand-name">AQUA SANITARY WARES</div>
        <p className="footer-brand-desc">
          Nigeria's leading supplier of premium sanitaryware, bathroom fixtures, and plumbing materials. 
          Serving contractors, developers, and homeowners since 2008.
        </p>
      </div>

      <div>
        <p className="footer-heading">Quick Links</p>
        <div className="footer-links">
          <Link to="/" className="footer-link">Home</Link>
          <Link to="/?cat=toilets" className="footer-link">Toilets & WCs</Link>
          <Link to="/?cat=faucets" className="footer-link">Faucets & Mixers</Link>
          <Link to="/?cat=showers" className="footer-link">Shower Systems</Link>
          <Link to="/?cat=bathtubs" className="footer-link">Bathtubs</Link>
        </div>
      </div>

      <div>
        <p className="footer-heading">Information</p>
        <div className="footer-links">
          <a href="#" className="footer-link">About Us</a>
          <a href="#" className="footer-link">Delivery Policy</a>
          <a href="#" className="footer-link">Returns & Warranty</a>
          <a href="#" className="footer-link">Installation Guides</a>
          <a href="https://wa.me/2349091583533" target="_blank" rel="noreferrer" className="footer-link">WhatsApp Us</a>
        </div>
      </div>

      <div>
        <p className="footer-heading">Contact</p>
        <div className="footer-contact-item">
          <MapPin size={14} />
          123 Broad Street, Lagos Island, Lagos State
        </div>
        <div className="footer-contact-item">
          <Phone size={14} />
          +234 909 158 3533
        </div>
        <div className="footer-contact-item">
          <Mail size={14} />
          info@aquasanitary.com.ng
        </div>
        <div className="footer-contact-item">
          <Clock size={14} />
          Mon – Sat: 8:00am – 6:00pm
        </div>
      </div>
    </div>

    <div className="footer-bottom">
      <span className="footer-copy">&copy; {new Date().getFullYear()} Aqua Sanitary Wares Ltd. All rights reserved.</span>
      <span className="footer-copy">Registered in Nigeria</span>
    </div>
  </footer>
);

export default Footer;

import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Earth & Easel</h3>
            <p>
              A sanctuary for one-of-a-kind, nature-inspired art and bespoke homeware. 
              Each piece tells a story of sustainability and beauty.
            </p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#gallery">Gallery</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Connect</h4>
            <div className="social-links">
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">📷</a>
              <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">📘</a>
              <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" aria-label="Pinterest">📌</a>
              <a href="mailto:hello@earthandeasel.com" aria-label="Email">✉️</a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Newsletter</h4>
            <p>Stay updated with our latest creations and studio stories.</p>
            <div className="newsletter-form">
              <input type="email" placeholder="Your email address" />
              <button type="submit" className="btn">Subscribe</button>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2025 Earth & Easel. All rights reserved.</p>
          <p>Handcrafted with love and respect for our planet.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

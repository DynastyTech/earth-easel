import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-background">
        <div className="hero-overlay"></div>
      </div>
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title fade-in">
            Earth & Easel
          </h1>
          <p className="hero-subtitle fade-in">
            A sanctuary for one-of-a-kind, nature-inspired art and bespoke homeware
          </p>
          <p className="hero-description fade-in">
            Each creation is crafted to be more than a possession; it is a story, 
            an heirloom, a conversation between nature and the human hand.
          </p>
          <div className="hero-buttons fade-in">
            <a href="#gallery" className="btn">Explore Our Collection</a>
            <a href="#about" className="btn btn-secondary">Learn More</a>
          </div>
        </div>
      </div>
      <div className="scroll-indicator">
        <div className="scroll-arrow"></div>
      </div>
    </section>
  );
};

export default Hero;


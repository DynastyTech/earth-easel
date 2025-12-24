import React from 'react';
import './About.css';

const About = () => {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="section-title fade-in">Our Story</h2>
            <p className="about-description fade-in">
              Earth and Easel began as a personal devotion to both beauty and sustainability, 
              a commitment to proving that true luxury is not mass-produced, but mindfully made.
            </p>
            <p className="about-description fade-in">
              Each piece invites you to bring a fragment of the earth's poetry into your home, 
              knowing it is yours alone in all the world.
            </p>
            <div className="about-features fade-in">
              <div className="feature">
                <div className="feature-icon">🌿</div>
                <h3>Nature-Inspired</h3>
                <p>Every creation draws from the earth's natural beauty and organic forms</p>
              </div>
              <div className="feature">
                <div className="feature-icon">♻️</div>
                <h3>Sustainable</h3>
                <p>Reclaimed and recycled materials give new life to forgotten elements</p>
              </div>
              <div className="feature">
                <div className="feature-icon">🎨</div>
                <h3>One-of-a-Kind</h3>
                <p>No piece is ever duplicated - each work carries its own unique narrative</p>
              </div>
            </div>
          </div>
          <div className="about-image fade-in">
            <img 
              src="https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
              alt="Artisan workshop with natural materials"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;


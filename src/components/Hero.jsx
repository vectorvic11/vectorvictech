import React from 'react';
import './Hero.css';

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-container">

        {/* Huge Brand Header */}
        <h1 className="hero-display-name">VectorVic Tech</h1>

        {/* Studio Positioning Title */}
        <h2 className="hero-job-title">
          High-Performance Web &amp; App Studio{' '}
          <span className="gold-accent">&amp; Local SEO Experts</span>
        </h2>

        {/* Subtitle / Value Proposition */}
        <p className="hero-description">
          We build ultra-fast websites, custom web &amp; mobile apps, and Local
          SEO systems that help businesses across the US, UK, and worldwide rank
          on Google and turn visitors into paying customers.
        </p>

        {/* Action Buttons */}
        <div className="hero-action-group">
          <a href="#projects" className="btn-pill btn-white">
            View Our Work <span className="arrow">→</span>
          </a>
          <a href="#pricing" className="btn-pill btn-outline">
            View Pricing
          </a>
        </div>

        {/* Bottom Scroll Text */}
        <div className="scroll-hint">
          SCROLL
        </div>

      </div>
    </section>
  );
}
import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        
        {/* Left Side Typography & CTAs */}
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="bold">Elevating Brands</span> <span className="light">Through</span><br/>
            <span className="light">Creative</span> <span className="bold">Strategy</span> <span className="light">&amp;</span><br/>
            <span className="light">Conversion-Focused</span> <span className="bold">Marketing</span>
          </h1>
          <p className="hero-subtext">
            As your creative partner, we're your all-in-one destination for creative services—here to grow your business, solve challenges, and elevate your brand with lasting impact.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary">Book a Demo</button>
            <button className="btn btn-secondary">Pricing</button>
          </div>
        </div>

        {/* Right Side Floating Cards */}
        <div className="hero-cards">
          <div className="card-column column-down">
            <div className="card card-1">
              <h3>Mobile Apps</h3>
            </div>
            <div className="card card-3">
              <h3>Web Design</h3>
            </div>
            {/* Duplicates for infinite scroll */}
            <div className="card card-1">
              <h3>Mobile Apps</h3>
            </div>
            <div className="card card-3">
              <h3>Web Design</h3>
            </div>
            {/* Extra duplicates to prevent voids during offset animation */}
            <div className="card card-1">
              <h3>Mobile Apps</h3>
            </div>
            <div className="card card-3">
              <h3>Web Design</h3>
            </div>
          </div>
          
          <div className="card-column column-up">
            <div className="card card-2">
              <h3>Branding</h3>
            </div>
            <div className="card card-4">
              <h3>AI Strategy</h3>
            </div>
            {/* Duplicates for infinite scroll */}
            <div className="card card-2">
              <h3>Branding</h3>
            </div>
            <div className="card card-4">
              <h3>AI Strategy</h3>
            </div>
            {/* Extra duplicates to prevent voids during offset animation */}
            <div className="card card-2">
              <h3>Branding</h3>
            </div>
            <div className="card card-4">
              <h3>AI Strategy</h3>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;

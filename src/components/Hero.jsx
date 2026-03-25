import React from 'react';
import './Hero.css';
import heroLogo from '../assets/planet.jpg';
import globeImage from '../assets/worldimg.jpg';

function Hero() {
  return (
    <header className="hero-section">
      {/* 1. Logo stays at the very top, full width */}
      <nav className="navbar">
        <img src={heroLogo} alt="Planet Data Logo" className="logo-img" />
      </nav>

      {/* 2. This container holds the TWO COLUMNS */}
      <div className="hero-columns">
        
        {/* LEFT COLUMN: Text & Buttons */}
        <div className="hero-left">
          <h1>Explore Our Solar System Through Data</h1>
          <p>
            Understand the planets not just by name, but by measurable facts. 
            From size and mass to gravity and density, this page breaks down 
            the solar system in a clear, data-driven way.
          </p>
          <div className="button-group">
            <button className="btn-primary">Explore the Data</button>
            <button className="btn-outline">Contact Us</button>
          </div>
        </div>

        {/* RIGHT COLUMN: Just the Earth */}
        <div className="hero-right">
          <img src={globeImage} alt="Earth" className="globe-pic" />
        </div>

      </div>
    </header>
  );
}

export default Hero;
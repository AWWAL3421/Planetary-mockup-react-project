import React from 'react';
import './Footer.css';

function Footer() {
  return (
    <footer className="main-footer">
      <div className="footer-container">
        {/* Brand Section */}
        <div className="footer-brand">
          <h3>Planetary<span>Explorer</span></h3>
          <p>Providing accurate astronomical data and visual explorations of our solar system since 2026.</p>
        </div>

        {/* Links Section */}
        <div className="footer-links">
          <div className="link-column">
            <h4>Navigation</h4>
            <ul>
              <li><a href="#hero">Home</a></li>
              <li><a href="#planet-gallery">Gallery</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="link-column">
            <h4>Resources</h4>
            <ul>
              <li><a href="https://nasa.gov" target="_blank" rel="noreferrer">NASA Data</a></li>
              <li><a href="https://images.nasa.gov" target="_blank" rel="noreferrer">Space Images</a></li>
              <li><a href="https://pixabay.com/images/search/planet/" target="_blank" rel="noreferrer">Space Images</a></li>
              <li><a href="#table">Technical Specs</a></li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; 2026 Awwal React Project. Built with React. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
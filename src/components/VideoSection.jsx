import React from 'react';
import './VideoSection.css';

function VideoSection() {
  return (
    <section className="video-section">
      <div className="video-header">
        <h2>How Planetary Data Helps Us Understand Space</h2>
        <p>
          Planetary science goes beyond images. Comparing <span>mass, diameter, gravity</span>, and <span>density</span>, 
          we gain insight into how planets form, behave, and interact within the solar system.
        </p>
      </div>

      <div className="video-container">
        {/* I use the standard <video> tag, NOT an iframe, pixabay bailed me out, lol */}
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          className="planetary-video"
        >
          <source src="/space-video.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        {/* This is the play button overlay from the mockup */}
        <div className="video-overlay">
          <div className="play-button">▶</div>
        </div>
      </div>
    </section>
  );
}

export default VideoSection;
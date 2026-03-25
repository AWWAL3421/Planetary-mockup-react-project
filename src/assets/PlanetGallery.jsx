import React, { useState, useEffect } from 'react';
import './PlanetGallery.css';

function PlanetGallery() {
  const [planets, setPlanets] = useState([]);

  useEffect(() => {
    // Fetching our local API
    fetch('/planets.json')
      .then((response) => response.json())
      .then((data) => setPlanets(data))
      .catch((error) => console.error('Error fetching planet data:', error));
  }, []);

  return (
    <section id="planet-gallery" className="gallery-container">
      <div className="gallery-intro">
        <h2>Visualizing the Differences Between Planets</h2>
        <p>Each planet in our solar system has unique physical characteristics.</p>
      </div>

      <div className="planet-grid">
        {planets.map((item, index) => (
          /* MANDATORY: Using the <figure> element as per instructions */
          <figure key={index} className="planet-card">
            <img src={item.image} alt={item.planet} className="planet-img" />
            
            {/* MANDATORY: Using <figcaption> for the planet info */}
            <figcaption>
              <h3>{item.planet}</h3>
              <p>Distance from Sun: <strong>{item.distanceFromSun} million km</strong></p>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

export default PlanetGallery;
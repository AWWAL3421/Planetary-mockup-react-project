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
          /* the map function makes it easy for us not to reiterate each planet calling figure in each json array, well its my code read each line to understand */
          <figure key={index} className="planet-card">
            <img src={item.image} alt={item.planet} className="planet-img" />
            
            {/* MANDATORY: Using <figcaption> for the planet info, remember when we use figcaption right? it works like alt, just that alt is hidden and figcaption go clear tadaaaa */}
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

/* quick one yeah, i am using export so as to open the door for this file to be import in my other file, if you check my app.jsx where i import this file, in react you need to open the door for other file to be able to import, now you learn. dont ask me about default burn some candles */
export default PlanetGallery;
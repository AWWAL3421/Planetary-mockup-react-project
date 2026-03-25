import React from 'react';
import Hero from './components/Hero'; //hero is usually the first big section of a web you see, just like head in html,  a prominent, visually engaging component at the top of a webpage, designed to immediately capture user attention and communicate the site's core message
import VideoSection from './components/VideoSection';
import PlanetGallery from './components/PlanetGallery';
import PlanetTable from './components/PlanetTable';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

import './index.css';

function App() {
  return (
    <div className="App">

      <Hero />
      <VideoSection /> 
      <PlanetGallery />
      <PlanetTable />
      <ContactForm/>
      <Footer/>
    </div>
  );
}

export default App;
import React, { useState } from 'react';
import CountdownSection from './components/CountdownSection.jsx';
import EnvelopeOverlay from './components/EnvelopeOverlay.jsx';
import EventDetailsSection from './components/EventDetailsSection.jsx';
import Footer from './components/Footer.jsx';
import HeroSection from './components/HeroSection.jsx';
import Navbar from './components/Navbar.jsx';
import OurStorySection from './components/OurStorySection.jsx';
import ScratchCardSection from './components/ScratchCardSection.jsx';

export default function App() {
  const [hasEnteredCelebration, setHasEnteredCelebration] = useState(false);

  const handleEnterCelebration = () => {
    setHasEnteredCelebration(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="invitation-app">
      {!hasEnteredCelebration && (
        <EnvelopeOverlay onEnterCelebration={handleEnterCelebration} />
      )}

      {hasEnteredCelebration && (
        <div className="main-celebration-shell">
          <Navbar />
          <main>
            <HeroSection />
            <ScratchCardSection />
            <CountdownSection />
            <EventDetailsSection />
            <OurStorySection />
          </main>
          <Footer />
        </div>
      )}
    </div>
  );
}

import React, { useState } from 'react';
import {
  RoyalArchCrown,
  RoyalCornerOrnament,
  RoyalDivider,
} from './RoyalOrnaments.jsx';

const HERO_BACKDROP = '/assets/royal_palace_backdrop.jpg';

export default function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="home" className="hero-section">
      {!imageError && (
        <img
          src={HERO_BACKDROP}
          alt="Royal sandstone palace courtyard archway"
          className="hero-backdrop-img"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
        />
      )}
      <div className="hero-backdrop-scrim" aria-hidden="true" />

      <div className="section-container">
        <div className="hero-palace-frame">
          <RoyalCornerOrnament className="hero-corner hero-corner--tl" />
          <RoyalCornerOrnament className="hero-corner hero-corner--tr" />
          <RoyalCornerOrnament className="hero-corner hero-corner--bl" />
          <RoyalCornerOrnament className="hero-corner hero-corner--br" />

          <RoyalArchCrown className="hero-crown" />

          <p className="hero-kicker">Together With Our Families</p>

          <h1 className="hero-title couple-name">Aayushi &amp; Nisarg</h1>

          <RoyalDivider className="hero-divider" />

          <div className="hero-families-grid">
            <div className="hero-family-item">
              <p className="hero-family-relation">Daughter of</p>
              <p className="hero-family-line">Pareshbhai &amp; Pritiben</p>
            </div>
            <span className="hero-family-heart" aria-hidden="true">
              ♥
            </span>
            <div className="hero-family-item">
              <p className="hero-family-relation">Son of</p>
              <p className="hero-family-line">Anilbhai &amp; Vaishaliben</p>
            </div>
          </div>

          <p className="hero-invite-phrase">
            Request the Pleasure of Your Company
          </p>
          <p className="hero-ceremony-phrase">On Our Engagement Ceremony</p>
        </div>
      </div>
    </section>
  );
}

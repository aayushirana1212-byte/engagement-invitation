import React from 'react';
import { RoyalDivider } from './RoyalOrnaments.jsx';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-container footer-inner">
        <p className="footer-kicker">WITH LOVE &amp; BLESSINGS</p>
        <p className="footer-couple couple-name">Aayushi &amp; Nisarg</p>
        <RoyalDivider className="footer-divider" />
        <p className="footer-date">12 • 12 • 2026</p>
        <p className="footer-tagline">MADE WITH LOVE FOR OUR SPECIAL DAY</p>
      </div>
    </footer>
  );
}

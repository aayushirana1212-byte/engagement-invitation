import React from 'react';
import { Calendar, Clock, ExternalLink, MapPin } from 'lucide-react';
import { RoyalCornerOrnament, RoyalDivider } from './RoyalOrnaments.jsx';

const VENUE_MAP_URL =
  'https://www.google.com/maps/search/?api=1&query=The+Grand+Jalaram+Restaurant+and+Banquet+Tarsali+Kapurai+Bridge+NH+8+Vadodara';

export default function EventDetailsSection() {
  return (
    <section id="event-details" className="section-block section-block--white">
      <div className="section-container">
        <div className="section-header">
          <p className="section-kicker">CEREMONY DETAILS</p>
          <h2 className="section-heading">The Celebration</h2>
          <RoyalDivider className="section-divider" />
          <p className="section-description">
            A special day, a beautiful beginning, and memories to cherish
            forever.
          </p>
        </div>

        <div className="details-grid">
          <article className="detail-card">
            <RoyalCornerOrnament className="detail-corner detail-corner--tl" />
            <RoyalCornerOrnament className="detail-corner detail-corner--br" />
            <div className="detail-icon-wrap" aria-hidden="true">
              <Calendar size={22} />
            </div>
            <h3 className="detail-card-label">WHEN</h3>
            <p className="detail-card-primary">Saturday</p>
            <p className="detail-card-secondary">12 December 2026</p>
          </article>

          <article className="detail-card">
            <RoyalCornerOrnament className="detail-corner detail-corner--tl" />
            <RoyalCornerOrnament className="detail-corner detail-corner--br" />
            <div className="detail-icon-wrap" aria-hidden="true">
              <Clock size={22} />
            </div>
            <h3 className="detail-card-label">TIME</h3>
            <p className="detail-card-primary detail-time-single">10 AM</p>
          </article>

          <article className="detail-card detail-card--venue">
            <RoyalCornerOrnament className="detail-corner detail-corner--tl" />
            <RoyalCornerOrnament className="detail-corner detail-corner--br" />
            <div className="detail-icon-wrap" aria-hidden="true">
              <MapPin size={22} />
            </div>
            <h3 className="detail-card-label">WHERE</h3>
            <p className="detail-card-venue-text">
              The Grand Jalaram Restaurant and Banquet Between Tarsali and
              Kapurai Bridge, National Highway No. 8, Opposite Zillion Sparsh
              Building Vadodara
            </p>
            <a
              href={VENUE_MAP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="venue-map-link"
            >
              <span>View Location</span>
              <ExternalLink size={14} aria-hidden="true" />
            </a>
          </article>
        </div>

        <p className="celebration-closing-note">
          We can&apos;t wait to celebrate this beautiful occasion with you.
        </p>
      </div>
    </section>
  );
}

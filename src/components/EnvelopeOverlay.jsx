import React, { useEffect, useRef, useState } from 'react';
import {
  RoyalArchCrown,
  RoyalCornerOrnament,
  RoyalDivider,
} from './RoyalOrnaments.jsx';

const BACKDROP_IMAGE = '/assets/royal_palace_backdrop.jpg';

export default function EnvelopeOverlay({
  isReviewMode = false,
  onEnterCelebration,
  onCloseReview,
}) {
  // stages: 'closed' | 'opening' | 'opened'
  const [stage, setStage] = useState(isReviewMode ? 'opened' : 'closed');
  const [bgFailed, setBgFailed] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    if (isReviewMode) {
      setStage('opened');
    }
  }, [isReviewMode]);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleOpenEnvelope = () => {
    if (stage !== 'closed') return;
    setStage('opening');
    timerRef.current = window.setTimeout(() => {
      setStage('opened');
    }, 1050);
  };

  const handleActionClick = () => {
    if (isReviewMode && onCloseReview) {
      onCloseReview();
    } else if (onEnterCelebration) {
      onEnterCelebration();
    }
  };

  return (
    <div
      className={`envelope-overlay ${
        stage === 'opened' ? 'envelope-overlay--card-view' : ''
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Aayushi and Nisarg Engagement Invitation"
    >
      {!bgFailed && (
        <img
          src={BACKDROP_IMAGE}
          alt=""
          aria-hidden="true"
          className="envelope-bg-image"
          referrerPolicy="no-referrer"
          onError={() => setBgFailed(true)}
        />
      )}
      <div className="envelope-bg-scrim" aria-hidden="true" />

      {stage !== 'opened' ? (
        <div className="envelope-stage">
          <div className="envelope-stage-header">
            <p className="envelope-stage-kicker">ENGAGEMENT INVITATION</p>
            <h1 className="envelope-stage-title couple-name">Aayushi &amp; Nisarg</h1>
          </div>

          <div
            className={`royal-envelope ${
              stage === 'opening' ? 'royal-envelope--opening' : ''
            }`}
          >
            {/* Inner rising card preview during opening animation */}
            <div className="envelope-rising-card" aria-hidden="true">
              <div className="envelope-rising-card-inner">
                <p className="rising-card-kicker">ENGAGEMENT INVITATION</p>
                <p className="rising-card-names couple-name">Aayushi &amp; Nisarg</p>
                <p className="rising-card-date">12 DECEMBER 2026</p>
              </div>
            </div>

            {/* Envelope back & pocket */}
            <div className="envelope-back" />
            <div className="envelope-lining" />

            {/* Top flap */}
            <div className="envelope-flap">
              <div className="envelope-flap-border" />
            </div>

            {/* Front pocket folds */}
            <div className="envelope-pocket-left" />
            <div className="envelope-pocket-right" />
            <div className="envelope-pocket-bottom" />

            {/* Golden decorative frame on envelope front */}
            <div className="envelope-front-frame">
              <RoyalCornerOrnament className="corner-ornament corner-tl" />
              <RoyalCornerOrnament className="corner-ornament corner-tr" />
              <RoyalCornerOrnament className="corner-ornament corner-bl" />
              <RoyalCornerOrnament className="corner-ornament corner-br" />

              <p className="envelope-invited-label">YOU ARE CORDIALLY INVITED</p>

              {/* Clickable Red Heart Wax Seal */}
              <button
                type="button"
                className="wax-seal-btn"
                onClick={handleOpenEnvelope}
                aria-label="Open your invitation with the heart wax seal"
              >
                <span className="wax-seal-glow" aria-hidden="true" />
                <svg
                  className="wax-seal-svg"
                  viewBox="0 0 120 112"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="waxHeartGrad" cx="38%" cy="32%" r="68%">
                      <stop offset="0%" stopColor="#B8293D" />
                      <stop offset="55%" stopColor="#8A1628" />
                      <stop offset="100%" stopColor="#560A16" />
                    </radialGradient>
                    <linearGradient id="waxGoldTrim" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#F5DE98" />
                      <stop offset="50%" stopColor="#C99B3B" />
                      <stop offset="100%" stopColor="#8F6A1D" />
                    </linearGradient>
                  </defs>
                  {/* Organic wax puddle silhouette */}
                  <path
                    d="M60 104C57 104 20 82 11 53C4 31 18 11 38 11C48 11 55 16 60 23C65 16 72 11 82 11C102 11 116 31 109 53C100 82 63 104 60 104Z"
                    fill="url(#waxHeartGrad)"
                    stroke="url(#waxGoldTrim)"
                    strokeWidth="2.2"
                  />
                  <path
                    d="M60 94C57 94 27 75 19 51C14 34 24 19 39 19C48 19 55 24 60 31C65 24 72 19 81 19C96 19 106 34 101 51C93 75 63 94 60 94Z"
                    stroke="#F4DC9A"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                  />
                  <text
                    x="60"
                    y="58"
                    textAnchor="middle"
                    fill="#F5DE98"
                    fontFamily="Cormorant Garamond, Georgia, serif"
                    fontSize="17"
                    fontWeight="600"
                    letterSpacing="1.5"
                  >
                    A &amp; N
                  </text>
                </svg>
              </button>

              <p className="envelope-monogram-sub couple-name">Aayushi &amp; Nisarg</p>
            </div>
          </div>

          <button
            type="button"
            className="royal-btn royal-btn--primary envelope-open-cta"
            onClick={handleOpenEnvelope}
            disabled={stage === 'opening'}
          >
            OPEN YOUR INVITATION
          </button>
        </div>
      ) : (
        <div className="invitation-card-wrapper">
          <article className="inner-invitation-card">
            <RoyalCornerOrnament className="card-corner card-corner--tl" />
            <RoyalCornerOrnament className="card-corner card-corner--tr" />
            <RoyalCornerOrnament className="card-corner card-corner--bl" />
            <RoyalCornerOrnament className="card-corner card-corner--br" />

            <div className="inner-invitation-border">
              <RoyalArchCrown className="invitation-crown" />

              <p className="invitation-kicker">ENGAGEMENT INVITATION</p>
              <p className="invitation-blessings">
                Together with the blessings of our families
              </p>

              <RoyalDivider className="invitation-divider" />

              <div className="invitation-family-block">
                <p className="family-relation">Daughter of</p>
                <p className="family-parents">
                  PareshBhai KanuBhai Rana &amp; PritiBen PareshBhai Rana
                </p>
                <h1 className="invitation-couple-name">AAYUSHI</h1>
              </div>

              <div className="invitation-heart" aria-label="and">
                ♥
              </div>

              <div className="invitation-family-block">
                <p className="family-relation">Son of</p>
                <p className="family-parents">
                  AnilBhai Rameshbhai Rana &amp; VaishaliBen AnilBhai Rana
                </p>
                <h2 className="invitation-couple-name">NISARG</h2>
              </div>

              <RoyalDivider className="invitation-divider" />

              <div className="invitation-schedule-meta">
                <p className="invitation-date">12 DECEMBER 2026</p>
                <p className="invitation-time">10 AM</p>
              </div>

              <div className="invitation-venue-box">
                <p className="invitation-venue-label">Venue</p>
                <p className="invitation-venue-address">
                  The Grand Jalaram Restaurant and Banquet Between Tarsali and Kapurai Bridge,
                  National Highway No. 8, Opposite Zillion Sparsh Building Vadodara
                </p>
              </div>

              <div className="invitation-card-actions">
                <button
                  type="button"
                  className="royal-btn royal-btn--primary"
                  onClick={handleActionClick}
                >
                  {isReviewMode ? 'RETURN TO CELEBRATION' : 'ENTER CELEBRATION'}
                </button>
              </div>
            </div>
          </article>
        </div>
      )}
    </div>
  );
}

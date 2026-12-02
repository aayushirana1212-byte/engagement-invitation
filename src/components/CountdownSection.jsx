import React, { useEffect, useState } from 'react';
import { RoyalDivider } from './RoyalOrnaments.jsx';

// 12 December 2026 at 10 AM IST (UTC+05:30)
const TARGET_TIMESTAMP = new Date('2026-12-12T10:00:00+05:30').getTime();

function computeTimeRemaining() {
  const now = Date.now();
  const diff = Math.max(0, TARGET_TIMESTAMP - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isComplete: diff === 0 };
}

function padTwo(value) {
  return String(Math.max(0, value)).padStart(2, '0');
}

export default function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState(computeTimeRemaining);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setTimeLeft(computeTimeRemaining());
    }, 1000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  const units = [
    { label: 'Days', value: padTwo(timeLeft.days) },
    { label: 'Hours', value: padTwo(timeLeft.hours) },
    { label: 'Minutes', value: padTwo(timeLeft.minutes) },
    { label: 'Seconds', value: padTwo(timeLeft.seconds) },
  ];

  return (
    <section id="countdown" className="section-block section-block--burgundy">
      <div className="section-container countdown-inner">
        <p className="section-kicker section-kicker--gold">12 DECEMBER 2026</p>
        <h2 className="section-heading section-heading--light">
          Counting Every Moment
        </h2>
        <RoyalDivider className="section-divider section-divider--light" />
        <p className="section-description section-description--light">
          The countdown to our beautiful beginning.
        </p>

        <div className="countdown-grid" role="timer" aria-live="polite">
          {units.map((unit) => (
            <div key={unit.label} className="countdown-card">
              <span className="countdown-number">{unit.value}</span>
              <span className="countdown-label">{unit.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

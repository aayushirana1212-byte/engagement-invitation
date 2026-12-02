import React from 'react';

export function RoyalCornerOrnament({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 60V24C4 12.954 12.954 4 24 4H60"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M12 52V26C12 18.268 18.268 12 26 12H52"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      <path
        d="M4 4C11 4 15 8 15 15C8 15 4 11 4 4Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="24" cy="24" r="2" fill="currentColor" />
    </svg>
  );
}

export function RoyalDivider({ className = '' }) {
  return (
    <div className={`royal-divider ${className}`} aria-hidden="true">
      <span className="royal-divider-line" />
      <svg
        className="royal-divider-emblem"
        viewBox="0 0 48 24"
        fill="none"
      >
        <path
          d="M24 3L28.5 12L24 21L19.5 12L24 3Z"
          stroke="currentColor"
          strokeWidth="1.2"
          fill="currentColor"
          fillOpacity="0.16"
        />
        <path
          d="M6 12C11 12 14 8 18 12C14 16 11 12 6 12Z"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M42 12C37 12 34 8 30 12C34 16 37 12 42 12Z"
          stroke="currentColor"
          strokeWidth="1"
        />
      </svg>
      <span className="royal-divider-line" />
    </div>
  );
}

export function RoyalArchCrown({ className = '' }) {
  return (
    <svg
      className={className}
      viewBox="0 0 180 42"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10 34C36 34 56 18 90 8C124 18 144 34 170 34"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <path
        d="M36 34C56 34 70 23 90 16C110 23 124 34 144 34"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      <path
        d="M90 3L94.5 9L90 15L85.5 9L90 3Z"
        fill="currentColor"
        fillOpacity="0.24"
        stroke="currentColor"
        strokeWidth="1"
      />
      <circle cx="52" cy="24" r="2" fill="currentColor" fillOpacity="0.7" />
      <circle cx="128" cy="24" r="2" fill="currentColor" fillOpacity="0.7" />
    </svg>
  );
}

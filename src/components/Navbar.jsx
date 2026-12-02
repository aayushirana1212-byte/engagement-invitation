import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'countdown', label: 'Countdown' },
  { id: 'event-details', label: 'Event Details' },
  { id: 'our-story', label: 'Our Story' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavClick = (event, sectionId) => {
    event.preventDefault();
    setMenuOpen(false);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="site-header">
      <div className="navbar-inner">
        <a
          href="#home"
          className="navbar-brand-logo"
          aria-label="Aayushi and Nisarg — Home"
          onClick={(e) => handleNavClick(e, 'home')}
        >
          <svg
            className="an-logotype-svg"
            viewBox="0 0 88 52"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="anRoyalGold" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#DFBA61" />
                <stop offset="50%" stopColor="#B88928" />
                <stop offset="100%" stopColor="#8C6416" />
              </linearGradient>
            </defs>

            {/* Delicate open royal crescent wreath */}
            <path
              d="M16 14C23 6.5 33 3 44 3C55 3 65 6.5 72 14"
              stroke="url(#anRoyalGold)"
              strokeWidth="1.15"
              strokeLinecap="round"
            />
            <path
              d="M16 38C23 45.5 33 49 44 49C55 49 65 45.5 72 38"
              stroke="url(#anRoyalGold)"
              strokeWidth="1.15"
              strokeLinecap="round"
            />

            {/* Top diamond crown accent */}
            <path
              d="M44 0.8L46.4 3.4L44 6L41.6 3.4L44 0.8Z"
              fill="url(#anRoyalGold)"
            />
            {/* Bottom delicate dot accent */}
            <circle cx="44" cy="48.8" r="1.6" fill="url(#anRoyalGold)" />

            {/* Interlocking Editorial Serif A & N Monogram */}
            <text
              x="31"
              y="34"
              textAnchor="middle"
              fill="#5C1626"
              fontFamily="Cormorant Garamond, Georgia, serif"
              fontSize="31"
              fontWeight="600"
            >
              A
            </text>
            <text
              x="44"
              y="32"
              textAnchor="middle"
              fill="url(#anRoyalGold)"
              fontFamily="Cormorant Garamond, Georgia, serif"
              fontSize="14"
              fontStyle="italic"
              fontWeight="600"
            >
              &amp;
            </text>
            <text
              x="57"
              y="34"
              textAnchor="middle"
              fill="#5C1626"
              fontFamily="Cormorant Garamond, Georgia, serif"
              fontSize="31"
              fontWeight="600"
            >
              N
            </text>
          </svg>
        </a>

        <nav className="navbar-links" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="navbar-link"
              onClick={(e) => handleNavClick(e, item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav-drawer"
          className="mobile-nav-drawer"
          aria-label="Mobile navigation"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="mobile-nav-link"
              onClick={(e) => handleNavClick(e, item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

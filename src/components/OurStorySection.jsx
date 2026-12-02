import React from 'react';
import {
  RoyalArchCrown,
  RoyalCornerOrnament,
  RoyalDivider,
} from './RoyalOrnaments.jsx';

export default function OurStorySection() {
  return (
    <section id="our-story" className="section-block section-block--blush">
      <div className="section-container">
        <article className="story-royal-card">
          <RoyalCornerOrnament className="card-corner card-corner--tl" />
          <RoyalCornerOrnament className="card-corner card-corner--tr" />
          <RoyalCornerOrnament className="card-corner card-corner--bl" />
          <RoyalCornerOrnament className="card-corner card-corner--br" />

          <RoyalArchCrown className="story-crown" />

          <p className="section-kicker">TWO HEARTS, ONE PROMISE</p>
          <h2 className="section-heading">Our Story</h2>
          <RoyalDivider className="section-divider" />

          <div className="story-prose">
            <p>
              Every beautiful journey begins with a special moment. Two hearts,
              two families, and one beautiful promise.
            </p>
            <p>
              We are excited to begin this new chapter of our lives and would
              love to have you with us as we celebrate our engagement.
            </p>
          </div>

          <RoyalDivider className="story-bottom-divider" />

          <div className="story-signature">
            <p className="story-couple couple-name">Aayushi &amp; Nisarg</p>
            <p className="story-date">12 DECEMBER 2026</p>
          </div>
        </article>
      </div>
    </section>
  );
}

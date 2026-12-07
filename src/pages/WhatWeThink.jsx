import React from 'react';
import FadeIn from '../components/FadeIn';
import InteractiveCard from '../components/InteractiveCard';
import MagneticButton from '../components/MagneticButton';

export default function WhatWeThink() {
  return (
    <main className="main-content">
      <section className="section section-light" style={{ paddingBottom: '160px' }}>
        <div className="container">
          <FadeIn>
            <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', marginBottom: '48px' }}>
              <span className="eyebrow">Insights</span>
              <h1>What We Think</h1>
              <p className="mt-4" style={{ fontSize: '1.25rem' }}>
                Thoughts, perspectives, and architectural insights from our engineering team.
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={120}>
            <InteractiveCard
              className="contact-box"
              tilt={false}
              style={{
                background: 'var(--off-white)',
                padding: '72px 32px',
                textAlign: 'center',
                maxWidth: '760px',
                margin: '0 auto',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
              }}
            >
              <div className="card-icon" style={{ width: '64px', height: '64px', marginBottom: '24px' }}>
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M12 20h9"></path>
                  <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                </svg>
              </div>
              <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', marginBottom: '16px', color: 'var(--navy)' }}>
                Insights coming soon.
              </h2>
              <p style={{ fontSize: '1.1rem', color: 'var(--slate-dark)', maxWidth: '500px', marginBottom: '28px' }}>
                Our engineering and leadership teams are currently heads-down building. We'll be sharing our technical deep dives and architectural blueprints here shortly.
              </p>
              <MagneticButton to="/case-studies" className="btn btn-outline">
                Explore Deployed Case Studies
              </MagneticButton>
            </InteractiveCard>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}

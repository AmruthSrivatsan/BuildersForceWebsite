import React from 'react';
import { ACCELERATORS } from '../data/content';
import FadeIn from '../components/FadeIn';
import InteractiveCard from '../components/InteractiveCard';
import MagneticButton from '../components/MagneticButton';

export default function Accelerators() {
  return (
    <main className="main-content">
      <section className="section section-light" style={{ paddingBottom: '160px' }}>
        <div className="container">
          <FadeIn>
            <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
              <span className="eyebrow">Products</span>
              <h1>Our Accelerators</h1>
              <p className="mt-4" style={{ fontSize: '1.25rem' }}>
                Pre-built AI solutions designed to deploy rapidly and solve complex industry problems.
              </p>
            </div>
          </FadeIn>

          <div className="mt-16" style={{ display: 'flex', flexDirection: 'column', gap: '36px', maxWidth: '940px', marginLeft: 'auto', marginRight: 'auto' }}>
            {ACCELERATORS.map((accel, index) => (
              <FadeIn key={accel.title} delay={index * 90}>
                <InteractiveCard className="card accel-card">
                  <div className="card-header-row" style={{ marginBottom: '20px' }}>
                    <div className="card-icon" style={{ marginBottom: 0 }}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
                      </svg>
                    </div>
                    <span className="card-index">0{index + 1}</span>
                  </div>

                  <h2 style={{ fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', marginBottom: '14px' }}>{accel.title}</h2>
                  <p style={{ fontSize: '1.08rem', marginBottom: '28px' }}>{accel.description}</p>

                  <div>
                    {accel.title === 'StudyEdge' ? (
                      <MagneticButton
                        to="/contact"
                        className="btn btn-primary"
                        icon={
                          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <line x1="5" y1="12" x2="19" y2="12"></line>
                            <polyline points="12 5 19 12 12 19"></polyline>
                          </svg>
                        }
                      >
                        Contact us to setup a demo
                      </MagneticButton>
                    ) : (
                      <div className="status-pill">
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="12" cy="12" r="10"></circle>
                          <polyline points="12 6 12 12 16 14"></polyline>
                        </svg>
                        In the making
                      </div>
                    )}
                  </div>
                </InteractiveCard>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

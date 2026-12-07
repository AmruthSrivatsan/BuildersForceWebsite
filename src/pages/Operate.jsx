import React from 'react';
import { OPERATE } from '../data/content';
import FadeIn from '../components/FadeIn';
import InteractiveCard from '../components/InteractiveCard';
import PhaseStepper from '../components/PhaseStepper';
import MagneticButton from '../components/MagneticButton';

export default function Operate() {
  return (
    <main className="main-content">
      <section className="section section-light" style={{ paddingBottom: '160px' }}>
        <div className="container">
          <FadeIn>
            <div style={{ maxWidth: '860px', margin: '0 auto', textAlign: 'center' }}>
              <PhaseStepper />
              <span className="eyebrow">What we do · Phase 03</span>
              <h1>{OPERATE.title}</h1>
              <p className="mt-4" style={{ fontSize: '1.25rem' }}>{OPERATE.description}</p>

              <div className="grid-2 mt-8" style={{ textAlign: 'left', gap: '32px' }}>
                {OPERATE.points.map((point, index) => (
                  <InteractiveCard key={index} className="card">
                    <div className="card-header-row">
                      <div className="card-icon" style={{ marginBottom: 0 }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <circle cx="12" cy="12" r="3"></circle>
                          <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
                        </svg>
                      </div>
                      <span className="card-index">0{index + 1}</span>
                    </div>
                    <h3>{point.title}</h3>
                    <p style={{ fontSize: '0.98rem' }}>{point.description}</p>
                  </InteractiveCard>
                ))}
              </div>

              <div className="phase-next-bar">
                <MagneticButton to="/build" className="btn btn-outline">
                  ← Build
                </MagneticButton>
                <MagneticButton
                  to="/case-studies"
                  className="btn btn-primary"
                  icon={
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  }
                >
                  See Deployed Impact
                </MagneticButton>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}

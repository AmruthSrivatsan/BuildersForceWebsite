import React from 'react';
import { BUILD } from '../data/content';
import FadeIn from '../components/FadeIn';
import InteractiveCard from '../components/InteractiveCard';
import PhaseStepper from '../components/PhaseStepper';
import MagneticButton from '../components/MagneticButton';

export default function Build() {
  return (
    <main className="main-content">
      <section className="section section-light" style={{ paddingBottom: '160px' }}>
        <div className="container">
          <FadeIn>
            <div style={{ maxWidth: '860px', margin: '0 auto', textAlign: 'center' }}>
              <PhaseStepper />
              <span className="eyebrow">What we do · Phase 02</span>
              <h1>{BUILD.title}</h1>
              <p className="mt-4" style={{ fontSize: '1.25rem' }}>{BUILD.description}</p>

              <div className="grid-2 mt-8" style={{ textAlign: 'left', gap: '32px' }}>
                {BUILD.points.map((point, index) => (
                  <InteractiveCard key={index} className="card">
                    <div className="card-header-row">
                      <div className="card-icon" style={{ marginBottom: 0 }}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                          <polyline points="2 17 12 22 22 17"></polyline>
                          <polyline points="2 12 12 17 22 12"></polyline>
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
                <MagneticButton to="/discover" className="btn btn-outline">
                  ← Discover
                </MagneticButton>
                <MagneticButton
                  to="/operate"
                  className="btn btn-primary"
                  icon={
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  }
                >
                  Next: Operate Phase
                </MagneticButton>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}

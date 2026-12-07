import React from 'react';
import { WORK } from '../data/content';
import FadeIn from '../components/FadeIn';
import InteractiveCard from '../components/InteractiveCard';
import AnimatedMetric from '../components/AnimatedMetric';

export default function CaseStudies() {
  return (
    <main className="main-content">
      <section className="section" style={{ paddingBottom: '160px' }}>
        <div className="container">
          <FadeIn>
            <span className="eyebrow">Case Studies</span>
            <h1>Impact, Deployed.</h1>
            <p style={{ maxWidth: '700px', marginBottom: '64px', fontSize: '1.25rem' }}>
              We partner with organizations ranging from government agencies to enterprise SaaS platforms to deliver critical technology infrastructure.
            </p>
          </FadeIn>

          <div className="grid-2" style={{ gap: '40px' }}>
            {WORK.map((item, idx) => (
              <FadeIn key={idx} delay={idx * 100}>
                <InteractiveCard className="work-card" style={{ height: '100%' }}>
                  <div className="work-card-content">
                    <div className="card-header-row" style={{ marginBottom: '20px' }}>
                      <span className="work-tag" style={{ marginBottom: 0 }}>{item.tag}</span>
                      <span className="card-index">0{idx + 1}</span>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>

                    <div className="work-card-footer">
                      {item.impact && (
                        <div className="impact-metrics">
                          {item.impact.map((imp, i) => (
                            <div key={i} className="impact-item">
                              <strong>
                                <AnimatedMetric value={imp.metric} className="" />
                              </strong>
                              <span>{imp.label}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      <div style={{ marginTop: '24px' }}>
                        {item.isProprietary ? (
                          <span className="work-card-link" style={{ color: 'var(--slate)', marginTop: 0 }}>
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                            </svg>
                            {item.linkText}
                          </span>
                        ) : (
                          <a href={item.link} target="_blank" rel="noreferrer" className="work-card-link" style={{ marginTop: 0 }}>
                            {item.linkText}
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                              <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                              <polyline points="15 3 21 3 21 9"></polyline>
                              <line x1="10" y1="14" x2="21" y2="3"></line>
                            </svg>
                          </a>
                        )}
                      </div>
                    </div>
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

import React, { useState } from 'react';
import { GLOBAL } from '../data/content';
import FadeIn from '../components/FadeIn';
import InteractiveCard from '../components/InteractiveCard';
import MagneticButton from '../components/MagneticButton';

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard?.writeText(GLOBAL.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <main className="main-content">
      <section className="section" style={{ paddingBottom: '160px' }}>
        <div className="container" style={{ maxWidth: '720px', margin: '0 auto', textAlign: 'center' }}>
          <FadeIn>
            <span className="eyebrow">Get in touch</span>
            <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)' }}>Ready to build?</h1>
            <p style={{ marginBottom: '20px', fontSize: '1.15rem' }}>
              Whether you have a fully formed RFP or just a complex operational problem, we are ready to engineer the solution.
            </p>
            <p style={{ color: 'var(--slate-dark)', fontSize: '1.08rem' }}>
              Reach out to our leadership team directly. We typically respond within 1 business day to schedule a technical alignment call.
            </p>

            <InteractiveCard className="contact-box" style={{ marginTop: '48px', textAlign: 'left' }} tilt={false}>
              <div className="contact-item" style={{ marginBottom: '32px' }}>
                <span className="contact-label">Direct Email</span>
                <div className="contact-email-row">
                  <a
                    href={`mailto:${GLOBAL.email}`}
                    className="contact-value"
                    style={{ color: 'var(--blue)', fontSize: 'clamp(1.2rem, 3vw, 1.5rem)', textDecoration: 'none', fontWeight: 600 }}
                  >
                    {GLOBAL.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className={`copy-pill-btn ${copied ? 'is-copied' : ''}`}
                    aria-label="Copy email address"
                  >
                    {copied ? (
                      <>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <polyline points="20 6 9 17 4 12"></polyline>
                        </svg>
                        Copied
                      </>
                    ) : (
                      <>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                        </svg>
                        Copy
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div className="contact-item" style={{ marginBottom: '32px' }}>
                <span className="contact-label">Headquarters</span>
                <span className="contact-value" style={{ fontSize: '1.25rem' }}>Bangalore, India</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', paddingTop: '24px', borderTop: '1px solid var(--border)' }}>
                <MagneticButton
                  href={`mailto:${GLOBAL.email}`}
                  className="btn btn-primary"
                  style={{ padding: '12px 24px', fontSize: '0.95rem' }}
                  icon={
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <line x1="5" y1="12" x2="19" y2="12"></line>
                      <polyline points="12 5 19 12 12 19"></polyline>
                    </svg>
                  }
                >
                  Open Mail Client
                </MagneticButton>
              </div>
            </InteractiveCard>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}

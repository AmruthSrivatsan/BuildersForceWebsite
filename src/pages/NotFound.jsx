import React from 'react';
import MagneticButton from '../components/MagneticButton';

export default function NotFound() {
  return (
    <main className="main-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '72vh', paddingTop: 'var(--nav-height)' }}>
      <div className="container" style={{ textAlign: 'center', maxWidth: '560px' }}>
        <span className="eyebrow">Error 404</span>
        <h1 style={{ fontSize: 'clamp(4rem, 10vw, 6.5rem)', lineHeight: 1, marginBottom: '16px' }}>404</h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '36px' }}>
          The page you are looking for does not exist or has moved.
        </p>
        <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
          <MagneticButton to="/" className="btn btn-primary">
            Return Home
          </MagneticButton>
          <MagneticButton to="/contact" className="btn btn-outline">
            Contact Us
          </MagneticButton>
        </div>
      </div>
    </main>
  );
}

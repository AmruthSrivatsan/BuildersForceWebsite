import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { GLOBAL } from '../data/content';

const FOOTER_LINKS = [
  { path: '/', label: 'Home' },
  { path: '/discover', label: 'Discover' },
  { path: '/build', label: 'Build' },
  { path: '/operate', label: 'Operate' },
  { path: '/accelerators', label: 'Accelerators' },
  { path: '/case-studies', label: 'Case Studies' },
  { path: '/who-we-are', label: 'Who we are' },
  { path: '/contact', label: 'Contact' },
];

export default function Footer() {
  const location = useLocation();
  const [copied, setCopied] = useState(false);
  const hideWavePages = ['/', '/services'];
  const shouldHideWave = hideWavePages.includes(location.pathname);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(GLOBAL.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const scrollToTop = () => {
    if (window.__lenis) {
      window.__lenis.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div style={{ marginTop: 0, position: 'relative', zIndex: 10, display: 'flex', flexDirection: 'column' }}>
      {!shouldHideWave && (
        <div style={{ width: '100%', lineHeight: 0 }}>
          <svg className="wave-transition" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" preserveAspectRatio="none" style={{ width: '100%', display: 'block' }}>
            <path fill="var(--navy)" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
          </svg>
        </div>
      )}
      <footer className="footer" style={{ marginTop: 0, paddingTop: '40px' }}>
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-brand brand-text" style={{ marginBottom: '10px', fontSize: '1.35rem', fontWeight: 800, color: 'var(--white)' }}>
                BUILDERS<span>FORCE</span> <span style={{ textTransform: 'none', fontWeight: 400, color: 'var(--slate)' }}>AI</span>
              </div>
              <p style={{ maxWidth: '340px', color: 'var(--slate)', marginBottom: '20px', fontSize: '0.95rem' }}>
                Engineering reliable, production-grade AI systems for the modern enterprise.
              </p>
              <div className="footer-cta-row">
                <a href={`mailto:${GLOBAL.email}`} className="btn btn-primary" style={{ padding: '10px 20px', fontSize: '0.9rem' }}>
                  Start a Conversation
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="footer-copy-btn"
                  aria-label={`Copy ${GLOBAL.email}`}
                >
                  {copied ? 'Copied!' : GLOBAL.email}
                </button>
              </div>
            </div>

            <div className="footer-nav-col">
              <div className="footer-links">
                {FOOTER_LINKS.map((link) => (
                  <Link key={link.path} to={link.path} className="footer-link-animated">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p style={{ margin: 0, color: 'var(--slate)', fontSize: '0.875rem' }}>
              © {GLOBAL.year} <span className="brand-text" style={{ color: 'var(--white)', fontWeight: 700 }}>BUILDERS<span>FORCE</span></span>. All rights reserved.
            </p>
            <div className="footer-bottom-right">
              <span style={{ color: 'var(--slate)' }}>Based in Bangalore, India</span>
              <button type="button" onClick={scrollToTop} className="footer-top-btn" aria-label="Back to top">
                Top
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="12" y1="19" x2="12" y2="5"></line>
                  <polyline points="5 12 12 5 19 12"></polyline>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

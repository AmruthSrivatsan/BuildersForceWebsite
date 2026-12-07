import React, { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import logo from '../assets/builders-force-logo-mark.png';
import { NAV_LINKS } from '../data/content';

export default function Navbar({ onOpenCommand }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const lastScrollY = useRef(0);
  const progressRef = useRef(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 24);

      if (currentScrollY > lastScrollY.current && currentScrollY > 200) {
        setHidden(true);
        setMenuOpen(false);
        setDropdownOpen(false);
      } else {
        setHidden(false);
      }

      // GPU-composited scroll progress hairline (zero layout thrash)
      if (progressRef.current) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? Math.min(1, Math.max(0, currentScrollY / docHeight)) : 0;
        progressRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      lastScrollY.current = currentScrollY;
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setDropdownOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isWhatWeDoActive = ['/discover', '/build', '/operate'].includes(location.pathname);

  return (
    <>
      <nav className={`navbar ${scrolled ? 'is-scrolled' : ''} ${hidden ? 'is-hidden' : ''}`} aria-label="Primary">
        <div className="container" style={{ display: 'flex', alignItems: 'center' }}>
          <Link to="/" className="nav-logo-link" style={{ marginRight: 'auto' }}>
            <img src={logo} alt="Builders Force Logo" className="nav-logo-img" width="44" height="44" />
            <div className="nav-brand-text brand-text">
              BUILDERS<span>FORCE</span>
            </div>
          </Link>

          <div className="nav-links">
            {NAV_LINKS.map((link, index) =>
              link.dropdown ? (
                <div
                  key={index}
                  className={`nav-dropdown-container ${dropdownOpen ? 'is-open' : ''}`}
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                >
                  <button
                    type="button"
                    className={`nav-link nav-dropdown-toggle ${isWhatWeDoActive ? 'active' : ''}`}
                    aria-expanded={dropdownOpen}
                    aria-haspopup="true"
                    onClick={() => setDropdownOpen((o) => !o)}
                  >
                    {link.label}
                    <svg
                      className="nav-chevron"
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="6 9 12 15 18 9"></polyline>
                    </svg>
                  </button>
                  <div className="nav-dropdown-menu" role="menu">
                    {link.dropdown.map((sublink, subIdx) => (
                      <NavLink
                        key={sublink.path}
                        to={sublink.path}
                        role="menuitem"
                        className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                      >
                        <span className="nav-dropdown-num">0{subIdx + 1}</span>
                        <span>{sublink.label}</span>
                      </NavLink>
                    ))}
                  </div>
                </div>
              ) : (
                <NavLink
                  key={link.path}
                  to={link.path}
                  className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                >
                  {link.label}
                </NavLink>
              )
            )}

            <button
              type="button"
              className="nav-cmdk-btn"
              onClick={onOpenCommand}
              aria-label="Open quick navigation (Command + K)"
              title="Quick jump (⌘K)"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              </svg>
              <kbd>⌘K</kbd>
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            type="button"
            className={`nav-toggle ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        {/* Scroll Progress Hairline */}
        <div className="nav-scroll-progress" aria-hidden="true">
          <div ref={progressRef} className="nav-scroll-progress-bar" />
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div className="nav-mobile-menu" role="dialog" aria-label="Mobile navigation">
          <div className="nav-mobile-links">
            {NAV_LINKS.map((link, index) =>
              link.dropdown ? (
                <div key={index} className="mobile-dropdown-group" style={{ '--stagger': index }}>
                  <span className="nav-link mobile-dropdown-title">
                    {link.label}
                  </span>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', paddingLeft: '16px' }}>
                    {link.dropdown.map((sublink, subIdx) => (
                      <NavLink
                        key={sublink.path}
                        to={sublink.path}
                        className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                        onClick={() => setMenuOpen(false)}
                      >
                        <span className="nav-dropdown-num">0{subIdx + 1}</span>
                        {sublink.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              ) : (
                <NavLink
                  key={link.path}
                  to={link.path}
                  style={{ '--stagger': index }}
                  className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </NavLink>
              )
            )}
          </div>
        </div>
      )}
    </>
  );
}

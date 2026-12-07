import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CursorFollower from './components/CursorFollower';
import CommandPalette from './components/CommandPalette';

import Home from './pages/Home';
import Discover from './pages/Discover';
import Build from './pages/Build';
import Operate from './pages/Operate';
import Accelerators from './pages/Accelerators';
import WhatWeThink from './pages/WhatWeThink';
import CaseStudies from './pages/CaseStudies';
import WhoWeAre from './pages/WhoWeAre';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

const ROUTE_TITLES = {
  '/': 'BuildersForce.ai | Enterprise AI Engineering',
  '/discover': 'Discover Phase | BuildersForce.ai',
  '/build': 'Build Phase | BuildersForce.ai',
  '/operate': 'Operate Phase | BuildersForce.ai',
  '/accelerators': 'Accelerators | BuildersForce.ai',
  '/what-we-think': 'What We Think | BuildersForce.ai',
  '/case-studies': 'Case Studies | BuildersForce.ai',
  '/who-we-are': 'Who We Are | BuildersForce.ai',
  '/contact': 'Contact | BuildersForce.ai',
};

function AppShell() {
  const [cmdOpen, setCmdOpen] = useState(false);
  const location = useLocation();

  // Single Lenis smooth-scroll spine (disabled under prefers-reduced-motion)
  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });

    window.__lenis = lenis;
    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      delete window.__lenis;
    };
  }, []);

  // Scroll reset + dynamic document title on route change
  useEffect(() => {
    document.title = ROUTE_TITLES[location.pathname] || 'BuildersForce.ai | Enterprise AI Engineering';
    if (window.__lenis) {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.pathname]);

  // Global Cmd+K / Ctrl+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <CursorFollower />
      <Navbar onOpenCommand={() => setCmdOpen(true)} />

      <div key={location.pathname} id="main-content" className="page-transition-stage">
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/discover" element={<Discover />} />
          <Route path="/build" element={<Build />} />
          <Route path="/operate" element={<Operate />} />
          <Route path="/accelerators" element={<Accelerators />} />
          <Route path="/what-we-think" element={<WhatWeThink />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/who-we-are" element={<WhoWeAre />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>

      <Footer />
      <CommandPalette open={cmdOpen} onClose={() => setCmdOpen(false)} />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

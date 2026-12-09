import React, { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { GLOBAL } from '../data/content';
import FadeIn from '../components/FadeIn';
import BlueprintCanvas from '../components/BlueprintCanvas';
import InteractiveCard from '../components/InteractiveCard';
import MagneticButton from '../components/MagneticButton';
import AnimatedMetric from '../components/AnimatedMetric';
import PartnersBanner from '../components/PartnersBanner';

const PANELS = [
  {
    label: 'Builder Mindset',
    points: [
      { title: 'Ownership over advisory', desc: "We're in it with you, not watching from the side." },
      { title: 'Execution over intent', desc: 'Good plans mean nothing without delivery.' },
      { title: 'Outcomes over activity', desc: 'We measure by results, not effort reported.' },
      { title: 'We create, solve & deliver', desc: 'Builders, solvers, producers, partners.' },
    ],
  },
  {
    label: 'Force Multiplier',
    points: [
      { title: 'Empathy-led problem solving', desc: 'We understand the human before the problem.' },
      { title: 'Compelling ROI', desc: 'Every engagement should pay for itself, fast.' },
      { title: 'Seamless integration', desc: 'Fits into your world, not the other way around.' },
      { title: 'Relentless momentum', desc: "We don't slow down after kickoff." },
    ],
  },
  {
    label: 'AI Acceleration',
    points: [
      { title: 'AI-powered acceleration', desc: 'Speed with intent, not automation for its own sake.' },
      { title: 'People + Process + Technology', desc: 'The intersection where transformation happens.' },
      { title: 'Solvers who take responsibility', desc: 'We own the outcome, not just the output.' },
      { title: 'Producers who deliver', desc: 'Work ships, value lands, impact is felt.' },
    ],
  },
];

const LIFECYCLE = [
  {
    num: '01',
    title: 'Discover',
    path: '/discover',
    summary: 'Identify high-ROI AI use cases, prototype rapidly, and establish enterprise governance.',
  },
  {
    num: '02',
    title: 'Build',
    path: '/build',
    summary: 'Fine-tune models, engineer agentic workflows, and host secure cloud or on-prem inference.',
  },
  {
    num: '03',
    title: 'Operate',
    path: '/operate',
    summary: 'Run responsible AI evaluations, telemetry observability, and scalable LLMOps in production.',
  },
];

export default function Home() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);
  const [pillStyle, setPillStyle] = useState({ left: 0, width: 0, ready: false });

  useEffect(() => {
    const updatePill = () => {
      const btn = tabRefs.current[active];
      if (!btn) return;
      setPillStyle({
        left: btn.offsetLeft,
        width: btn.offsetWidth,
        ready: true,
      });
    };
    updatePill();
    window.addEventListener('resize', updatePill, { passive: true });
    return () => window.removeEventListener('resize', updatePill);
  }, [active]);

  const handleTabKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = (idx + 1) % PANELS.length;
      setActive(next);
      tabRefs.current[next]?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = (idx - 1 + PANELS.length) % PANELS.length;
      setActive(prev);
      tabRefs.current[prev]?.focus();
    }
  };

  return (
    <main className="main-content">
      {/* ── HERO ── */}
      <section className="hero">
        <BlueprintCanvas />
        <div className="container hero-content">
          <h1 className="hero-title">
            <span className="line-mask">
              <span className="line-rise" style={{ '--i': 1 }}>
                AI that Builds,
              </span>
            </span>{' '}
            <span className="line-mask">
              <span className="line-rise" style={{ '--i': 2 }}>
                Values that Last
              </span>
            </span>
          </h1>

          <h2 className="hero-subtitle hero-stagger" style={{ '--i': 3 }}>
            An AI company that every outcome focused business can rely on.
          </h2>

          <p className="hero-stagger" style={{ '--i': 4 }}>
            We partner with teams to discover the right problems, build intelligent solutions, and deliver measurable outcomes at scale.
          </p>

          <div className="hero-actions hero-stagger" style={{ '--i': 5 }}>
            <MagneticButton
              href={`mailto:${GLOBAL.email}`}
              className="btn btn-primary"
              icon={
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              }
            >
              Build with us
            </MagneticButton>
            <MagneticButton to="/case-studies" className="btn btn-outline">
              See our work
            </MagneticButton>
          </div>
        </div>
      </section>

      {/* ── OUR PARTNERS BANNER ── */}
      <PartnersBanner />

      {/* ── WHAT DRIVES US ── */}
      <section className="section" style={{ paddingBottom: '48px' }}>
        <div className="container">
          <FadeIn>
            <div style={{ textAlign: 'center', marginBottom: '56px' }}>
              <span className="eyebrow">What drives us</span>
              <h2 style={{ maxWidth: '640px', margin: '0 auto 1rem' }}>
                The bridge between prototypes and production.
              </h2>
              <p style={{ maxWidth: '600px', margin: '0 auto' }}>
                Many can build a demo; few can engineer a secure, compliant, and reliable system
                that operates flawlessly at scale.
              </p>
            </div>

            {/* Tab strip with sliding pill */}
            <div className="home-tabs-wrapper">
              <div className="home-tabs" role="tablist" aria-label="Builders Force principles">
                {pillStyle.ready && (
                  <div
                    className="home-tabs-indicator"
                    aria-hidden="true"
                    style={{
                      transform: `translateX(${pillStyle.left}px)`,
                      width: `${pillStyle.width}px`,
                    }}
                  />
                )}
                {PANELS.map((panel, i) => (
                  <button
                    key={panel.label}
                    ref={(el) => (tabRefs.current[i] = el)}
                    type="button"
                    role="tab"
                    aria-selected={active === i}
                    tabIndex={active === i ? 0 : -1}
                    className={`home-tab-btn${active === i ? ' home-tab-btn--active' : ''}`}
                    onClick={() => setActive(i)}
                    onKeyDown={(e) => handleTabKeyDown(e, i)}
                  >
                    {panel.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Panel content */}
            <div key={active} className="home-tab-panel" role="tabpanel">
              {PANELS[active].points.map((pt, i) => (
                <InteractiveCard
                  key={pt.title}
                  className="home-tab-card"
                  style={{ animationDelay: `${i * 0.06}s` }}
                >
                  <div className="home-tab-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <polyline points="20 6 9 17 4 12"></polyline>
                    </svg>
                  </div>
                  <div className="home-tab-card-content">
                    <h3>{pt.title}</h3>
                    <p>{pt.desc}</p>
                  </div>
                </InteractiveCard>
              ))}
            </div>

            {/* Metrics strip */}
            <InteractiveCard className="home-metrics" tilt={false}>
              <div className="home-metric-item">
                <AnimatedMetric value="100%" />
                <p style={{ color: 'var(--slate-dark)', fontSize: '0.95rem', marginBottom: 0 }}>
                  Adoption in critical law enforcement systems.
                </p>
              </div>
              <div className="home-metric-divider" />
              <div className="home-metric-item">
                <AnimatedMetric value="<1%" />
                <p style={{ color: 'var(--slate-dark)', fontSize: '0.95rem', marginBottom: 0 }}>
                  Error rate in our proprietary data extraction pipelines.
                </p>
              </div>
            </InteractiveCard>
          </FadeIn>
        </div>
      </section>

      {/* ── DELIVERY LIFECYCLE STRIP ── */}
      <section className="section" style={{ paddingTop: '48px', paddingBottom: 0 }}>
        <div className="container">
          <FadeIn>
            <div className="lifecycle-header">
              <div>
                <span className="eyebrow">How we work</span>
                <h2 style={{ marginBottom: 0 }}>From discovery to production scale.</h2>
              </div>
              <Link to="/accelerators" className="work-card-link" style={{ marginTop: 0 }}>
                Explore Accelerators
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </Link>
            </div>

            <div className="grid-3">
              {LIFECYCLE.map((stage) => (
                <Link key={stage.path} to={stage.path} className="lifecycle-link-wrap">
                  <InteractiveCard className="card lifecycle-card">
                    <span className="lifecycle-num">{stage.num}</span>
                    <h3>{stage.title}</h3>
                    <p>{stage.summary}</p>
                    <span className="lifecycle-cta">
                      Explore {stage.title}
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <line x1="5" y1="12" x2="19" y2="12"></line>
                        <polyline points="12 5 19 12 12 19"></polyline>
                      </svg>
                    </span>
                  </InteractiveCard>
                </Link>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      <div style={{ width: '100%', lineHeight: 0, marginTop: '88px' }}>
        <svg className="wave-transition" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 120" preserveAspectRatio="none" style={{ width: '100%', display: 'block' }}>
          <path fill="var(--navy)" d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
        </svg>
      </div>
    </main>
  );
}

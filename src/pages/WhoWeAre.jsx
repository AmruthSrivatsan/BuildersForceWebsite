import React from 'react';
import { TEAM } from '../data/content';
import FadeIn from '../components/FadeIn';
import InteractiveCard from '../components/InteractiveCard';
import MagneticButton from '../components/MagneticButton';

export default function WhoWeAre() {
  return (
    <main className="main-content">
      <section className="section section-light" style={{ paddingBottom: '160px' }}>
        <div className="container">
          <FadeIn>
            <span className="eyebrow">Who we are</span>
            <h1>
              The minds behind <span className="brand-text">BUILDERS<span>FORCE</span></span>.
            </h1>
            <p style={{ maxWidth: '700px', marginBottom: '64px', fontSize: '1.25rem' }}>
              We are a team of builders, solvers, and partners who believe in execution over intent. Led by engineers with decades of experience, we combine empathy-led problem solving with deep technical expertise to deliver outcomes that actually matter.
            </p>
          </FadeIn>

          <div className="grid-2" style={{ gap: '40px' }}>
            {TEAM.map((member, idx) => (
              <FadeIn key={member.name} delay={idx * 100}>
                <InteractiveCard className="team-card" style={{ height: '100%' }}>
                  <div className="team-avatar-ring">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="team-card-img"
                      width="140"
                      height="140"
                    />
                  </div>
                  <div className="team-card-info">
                    <h3>{member.name}</h3>
                    <div className="team-role">{member.role}</div>
                    <p style={{ fontSize: '0.98rem', color: 'var(--slate-dark)', marginBottom: '28px' }}>{member.bio}</p>
                    <div style={{ display: 'flex', gap: '12px', justifyContent: 'center', flexWrap: 'wrap' }}>
                      <MagneticButton
                        href={member.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-outline"
                        style={{ padding: '10px 22px', fontSize: '0.9rem' }}
                      >
                        LinkedIn
                      </MagneticButton>
                      <MagneticButton
                        href={`mailto:${member.email}`}
                        className="btn btn-primary"
                        style={{ padding: '10px 22px', fontSize: '0.9rem' }}
                      >
                        Email
                      </MagneticButton>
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

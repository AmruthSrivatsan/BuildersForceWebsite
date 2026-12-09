import React from 'react';
import sarvamLogo from '../assets/partners/sarvam-logo.svg';
import sarvamWordmark from '../assets/partners/sarvam-wordmark.svg';
import timesInternetLogo from '../assets/partners/times-internet.png';
import atherLogo from '../assets/partners/ather.svg';
import cbiLogo from '../assets/partners/cbi.svg';
import ebekmedLogo from '../assets/partners/ebekmed.png';

const MARQUEE_PARTNERS = [
  {
    name: 'Times Internet',
    src: timesInternetLogo,
    className: 'partner-logo partner-logo--times',
  },
  {
    name: 'Ather Energy',
    src: atherLogo,
    className: 'partner-logo partner-logo--ather',
  },
  {
    name: 'Central Bureau of Investigation',
    src: cbiLogo,
    className: 'partner-logo partner-logo--cbi',
    caption: 'CBI India',
  },
  {
    name: 'EbekMed',
    src: ebekmedLogo,
    className: 'partner-logo partner-logo--ebek',
  },
];

function PartnerSet({ hidden = false }) {
  return (
    <div className="partners-track-group" aria-hidden={hidden || undefined}>
      {MARQUEE_PARTNERS.map((partner) => (
        <div key={partner.name} className="partner-item" title={partner.name}>
          <img
            src={partner.src}
            alt={hidden ? '' : partner.name}
            className={partner.className}
            loading="eager"
            decoding="async"
          />
          {partner.caption && <span className="partner-caption">{partner.caption}</span>}
        </div>
      ))}
    </div>
  );
}

export default function PartnersBanner() {
  return (
    <section className="partners-band" aria-label="Our Partners">
      <div className="partners-inner">
        <div className="partners-layout">
          {/* Permanently anchored Strategic Partner Spotlight: Sarvam */}
          <div className="partner-featured">
            <span className="partner-featured-label">Strategic AI Partner</span>
            <div className="partner-featured-mark" title="Sarvam AI">
              <img
                src={sarvamLogo}
                alt=""
                aria-hidden="true"
                className="partner-logo-sarvam"
                loading="eager"
                decoding="async"
              />
              <img
                src={sarvamWordmark}
                alt="Sarvam AI"
                className="partner-logo-sarvam-wordmark"
                loading="eager"
                decoding="async"
              />
            </div>
          </div>

          <div className="partners-divider" aria-hidden="true" />

          {/* Full-bleed Continuous Editorial Marquee for Ultrawide & All Viewports */}
          <div className="partners-marquee-col">
            <span className="partners-marquee-label">Trusted Across Enterprise &amp; Public Sector</span>
            <div className="partners-marquee-viewport">
              <div className="partners-marquee-track">
                {/* First half (4 sets) + Second identical half (4 sets) => seamless -50% loop even on 5K ultrawide */}
                <PartnerSet />
                <PartnerSet hidden />
                <PartnerSet hidden />
                <PartnerSet hidden />
                <PartnerSet hidden />
                <PartnerSet hidden />
                <PartnerSet hidden />
                <PartnerSet hidden />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

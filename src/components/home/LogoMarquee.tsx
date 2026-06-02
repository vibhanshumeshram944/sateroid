'use client';

import { PARTNERS } from '@/lib/content';

const logos = [...PARTNERS, ...PARTNERS, ...PARTNERS, ...PARTNERS]; // duplicate multiple times for a small partner list to ensure a seamless rolling loop

export default function LogoMarquee() {
  return (
    <section style={{ background: 'var(--color-navy)', padding: 'var(--section-py-sm) 0', overflow: 'hidden' }}>
      {/* Label */}
      <p style={{
        textAlign: 'center',
        fontFamily: "'DM Sans', sans-serif",
        fontSize: '0.8125rem',
        color: 'rgba(255,255,255,0.35)',
        marginBottom: '1.75rem',
        letterSpacing: '0.02em',
      }}>
        Trusted by industry leaders and academic institutions across India
      </p>

      {/* Marquee */}
      <div style={{ position: 'relative' }}>
        {/* Fade edges */}
        <div style={{
          position: 'absolute', top: 0, left: 0, width: '120px', height: '100%',
          background: 'linear-gradient(to right, var(--color-navy), transparent)',
          zIndex: 1, pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', top: 0, right: 0, width: '120px', height: '100%',
          background: 'linear-gradient(to left, var(--color-navy), transparent)',
          zIndex: 1, pointerEvents: 'none',
        }} />

        <div className="marquee-track" style={{ gap: '0' }}>
          {logos.map((partner, i) => (
            <div
              key={`${partner.name}-${i}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '0 3rem',
                borderRight: '1px solid rgba(255,255,255,0.06)',
                transition: 'opacity 200ms ease',
                cursor: 'default',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = '0.8')}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = '1')}
            >
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                opacity: 0.8,
                transition: 'opacity 200ms ease',
              }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.8')}
              >
                {/* @ts-ignore */}
                {partner.logo ? (
                  <img
                    /* @ts-ignore */
                    src={partner.logo}
                    alt={partner.name}
                    style={{ height: '32px', width: 'auto', objectFit: 'contain' }}
                  />
                ) : (
                  <div style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '6px',
                    background: 'rgba(255,255,255,0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <span style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontWeight: 700, fontSize: '0.6rem', color: 'white' }}>
                      {partner.logoPlaceholder}
                    </span>
                  </div>
                )}
                <span style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 500,
                  fontSize: '0.875rem',
                  color: 'white',
                  whiteSpace: 'nowrap',
                  marginLeft: '0.25rem',
                }}>
                  {partner.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

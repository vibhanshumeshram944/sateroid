'use client';

import SectionHeader from '@/components/ui/SectionHeader';
import RevealWrapper from '@/components/ui/RevealWrapper';
import { PARTNERS } from '@/lib/content';

export default function Partners() {
  return (
    <section style={{ background: 'white', padding: 'var(--section-py-md) 0' }}>
      <div className="container">
        <SectionHeader
          eyebrow="Our Partners"
          title="Backed by Trusted Partners"
          body="Strategic partnerships with industry and academic organisations that extend our reach and deepen our capability."
          centered
          light
        />

        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '2rem',
          flexWrap: 'wrap',
        }}>
          {PARTNERS.map((partner, i) => (
            <RevealWrapper key={partner.name} delay={i * 120}>
              <div
                className="partner-card"
                style={{
                  background: 'white',
                  border: '1px solid var(--border-light)',
                  borderRadius: 'var(--radius-lg)',
                  padding: '2.5rem 3.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '1rem',
                  minWidth: '260px',
                  cursor: 'default',
                  transition: 'all 350ms ease',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget;
                  el.style.filter = 'grayscale(0%) opacity(1)';
                  el.style.boxShadow = '0 0 0 1px rgba(0,212,200,0.25), 0 8px 32px rgba(0,212,200,0.12)';
                  el.style.borderColor = 'rgba(0,212,200,0.30)';
                  el.style.transform = 'translateY(-4px)';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget;
                  el.style.filter = 'grayscale(100%) opacity(0.35)';
                  el.style.boxShadow = 'none';
                  el.style.borderColor = 'var(--border-light)';
                  el.style.transform = 'translateY(0)';
                }}
              >
                {/* Logo */}
                <div style={{
                  width: '120px',
                  height: '80px',
                  borderRadius: '16px',
                  background: /* @ts-ignore */ partner.logo ? 'transparent' : 'linear-gradient(135deg, #071428 0%, #112847 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  border: /* @ts-ignore */ partner.logo ? 'none' : '1px solid rgba(0,212,200,0.15)',
                }}>
                  {/* @ts-ignore */}
                  {partner.logo ? (
                    <img 
                      /* @ts-ignore */
                      src={partner.logo} 
                      alt={partner.name} 
                      style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} 
                    />
                  ) : (
                    <span style={{
                      fontFamily: "'Bricolage Grotesque', sans-serif",
                      fontSize: '1.25rem',
                      fontWeight: 800,
                      color: 'var(--color-teal)',
                      letterSpacing: '-0.02em',
                    }}>
                      {partner.logoPlaceholder}
                    </span>
                  )}
                </div>

                <div style={{ textAlign: 'center' }}>
                  <p style={{
                    fontFamily: "'Bricolage Grotesque', sans-serif",
                    fontSize: '1rem',
                    fontWeight: 700,
                    color: 'var(--text-primary-light)',
                    marginBottom: '0.25rem',
                  }}>
                    {partner.name}
                  </p>
                  <p style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.65rem',
                    fontWeight: 600,
                    color: 'var(--color-teal)',
                    letterSpacing: '0.1em',
                    textTransform: 'uppercase',
                  }}>
                    {partner.type}
                  </p>
                </div>
              </div>
            </RevealWrapper>
          ))}
        </div>

        <RevealWrapper delay={300}>
          <p style={{
            textAlign: 'center',
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.8125rem',
            color: 'var(--text-secondary-light)',
            marginTop: '2.5rem',
            opacity: 0.6,
          }}>
            Partner logos are displayed with permission. Additional institutional partners in progress.
          </p>
        </RevealWrapper>
      </div>
    </section>
  );
}

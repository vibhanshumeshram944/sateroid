'use client';

import RevealWrapper from '@/components/ui/RevealWrapper';

const METRICS = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '500+', label: 'Professionals Trained' },
  { value: '10+', label: 'Academic Institutions' },
  { value: '4+', label: 'Domains of Expertise' },
];

export default function TrustStrip() {
  return (
    <section style={{ background: 'var(--color-navy)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)', padding: '1.5rem 0' }}>
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', flexWrap: 'wrap', gap: '0' }}>
          {METRICS.map((m, i) => (
            <RevealWrapper key={m.label} delay={i * 80}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <div style={{ textAlign: 'center', padding: '0.5rem 2.5rem' }}>
                  <span style={{
                    fontFamily: "'Bricolage Grotesque', sans-serif",
                    fontSize: 'clamp(1.375rem, 2.5vw, 1.75rem)',
                    fontWeight: 800,
                    color: 'var(--color-teal)',
                    letterSpacing: '-0.03em',
                    display: 'block',
                    lineHeight: 1.1,
                  }}>
                    {m.value}
                  </span>
                  <span style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '0.8125rem',
                    color: 'rgba(255,255,255,0.45)',
                    display: 'block',
                    marginTop: '2px',
                    whiteSpace: 'nowrap',
                  }}>
                    {m.label}
                  </span>
                </div>
                {i < METRICS.length - 1 && (
                  <div style={{ width: '1px', height: '36px', background: 'rgba(255,255,255,0.08)', flexShrink: 0 }} />
                )}
              </div>
            </RevealWrapper>
          ))}
        </div>
      </div>
      
    </section>
  );
}

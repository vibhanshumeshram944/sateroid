'use client';

import Link from 'next/link';
import RevealWrapper from '@/components/ui/RevealWrapper';

const MINI_STATS = [
  { value: '50+', label: 'Projects Delivered' },
  { value: '500+', label: 'Professionals Trained' },
  { value: '10+', label: 'Institution Partners' },
  { value: '4+', label: 'Domains of Expertise' },
];

export default function AboutSnapshot() {
  return (
    <section style={{ background: 'var(--color-navy)', padding: 'var(--section-py-lg) 0' }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '5rem',
          alignItems: 'center',
        }} className="about-grid">

          {/* Left — Copy */}
          <div>
            <RevealWrapper delay={0}>
              <p className="text-eyebrow" style={{ marginBottom: '0.875rem' }}>About Sateroid</p>
            </RevealWrapper>
            <RevealWrapper delay={80}>
              <h2 className="text-section-title" style={{ color: 'white', marginBottom: '1.5rem' }}>
                Next-Gen IoT & AI Company from Nagpur
              </h2>
            </RevealWrapper>
            <RevealWrapper delay={160}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '1.0625rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, marginBottom: '1.25rem' }}>
                Sateroid Innovations is a next-generation IoT and AI company delivering advanced embedded systems solutions. We bridge the gap between cutting-edge engineering research and real-world industrial deployment.
              </p>
            </RevealWrapper>
            <RevealWrapper delay={240}>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '1.0625rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, marginBottom: '2rem' }}>
                From hardware-level design to full-stack IoT deployments — and from industry consulting to academic training — we bring embedded systems expertise that turns ideas into measurable outcomes.
              </p>
            </RevealWrapper>

            <RevealWrapper delay={320}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                <Link href="/about" className="btn btn-primary" style={{ animation: 'none' }}>
                  Learn About Us →
                </Link>
                <Link href="/contact" className="btn btn-ghost">
                  Get in Touch
                </Link>
              </div>
            </RevealWrapper>
          </div>

          {/* Right — 2×2 mini stat tiles */}
          <RevealWrapper delay={200}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {MINI_STATS.map((stat, i) => (
                <div
                  key={stat.label}
                  style={{
                    background: 'var(--color-navy-mid)',
                    border: '1px solid var(--border-dark)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '2rem',
                    textAlign: 'center',
                    transition: 'border-color 200ms ease',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.borderColor = 'rgba(0,212,200,0.30)'}
                  onMouseLeave={(e) => e.currentTarget.style.borderColor = 'var(--border-dark)'}
                >
                  <div style={{
                    fontFamily: "'Bricolage Grotesque', sans-serif",
                    fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
                    fontWeight: 800,
                    color: 'var(--color-teal)',
                    letterSpacing: '-0.04em',
                    lineHeight: 1,
                    marginBottom: '0.5rem',
                  }}>
                    {stat.value}
                  </div>
                  <p style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '0.8125rem',
                    color: 'rgba(255,255,255,0.45)',
                    fontWeight: 500,
                    lineHeight: 1.4,
                  }}>
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </RevealWrapper>
        </div>
      </div>

      
    </section>
  );
}

'use client';

import { Factory, Leaf, Shield, GraduationCap } from 'lucide-react';
import Link from 'next/link';
import SectionHeader from '@/components/ui/SectionHeader';
import RevealWrapper from '@/components/ui/RevealWrapper';
import { INDUSTRIES } from '@/lib/content';

const ICONS: Record<string, React.ElementType> = { Factory, Leaf, Shield, GraduationCap };

export default function IndustriesServed() {
  return (
    <section style={{ background: 'white', padding: 'var(--section-py-lg) 0' }}>
      <div className="container">
        <SectionHeader
          eyebrow="Industries We Serve"
          title="Built for Your Industry"
          body="Specific solutions for the sectors that matter most — because generic doesn't cut it in embedded systems."
          centered
          light
        />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '1.5rem',
        }} className="industries-grid">
          {INDUSTRIES.map((industry, i) => {
            const Icon = ICONS[industry.icon] || Factory;
            return (
              <RevealWrapper key={industry.title} delay={i * 80}>
                <div
                  className="industry-card"
                  style={{
                    padding: '2.25rem',
                    borderRadius: 'var(--radius-lg)',
                    background: industry.accentBg,
                    borderLeft: `4px solid ${industry.accentColor}`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '1rem',
                    transition: 'all 250ms ease',
                    cursor: 'default',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.background = 'white';
                    e.currentTarget.style.boxShadow = 'var(--shadow-card-hover)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.background = industry.accentBg;
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                >
                  {/* Icon */}
                  <div style={{
                    width: '48px',
                    height: '48px',
                    borderRadius: 'var(--radius-md)',
                    background: `${industry.accentColor}15`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: industry.accentColor,
                  }}>
                    <Icon size={22} />
                  </div>

                  {/* Content */}
                  <div>
                    <h3 style={{
                      fontFamily: "'Bricolage Grotesque', sans-serif",
                      fontSize: '1.25rem',
                      fontWeight: 700,
                      color: 'var(--text-primary-light)',
                      lineHeight: 1.3,
                      marginBottom: '0.375rem',
                    }}>
                      {industry.title}
                    </h3>
                    <p style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      color: industry.accentColor,
                      letterSpacing: '0.06em',
                      marginBottom: '0.75rem',
                    }}>
                      {industry.painPoint}
                    </p>
                    <p style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '0.9375rem',
                      color: 'var(--text-secondary-light)',
                      lineHeight: 1.7,
                    }}>
                      {industry.body}
                    </p>
                  </div>

                  <Link
                    href={`/projects?filter=${industry.filter}`}
                    className="link-arrow"
                    style={{ color: industry.accentColor }}
                  >
                    {industry.cta} <span className="arrow">→</span>
                  </Link>
                </div>
              </RevealWrapper>
            );
          })}
        </div>
      </div>

      
    </section>
  );
}

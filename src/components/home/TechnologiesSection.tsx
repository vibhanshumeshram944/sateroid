'use client';

import { Cpu, CircuitBoard, Server, Code2, Code, Wifi, Layout, Brain, Eye, Factory } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import RevealWrapper from '@/components/ui/RevealWrapper';
import { TECHNOLOGIES } from '@/lib/content';

const ICONS: Record<string, React.ElementType> = {
  Cpu, CircuitBoard, Server, Code2, Code, Wifi, Layout, Brain, Eye, Factory,
};

const CATEGORY_COLORS: Record<string, string> = {
  Microcontrollers: '#00D4C8',
  Computing: '#00D4C8',
  Programming: '#F59E0B',
  Connectivity: '#00D4C8',
  Hardware: '#F59E0B',
  Intelligence: '#A78BFA',
  Applications: '#F59E0B',
};

export default function TechnologiesSection() {
  return (
    <section style={{ background: 'var(--color-off-white)', padding: 'var(--section-py-lg) 0', position: 'relative', overflow: 'hidden' }}>
      <div className="container">
        <SectionHeader
          eyebrow="Technical Capabilities"
          title="Technologies We Work With"
          body="A deep, production-proven stack across hardware, firmware, connectivity, and AI — powering solutions from prototype to deployment."
          centered
          light
        />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          gap: '1rem',
        }} className="tech-grid">
          {TECHNOLOGIES.map((tech, i) => {
            const Icon = ICONS[tech.icon] || Cpu;
            const color = CATEGORY_COLORS[tech.category] || '#00D4C8';
            return (
              <RevealWrapper key={tech.name} delay={i * 50}>
                <div
                  className="tech-item"
                  style={{
                    background: 'white',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.5rem 1.25rem',
                    border: '1px solid var(--border-light)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '0.875rem',
                    textAlign: 'center',
                    transition: 'all 250ms ease',
                    cursor: 'default',
                    position: 'relative',
                    overflow: 'hidden',
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.boxShadow = 'var(--shadow-card-hover)';
                    e.currentTarget.style.transform = 'translateY(-4px)';
                    e.currentTarget.style.borderColor = `${color}40`;
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = 'none';
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.borderColor = 'var(--border-light)';
                  }}
                >
                  {/* Icon container */}
                  <div style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '12px',
                    background: `${color}12`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color,
                    flexShrink: 0,
                  }}>
                    <Icon size={24} />
                  </div>

                  {/* Name */}
                  <p style={{
                    fontFamily: "'Bricolage Grotesque', sans-serif",
                    fontSize: '0.9375rem',
                    fontWeight: 700,
                    color: 'var(--text-primary-light)',
                    lineHeight: 1.3,
                  }}>
                    {tech.name}
                  </p>

                  {/* Category pill */}
                  <span style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: '0.6rem',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color,
                    background: `${color}10`,
                    padding: '2px 8px',
                    borderRadius: '9999px',
                    border: `1px solid ${color}25`,
                  }}>
                    {tech.category}
                  </span>

                  {/* Animated bottom border on hover */}
                  <div style={{
                    position: 'absolute',
                    bottom: 0,
                    left: 0,
                    width: '0%',
                    height: '2.5px',
                    background: `linear-gradient(90deg, ${color}, ${color}80)`,
                    transition: 'width 300ms ease',
                    borderRadius: '0 0 2px 2px',
                  }} className="tech-bar" />
                </div>
              </RevealWrapper>
            );
          })}
        </div>

        {/* Bottom note */}
        <RevealWrapper delay={600}>
          <p style={{
            textAlign: 'center',
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.875rem',
            color: 'var(--text-secondary-light)',
            marginTop: '2.5rem',
          }}>
            Applying these technologies across <strong>manufacturing, agriculture, safety, and academic</strong> sectors.
          </p>
        </RevealWrapper>
      </div>

      
    </section>
  );
}

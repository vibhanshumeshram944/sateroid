import Link from 'next/link';
import { Package, Cpu, Wifi, Zap, Monitor, Users } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import RevealWrapper from '@/components/ui/RevealWrapper';
import { SERVICES } from '@/lib/content';

const ICONS: Record<string, React.ElementType> = {
  Package, Cpu, Wifi, Zap, Monitor, Users,
};

export default function ServicesGrid() {
  return (
    <section style={{ background: 'var(--color-off-white)', padding: 'var(--section-py-lg) 0' }}>
      <div className="container">
        <SectionHeader
          eyebrow="Our Services"
          title="What We Offer"
          body="End-to-end embedded systems solutions — from product design and hardware development through wireless R&D and professional training."
          centered
          light
        />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1.5rem',
        }} className="services-grid">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon] || Cpu;
            return (
              <RevealWrapper key={service.id} delay={i * 60}>
                <div className="card-light" style={{ height: '100%', display: 'flex', flexDirection: 'column', padding: 0, overflow: 'hidden', cursor: 'default' }}>
                  {/* @ts-ignore */}
                  {service.image && (
                    <div style={{ width: '100%', height: '180px', background: 'var(--color-navy)', position: 'relative' }}>
                      <img 
                        /* @ts-ignore */
                        src={service.image} 
                        alt={service.title} 
                        style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.9 }} 
                      />
                    </div>
                  )}
                  
                  <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
                    {/* Icon */}
                    <div className="icon-container" style={{ marginTop: /* @ts-ignore */ service.image ? '-3.5rem' : '0', position: 'relative', zIndex: 2, background: 'white', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}>
                      <Icon size={22} />
                    </div>

                    {/* Label */}
                    <p style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: '0.65rem',
                      fontWeight: 600,
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: 'var(--color-teal)',
                    }}>
                      {service.label}
                    </p>

                    {/* Title */}
                    <h3 className="text-card-title" style={{ color: 'var(--text-primary-light)', marginTop: '-0.25rem' }}>
                      {service.title}
                    </h3>

                    {/* Body */}
                    <p style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '0.9375rem',
                      color: 'var(--text-secondary-light)',
                      lineHeight: 1.7,
                      flex: 1,
                    }}>
                      {service.shortDesc}
                    </p>

                    {/* CTA */}
                    <Link
                      href={`/services#${service.id}`}
                      className="link-arrow"
                      style={{ marginTop: 'auto' }}
                    >
                      Learn More <span className="arrow">→</span>
                    </Link>
                  </div>
                </div>
              </RevealWrapper>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <RevealWrapper delay={400}>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link href="/services" className="link-arrow" style={{ fontSize: '1rem' }}>
              Explore All Services <span className="arrow">→</span>
            </Link>
          </div>
        </RevealWrapper>
      </div>

      
    </section>
  );
}

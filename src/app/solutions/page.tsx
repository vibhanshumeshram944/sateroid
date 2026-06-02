import type { Metadata } from 'next';
import Link from 'next/link';
import CTABanner from '@/components/home/CTABanner';
import RevealWrapper from '@/components/ui/RevealWrapper';
import { INDUSTRIES } from '@/lib/content';
import { Factory, Leaf, Shield, GraduationCap, Check } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Industry Solutions | Sateroid Innovations',
  description: 'Specific embedded systems and IoT solutions for Manufacturing, Agriculture, Safety, and Academic sectors.',
};

const ICONS: Record<string, React.ElementType> = { Factory, Leaf, Shield, GraduationCap };

export default function SolutionsPage() {
  return (
    <>
      <section style={{ background: 'var(--color-navy)', padding: '10rem 0 6rem', position: 'relative', overflow: 'hidden' }}>
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <RevealWrapper>
            <p className="text-eyebrow" style={{ marginBottom: '1rem' }}>Domains</p>
          </RevealWrapper>
          <RevealWrapper delay={80}>
            <h1 className="text-section-title" style={{ color: 'white', maxWidth: '800px', margin: '0 auto 1.5rem', fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}>
              Built for Your Industry
            </h1>
          </RevealWrapper>
          <RevealWrapper delay={160}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '1.125rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, maxWidth: '640px', margin: '0 auto' }}>
              Generic hardware doesn't survive on the factory floor or out in the field. We build domain-specific solutions engineered for the exact environmental and operational constraints of your industry.
            </p>
          </RevealWrapper>
        </div>
      </section>

      <section style={{ background: 'var(--color-off-white)', padding: 'var(--section-py-lg) 0' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
          {INDUSTRIES.map((ind, i) => {
            const Icon = ICONS[ind.icon] || Factory;
            return (
              <RevealWrapper key={ind.title} delay={i * 100}>
                <div style={{
                  background: 'white',
                  borderRadius: 'var(--radius-xl)',
                  padding: '3rem',
                  border: '1px solid var(--border-light)',
                  borderLeft: `4px solid ${ind.accentColor}`,
                  boxShadow: 'var(--shadow-card-light)',
                  display: 'grid',
                  gridTemplateColumns: '1.5fr 1fr',
                  gap: '4rem',
                  alignItems: 'center',
                }} className="solution-card">
                  {/* Content */}
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                      <div style={{ width: '56px', height: '56px', borderRadius: '14px', background: ind.accentBg, color: ind.accentColor, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Icon size={28} />
                      </div>
                      <h2 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '2rem', fontWeight: 700, color: 'var(--text-primary-light)', lineHeight: 1.2 }}>
                        {ind.title}
                      </h2>
                    </div>

                    <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.8125rem', fontWeight: 600, color: ind.accentColor, letterSpacing: '0.06em', marginBottom: '1rem' }}>
                      Primary Challenge: {ind.painPoint}
                    </p>
                    
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '1.0625rem', color: 'var(--text-secondary-light)', lineHeight: 1.7, marginBottom: '2rem' }}>
                      {ind.body}
                    </p>

                    <Link href={`/projects?filter=${ind.filter}`} className="btn btn-navy">
                      {ind.cta}
                    </Link>
                  </div>

                  {/* Highlights Box */}
                  <div style={{ background: ind.accentBg, borderRadius: 'var(--radius-lg)', padding: '2rem' }}>
                    <h3 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-primary-light)', marginBottom: '1.25rem' }}>
                      Typical Applications
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      {/* Generating placeholder applications based on industry */}
                      {[
                        'Custom sensor node deployment',
                        'Real-time data dashboarding',
                        'Automated alert systems',
                        'Ruggedised hardware enclosures'
                      ].map(app => (
                        <div key={app} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                          <Check size={16} color={ind.accentColor} style={{ marginTop: '2px', flexShrink: 0 }} />
                          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.9375rem', color: 'var(--text-secondary-light)', fontWeight: 500 }}>
                            {app}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </RevealWrapper>
            );
          })}
        </div>
        
      </section>

      <CTABanner />
    </>
  );
}

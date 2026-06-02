import type { Metadata } from 'next';
import Link from 'next/link';
import { Check } from 'lucide-react';
import CTABanner from '@/components/home/CTABanner';
import SectionHeader from '@/components/ui/SectionHeader';
import RevealWrapper from '@/components/ui/RevealWrapper';
import { SERVICES } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';

export const metadata: Metadata = pageMetadata.services;

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section style={{ background: 'var(--color-navy)', padding: '10rem 0 6rem', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden="true" style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '50%', background: 'linear-gradient(to top, rgba(0,212,200,0.03) 0%, transparent 100%)', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <RevealWrapper>
            <p className="text-eyebrow" style={{ marginBottom: '1rem' }}>Our Capabilities</p>
          </RevealWrapper>
          <RevealWrapper delay={80}>
            <h1 className="text-section-title" style={{ color: 'white', maxWidth: '800px', margin: '0 auto 1.5rem', fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}>
              End-to-End Embedded Systems Solutions
            </h1>
          </RevealWrapper>
          <RevealWrapper delay={160}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '1.125rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, maxWidth: '640px', margin: '0 auto' }}>
              From initial product design and hardware prototyping to wireless R&D and professional engineering training. We build solutions that work in the real world.
            </p>
          </RevealWrapper>
        </div>
      </section>

      {/* Services List (Alternating Layout) */}
      <section style={{ background: 'var(--color-off-white)', padding: 'var(--section-py-lg) 0' }}>
        <div className="container" style={{ display: 'flex', flexDirection: 'column', gap: '6rem' }}>
          {SERVICES.map((s, i) => {
            const isEven = i % 2 === 0;
            return (
              <RevealWrapper key={s.id} delay={100}>
                <div
                  id={s.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '1fr 1fr',
                    gap: '4rem',
                    alignItems: 'center',
                    scrollMarginTop: '100px',
                  }}
                  className={`service-row ${isEven ? '' : 'reversed'}`}
                >
                  {/* Image/Visual side */}
                  <div className={`service-visual ${isEven ? 'order-1' : 'order-2'}`} style={{ order: isEven ? 1 : 2 }}>
                    <div style={{
                      width: '100%',
                      aspectRatio: '4/3',
                      borderRadius: 'var(--radius-xl)',
                      background: 'var(--color-navy)',
                      border: '1px solid var(--border-light)',
                      position: 'relative',
                      overflow: 'hidden',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      boxShadow: 'var(--shadow-card-light)'
                    }}>
                      {/* Abstract placeholder - will replace with real images later */}
                      <div aria-hidden="true" style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at center, rgba(0,212,200,0.1) 0%, transparent 60%)' }} />
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", color: 'rgba(255,255,255,0.2)', fontSize: '0.875rem', letterSpacing: '0.1em' }}>[ {s.label} VISUAL ]</span>
                    </div>
                  </div>

                  {/* Content side */}
                  <div className={`service-content ${isEven ? 'order-2' : 'order-1'}`} style={{ order: isEven ? 2 : 1 }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '4px 10px', borderRadius: '9999px', background: 'rgba(0,212,200,0.1)', border: '1px solid rgba(0,212,200,0.2)', marginBottom: '1.25rem' }}>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.1em', color: 'var(--color-teal)', textTransform: 'uppercase' }}>
                        {s.label}
                      </span>
                    </div>
                    <h2 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: 'clamp(1.75rem, 3vw, 2.25rem)', fontWeight: 700, color: 'var(--text-primary-light)', lineHeight: 1.2, marginBottom: '1rem' }}>
                      {s.title}
                    </h2>
                    <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '1.0625rem', color: 'var(--text-secondary-light)', lineHeight: 1.7, marginBottom: '2rem' }}>
                      {s.fullDesc}
                    </p>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem', marginBottom: '2.5rem' }}>
                      {s.features.map(feature => (
                        <div key={feature} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem' }}>
                          <div style={{ marginTop: '3px', color: 'var(--color-teal)' }}><Check size={16} /></div>
                          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.9375rem', color: 'var(--text-primary-light)', fontWeight: 500 }}>{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Link href={`/contact?service=${s.id}`} className="btn btn-navy">
                      {s.cta}
                    </Link>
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

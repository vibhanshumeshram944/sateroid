'use client';

import Link from 'next/link';
import { Phone } from 'lucide-react';
import { COMPANY } from '@/lib/content';
import RevealWrapper from '@/components/ui/RevealWrapper';

export default function CTABanner() {
  return (
    <section style={{
      background: 'linear-gradient(135deg, #00A89E 0%, #00D4C8 40%, #007A74 100%)',
      padding: 'var(--section-py-md) 0',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {/* Grid overlay */}
      <div aria-hidden="true" style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(4,13,30,0.1) 1px, transparent 1px),
          linear-gradient(90deg, rgba(4,13,30,0.1) 1px, transparent 1px)
        `,
        backgroundSize: '40px 40px',
        pointerEvents: 'none',
      }} />

      {/* Glow orbs */}
      <div aria-hidden="true" style={{
        position: 'absolute', top: '-50%', left: '-10%',
        width: '500px', height: '500px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div aria-hidden="true" style={{
        position: 'absolute', bottom: '-40%', right: '-5%',
        width: '400px', height: '400px', borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(4,13,30,0.15) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <RevealWrapper delay={0}>
          <p style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: '0.7rem',
            fontWeight: 600,
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'rgba(4,13,30,0.6)',
            marginBottom: '1rem',
          }}>
            Ready to Start?
          </p>
        </RevealWrapper>

        <RevealWrapper delay={80}>
          <h2 style={{
            fontFamily: "'Bricolage Grotesque', sans-serif",
            fontSize: 'clamp(2rem, 4vw, 3.25rem)',
            fontWeight: 800,
            color: 'var(--color-navy)',
            lineHeight: 1.1,
            letterSpacing: '-0.03em',
            marginBottom: '1.25rem',
          }}>
            Let's Build Something<br />That Actually Works.
          </h2>
        </RevealWrapper>

        <RevealWrapper delay={160}>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '1.0625rem',
            color: 'rgba(4,13,30,0.7)',
            lineHeight: 1.7,
            maxWidth: '540px',
            margin: '0 auto 2.5rem',
          }}>
            Whether you need an IoT deployment, a hardware prototype, or engineering training for your team — our 30-minute discovery call is free and commitment-free.
          </p>
        </RevealWrapper>

        <RevealWrapper delay={240}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            flexWrap: 'wrap',
          }}>
            <Link
              href="/contact"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '14px 28px',
                borderRadius: '9999px',
                background: 'var(--color-navy)',
                color: 'white',
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 600,
                fontSize: '0.9375rem',
                textDecoration: 'none',
                transition: 'all 150ms ease',
                boxShadow: '0 4px 16px rgba(4,13,30,0.3)',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.02)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(4,13,30,0.4)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 4px 16px rgba(4,13,30,0.3)'; }}
            >
              Enquire Now →
            </Link>

            <a
              href={`tel:${COMPANY.phoneTel}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '13px 27px',
                borderRadius: '9999px',
                background: 'transparent',
                border: '1.5px solid rgba(4,13,30,0.3)',
                color: 'var(--color-navy)',
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 600,
                fontSize: '0.9375rem',
                textDecoration: 'none',
                transition: 'all 150ms ease',
              }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(4,13,30,0.6)'; e.currentTarget.style.background = 'rgba(4,13,30,0.06)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(4,13,30,0.3)'; e.currentTarget.style.background = 'transparent'; }}
            >
              <Phone size={15} />
              {COMPANY.phone}
            </a>
          </div>
        </RevealWrapper>

        <RevealWrapper delay={320}>
          <p style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.8125rem',
            color: 'rgba(4,13,30,0.5)',
            marginTop: '1.5rem',
          }}>
            We respond within 24 hours · Your enquiry is confidential
          </p>
        </RevealWrapper>
      </div>
    </section>
  );
}

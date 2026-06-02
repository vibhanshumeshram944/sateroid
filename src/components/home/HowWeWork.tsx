import Link from 'next/link';
import SectionHeader from '@/components/ui/SectionHeader';
import RevealWrapper from '@/components/ui/RevealWrapper';
import { PROCESS_STEPS } from '@/lib/content';

export default function HowWeWork() {
  return (
    <section style={{ background: 'var(--color-navy)', padding: 'var(--section-py-lg) 0' }}>
      <div className="container">
        <SectionHeader
          eyebrow="Our Process"
          title="How We Work"
          body="A transparent, structured approach from your first call to final deployment."
          centered
        />

        <div className="process-steps" style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '1.25rem',
          position: 'relative',
          marginBottom: '3rem',
        }}>
          {PROCESS_STEPS.map((step, i) => (
            <RevealWrapper key={step.num} delay={i * 100}>
              <div className="process-step card-dark" style={{
                padding: '2.25rem',
                position: 'relative',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: '0.75rem',
              }}>
                {/* Arrow connector */}
                {i < PROCESS_STEPS.length - 1 && (
                  <div style={{
                    position: 'absolute',
                    right: '-0.875rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    zIndex: 2,
                    color: 'var(--color-teal)',
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    lineHeight: 1,
                  }} className="step-arrow">
                    →
                  </div>
                )}

                {/* Step number */}
                <span style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: '0.7rem',
                  fontWeight: 600,
                  letterSpacing: '0.12em',
                  color: 'var(--color-teal)',
                  textTransform: 'uppercase',
                }}>
                  {step.num}
                </span>

                {/* Title */}
                <h3 style={{
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: '1.125rem',
                  fontWeight: 700,
                  color: 'white',
                  lineHeight: 1.3,
                }}>
                  {step.title}
                </h3>

                {/* Body */}
                <p style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: '0.875rem',
                  color: 'rgba(255,255,255,0.58)',
                  lineHeight: 1.7,
                  flex: 1,
                }}>
                  {step.body}
                </p>

                {/* Milestone (revealed on hover) */}
                <div className="detail">
                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.375rem',
                    padding: '4px 10px',
                    borderRadius: '9999px',
                    background: 'rgba(0,212,200,0.10)',
                    border: '1px solid rgba(0,212,200,0.20)',
                    marginTop: '0.5rem',
                  }}>
                    <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: 'var(--color-teal)', flexShrink: 0 }} />
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.75rem', color: 'var(--color-teal)' }}>
                      {step.milestone}
                    </span>
                  </div>
                  <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.65rem', color: 'rgba(255,255,255,0.3)', marginTop: '0.5rem', letterSpacing: '0.06em' }}>
                    Duration: {step.duration}
                  </p>
                </div>
              </div>
            </RevealWrapper>
          ))}
        </div>

        {/* CTA */}
        <RevealWrapper delay={450}>
          <div style={{ textAlign: 'center' }}>
            <Link href="/contact" className="btn btn-primary">
              Start with a Discovery Call — Free, 30 Minutes
            </Link>
          </div>
        </RevealWrapper>
      </div>

      
    </section>
  );
}

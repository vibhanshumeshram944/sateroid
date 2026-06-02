'use client';

import RevealWrapper from '@/components/ui/RevealWrapper';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  body?: string;
  centered?: boolean;
  light?: boolean;
  maxWidth?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  body,
  centered = false,
  light = false,
  maxWidth = '640px',
}: SectionHeaderProps) {
  return (
    <div style={{ textAlign: centered ? 'center' : 'left', marginBottom: '3rem' }}>
      <RevealWrapper delay={0}>
        <p className="text-eyebrow" style={{ marginBottom: '0.875rem' }}>{eyebrow}</p>
      </RevealWrapper>
      <RevealWrapper delay={80}>
        <h2
          className="text-section-title"
          style={{
            color: light ? 'var(--text-primary-light)' : 'white',
            marginBottom: body ? '1rem' : 0,
            maxWidth: centered ? maxWidth : undefined,
            marginInline: centered ? 'auto' : undefined,
          }}
        >
          {title}
        </h2>
      </RevealWrapper>
      {body && (
        <RevealWrapper delay={160}>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '1.0625rem',
              lineHeight: 1.75,
              color: light ? 'var(--text-secondary-light)' : 'rgba(255,255,255,0.65)',
              maxWidth: centered ? maxWidth : '580px',
              marginInline: centered ? 'auto' : undefined,
            }}
          >
            {body}
          </p>
        </RevealWrapper>
      )}
    </div>
  );
}

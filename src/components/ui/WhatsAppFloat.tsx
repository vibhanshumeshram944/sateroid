'use client';

import { COMPANY } from '@/lib/content';
import { MessageCircle } from 'lucide-react';
import { useState } from 'react';

export default function WhatsAppFloat() {
  const [hovered, setHovered] = useState(false);

  return (
    <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 900, display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
      {/* Tooltip */}
      <div style={{
        background: 'var(--color-navy-mid)',
        border: '1px solid var(--border-dark)',
        borderRadius: '8px',
        padding: '0.5rem 0.875rem',
        fontFamily: "'DM Sans', sans-serif",
        fontSize: '0.8125rem',
        color: 'white',
        whiteSpace: 'nowrap',
        opacity: hovered ? 1 : 0,
        transform: hovered ? 'translateX(0)' : 'translateX(8px)',
        transition: 'all 200ms ease',
        pointerEvents: 'none',
      }}>
        Chat on WhatsApp
      </div>

      {/* Button */}
      <a
        href={COMPANY.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Sateroid on WhatsApp"
        className="whatsapp-float"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          width: '56px',
          height: '56px',
          borderRadius: '50%',
          background: '#25D366',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 20px rgba(37, 211, 102, 0.4)',
          transition: 'transform 200ms ease, box-shadow 200ms ease',
          transform: hovered ? 'scale(1.08)' : 'scale(1)',
        }}
      >
        <MessageCircle size={26} color="white" fill="white" />
      </a>
    </div>
  );
}

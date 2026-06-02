'use client';

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollUp = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <button
      onClick={scrollUp}
      aria-label="Scroll to top"
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '92px',
        zIndex: 899,
        width: '44px',
        height: '44px',
        borderRadius: '50%',
        background: 'var(--color-navy-mid)',
        border: '1px solid var(--border-dark)',
        color: 'rgba(255,255,255,0.6)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        cursor: 'pointer',
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0)' : 'translateY(12px)',
        transition: 'all 250ms ease',
        pointerEvents: visible ? 'auto' : 'none',
      }}
      onMouseEnter={(e) => { e.currentTarget.style.color = 'var(--color-teal)'; e.currentTarget.style.borderColor = 'rgba(0,212,200,0.4)'; }}
      onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; e.currentTarget.style.borderColor = 'var(--border-dark)'; }}
    >
      <ArrowUp size={18} />
    </button>
  );
}

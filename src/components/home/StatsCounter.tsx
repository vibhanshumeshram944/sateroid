'use client';

import { useEffect, useRef, useState } from 'react';
import { STATS } from '@/lib/content';

function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

function Counter({ target, suffix, delay }: { target: number; suffix: string; delay: number }) {
  const [count, setCount] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started) {
          setStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setCount(target);
      return;
    }

    const DURATION = 2000;
    let start: number | null = null;
    const timeout = setTimeout(() => {
      function update(now: number) {
        if (!start) start = now;
        const elapsed = Math.min((now - start) / DURATION, 1);
        setCount(Math.floor(easeOutExpo(elapsed) * target));
        if (elapsed < 1) requestAnimationFrame(update);
        else setCount(target);
      }
      requestAnimationFrame(update);
    }, delay);

    return () => clearTimeout(timeout);
  }, [started, target, delay]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

export default function StatsCounter() {
  return (
    <section style={{ background: 'var(--color-deep-space)', padding: 'var(--section-py-md) 0', position: 'relative', overflow: 'hidden' }}>
      {/* Circuit overlay */}
      <div className="circuit-overlay" aria-hidden="true" />

      {/* Subtle radial glow */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at 50% 50%, rgba(0,212,200,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)' }} className="stats-grid">
          {STATS.map((stat, i) => (
            <div
              key={stat.label}
              style={{
                textAlign: 'center',
                padding: '2rem 1rem',
                borderRight: i < STATS.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none',
              }}
              className="stat-tile"
            >
              <div style={{
                fontFamily: "'Bricolage Grotesque', sans-serif",
                fontSize: 'clamp(3rem, 6vw, 4.5rem)',
                fontWeight: 800,
                color: 'var(--color-teal)',
                letterSpacing: '-0.04em',
                lineHeight: 1,
                marginBottom: '0.75rem',
              }}>
                <Counter target={stat.value} suffix={stat.suffix} delay={i * 150} />
              </div>
              <p style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.9rem',
                fontWeight: 500,
                color: 'rgba(255,255,255,0.55)',
                letterSpacing: '0.03em',
                lineHeight: 1.4,
                maxWidth: '160px',
                margin: '0 auto',
              }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      
    </section>
  );
}

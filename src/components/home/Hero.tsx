'use client';

import Link from 'next/link';
import { ArrowRight, ChevronDown, Star } from 'lucide-react';
import ParticleCanvas from '@/components/ui/ParticleCanvas';

export default function Hero() {
  return (
    <section
      id="hero"
      style={{
        position: 'relative',
        minHeight: '100svh',
        background: 'var(--color-deep-space)',
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        paddingTop: '72px',
      }}
    >
      {/* Particle Canvas */}
      <ParticleCanvas />

      {/* Radial gradient glow */}
      <div aria-hidden="true" style={{
        position: 'absolute',
        top: '20%',
        right: '15%',
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,212,200,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div aria-hidden="true" style={{
        position: 'absolute',
        bottom: '10%',
        left: '10%',
        width: '400px',
        height: '400px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,212,200,0.04) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, paddingTop: '4rem', paddingBottom: '4rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '4rem',
          alignItems: 'center',
        }} className="hero-grid">

          {/* Left — Text Content */}
          <div>
            {/* Eyebrow */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '6px 14px',
              borderRadius: '9999px',
              border: '1px solid rgba(0,212,200,0.25)',
              background: 'rgba(0,212,200,0.06)',
              marginBottom: '1.75rem',
              animation: 'fadeInUp 500ms ease both',
              animationDelay: '0ms',
            }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--color-teal)', display: 'inline-block', animation: 'blink 1.5s ease infinite' }} />
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-teal)' }}>
                Embedded Systems Engineering · Nagpur, India
              </span>
            </div>

            {/* Headline */}
            <h1 style={{
              fontFamily: "'Bricolage Grotesque', sans-serif",
              fontSize: 'clamp(2.8rem, 5.5vw, 5rem)',
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: '-0.03em',
              marginBottom: '1.5rem',
              animation: 'fadeInUp 700ms ease both',
              animationDelay: '150ms',
            }}>
              <span style={{ color: 'white', display: 'block' }}>Where Embedded</span>
              <span style={{ color: 'white', display: 'block' }}>Systems Meet</span>
              <span style={{ color: 'var(--color-teal)', display: 'block' }}>Real-World Results.</span>
            </h1>

            {/* Subtext */}
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '1.125rem',
              lineHeight: 1.75,
              color: 'rgba(255,255,255,0.65)',
              maxWidth: '480px',
              marginBottom: '2.25rem',
              animation: 'fadeInUp 600ms ease both',
              animationDelay: '300ms',
            }}>
              Engineering solutions for industry.<br />
              Training programs for academia.<br />
              Both delivered from Nagpur.
            </p>

            {/* CTA Row */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              flexWrap: 'wrap',
              marginBottom: '1.25rem',
              animation: 'fadeInUp 600ms ease both',
              animationDelay: '450ms',
            }}>
              <Link href="/contact" className="btn btn-primary">
                Schedule a Free Consultation
                <ArrowRight size={16} />
              </Link>
              <Link href="/projects" className="btn btn-ghost">
                See Our Projects
              </Link>
            </div>

            {/* Micro-copy */}
            <p style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '0.75rem',
              color: 'rgba(255,255,255,0.38)',
              marginBottom: '1.75rem',
              animation: 'fadeInUp 500ms ease both',
              animationDelay: '550ms',
            }}>
              30-minute call · No commitment required
            </p>

            {/* Trust Bar */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              animation: 'fadeInUp 500ms ease both',
              animationDelay: '650ms',
            }}>
              <div style={{ display: 'flex', gap: '2px' }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="#F59E0B" color="#F59E0B" />
                ))}
              </div>
              <span style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: '0.8125rem',
                color: 'rgba(255,255,255,0.50)',
              }}>
                Trusted by 10+ academic institutions &amp; 50+ industry clients across India
              </span>
            </div>
          </div>

          {/* Right — PCB Illustration */}
          <div
            className="hero-illustration"
            aria-hidden="true"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              animation: 'fadeInUp 800ms ease both',
              animationDelay: '200ms',
            }}
          >
            <div className="pcb-illustration" style={{ position: 'relative', width: '100%', maxWidth: '480px' }}>
              {/* Main PCB board */}
              <svg viewBox="0 0 480 380" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: 'auto' }}>
                {/* Board background */}
                <rect x="20" y="20" width="440" height="340" rx="16" fill="#0B1F3A" stroke="rgba(0,212,200,0.15)" strokeWidth="1.5"/>
                
                {/* Grid lines */}
                {[60,120,180,240,300,360,420].map(x => (
                  <line key={`vl-${x}`} x1={x} y1="20" x2={x} y2="360" stroke="rgba(0,212,200,0.04)" strokeWidth="1"/>
                ))}
                {[60,120,180,240,300].map(y => (
                  <line key={`hl-${y}`} x1="20" y1={y} x2="460" y2={y} stroke="rgba(0,212,200,0.04)" strokeWidth="1"/>
                ))}

                {/* Traces */}
                <path d="M60 120 L120 120 L120 180 L240 180" stroke="#00D4C8" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
                <path d="M240 180 L300 180 L300 120 L380 120" stroke="#00D4C8" strokeWidth="2" strokeLinecap="round" opacity="0.6"/>
                <path d="M120 240 L180 240 L180 300 L300 300" stroke="#00D4C8" strokeWidth="1.5" strokeLinecap="round" opacity="0.4"/>
                <path d="M60 60 L200 60 L200 100" stroke="rgba(0,212,200,0.5)" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M380 60 L380 100 L420 100 L420 240" stroke="rgba(0,212,200,0.4)" strokeWidth="1.5" strokeLinecap="round"/>
                <path d="M60 300 L100 300 L100 240 L180 240" stroke="rgba(0,212,200,0.35)" strokeWidth="1.5" strokeLinecap="round"/>

                {/* Main IC chip */}
                <rect x="190" y="130" width="100" height="100" rx="6" fill="#071428" stroke="#00D4C8" strokeWidth="1.5" opacity="0.9"/>
                <rect x="200" y="140" width="80" height="80" rx="4" fill="rgba(0,212,200,0.05)" stroke="rgba(0,212,200,0.2)" strokeWidth="1"/>
                <text x="240" y="178" textAnchor="middle" fill="rgba(0,212,200,0.7)" fontSize="8" fontFamily="JetBrains Mono">MCU</text>
                <text x="240" y="190" textAnchor="middle" fill="rgba(0,212,200,0.4)" fontSize="6" fontFamily="JetBrains Mono">ESP32</text>
                {/* IC pins */}
                {[145,160,175,195,210].map((y, i) => (
                  <g key={`pin-l-${i}`}>
                    <rect x="180" y={y} width="10" height="4" rx="1" fill="#00D4C8" opacity="0.5"/>
                    <rect x="290" y={y} width="10" height="4" rx="1" fill="#00D4C8" opacity="0.5"/>
                  </g>
                ))}
                {[205,225,245,265].map((x, i) => (
                  <g key={`pin-t-${i}`}>
                    <rect x={x} y="120" width="4" height="10" rx="1" fill="#00D4C8" opacity="0.5"/>
                    <rect x={x} y="230" width="4" height="10" rx="1" fill="#00D4C8" opacity="0.5"/>
                  </g>
                ))}

                {/* Capacitors */}
                <rect x="60" y="100" width="24" height="40" rx="4" fill="#071428" stroke="rgba(0,212,200,0.4)" strokeWidth="1.2"/>
                <line x1="72" y1="108" x2="72" y2="132" stroke="rgba(0,212,200,0.3)" strokeWidth="1"/>
                <rect x="356" y="100" width="24" height="40" rx="4" fill="#071428" stroke="rgba(0,212,200,0.4)" strokeWidth="1.2"/>

                {/* Resistors */}
                {[100, 140, 180, 220].map((x, i) => (
                  <g key={`res-${i}`}>
                    <rect x={x} y="60" width="20" height="8" rx="2" fill="#112847" stroke="rgba(0,212,200,0.3)" strokeWidth="1"/>
                    <line x1={x} y1="64" x2={x-8} y2="64" stroke="rgba(0,212,200,0.4)" strokeWidth="1"/>
                    <line x1={x+20} y1="64" x2={x+28} y2="64" stroke="rgba(0,212,200,0.4)" strokeWidth="1"/>
                  </g>
                ))}

                {/* Connector header */}
                <rect x="40" y="200" width="12" height="80" rx="2" fill="#112847" stroke="rgba(0,212,200,0.35)" strokeWidth="1"/>
                {[210,225,240,255,265,275].map((y, i) => (
                  <circle key={`conn-${i}`} cx="46" cy={y} r="3" fill="rgba(0,212,200,0.15)" stroke="rgba(0,212,200,0.5)" strokeWidth="1"/>
                ))}

                {/* Antenna */}
                <path d="M400 60 L400 40 M390 45 L400 40 L410 45" stroke="#00D4C8" strokeWidth="1.5" strokeLinecap="round" opacity="0.7"/>
                <circle cx="400" cy="60" r="4" fill="rgba(0,212,200,0.2)" stroke="#00D4C8" strokeWidth="1" opacity="0.7"/>

                {/* Corner mounting holes */}
                {[[40,40],[440,40],[40,340],[440,340]].map(([cx,cy], i) => (
                  <g key={`hole-${i}`}>
                    <circle cx={cx} cy={cy} r="8" fill="none" stroke="rgba(0,212,200,0.15)" strokeWidth="1.5"/>
                    <circle cx={cx} cy={cy} r="3" fill="rgba(0,212,200,0.08)"/>
                  </g>
                ))}

                {/* Animated glowing nodes */}
                <circle cx="120" cy="120" r="4" fill="#00D4C8" opacity="0.8">
                  <animate attributeName="opacity" values="0.8;0.2;0.8" dur="2s" repeatCount="indefinite"/>
                </circle>
                <circle cx="300" cy="120" r="4" fill="#00D4C8" opacity="0.6">
                  <animate attributeName="opacity" values="0.6;0.15;0.6" dur="2.5s" repeatCount="indefinite" begin="0.5s"/>
                </circle>
                <circle cx="240" cy="180" r="5" fill="#00D4C8" opacity="0.5">
                  <animate attributeName="opacity" values="0.5;0.1;0.5" dur="3s" repeatCount="indefinite" begin="1s"/>
                </circle>
                <circle cx="180" cy="240" r="3" fill="#F59E0B" opacity="0.7">
                  <animate attributeName="opacity" values="0.7;0.2;0.7" dur="2.2s" repeatCount="indefinite" begin="0.3s"/>
                </circle>
                <circle cx="300" cy="300" r="3" fill="#00D4C8" opacity="0.6">
                  <animate attributeName="opacity" values="0.6;0.1;0.6" dur="1.8s" repeatCount="indefinite" begin="0.8s"/>
                </circle>

                {/* Teal glow overlay */}
                <rect x="20" y="20" width="440" height="340" rx="16" fill="none" stroke="#00D4C8" strokeWidth="0.5" opacity="0.3"/>
              </svg>

              {/* Floating badges */}
              <div style={{
                position: 'absolute',
                top: '10%',
                right: '-5%',
                background: 'var(--color-navy-mid)',
                border: '1px solid rgba(0,212,200,0.25)',
                borderRadius: '12px',
                padding: '0.625rem 0.875rem',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                backdropFilter: 'blur(10px)',
                animation: 'float 3.5s ease-in-out infinite',
                animationDelay: '0.5s',
              }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#22c55e' }} />
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.65rem', color: 'rgba(255,255,255,0.8)', letterSpacing: '0.05em' }}>SYSTEM ONLINE</span>
              </div>

              <div style={{
                position: 'absolute',
                bottom: '15%',
                left: '-8%',
                background: 'var(--color-navy-mid)',
                border: '1px solid rgba(0,212,200,0.2)',
                borderRadius: '12px',
                padding: '0.625rem 0.875rem',
                backdropFilter: 'blur(10px)',
                animation: 'float 4s ease-in-out infinite',
                animationDelay: '1s',
              }}>
                <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem', color: 'var(--color-teal)', letterSpacing: '0.06em', marginBottom: '2px' }}>FIRMWARE v2.4.1</p>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.7rem', color: 'rgba(255,255,255,0.5)' }}>Build Successful ✓</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div style={{
        position: 'absolute',
        bottom: '2rem',
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '0.25rem',
        animation: 'fadeInUp 500ms ease both',
        animationDelay: '800ms',
      }}>
        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem', color: 'rgba(255,255,255,0.25)', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Scroll</span>
        <ChevronDown size={16} color="rgba(255,255,255,0.25)" style={{ animation: 'float 2s ease-in-out infinite' }} />
      </div>

      
    </section>
  );
}

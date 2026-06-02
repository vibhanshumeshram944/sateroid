'use client';

import Link from 'next/link';
import { Phone, Mail, MapPin, Globe } from 'lucide-react';
import { COMPANY, SERVICES, INDUSTRIES } from '@/lib/content';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer style={{ background: 'var(--color-deep-space)', borderTop: '1px solid var(--border-dark)' }}>
      {/* Main Footer Grid */}
      <div className="container" style={{ paddingTop: '4rem', paddingBottom: '3rem' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: '3rem',
        }}
          className="footer-grid"
        >
          {/* Column 1 — Brand */}
          <div>
            {/* Logo */}
            <Link href="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none', marginBottom: '1.25rem' }}>
              <img 
                src={COMPANY.logoLight} 
                alt={COMPANY.name} 
                style={{ height: '44px', width: 'auto', objectFit: 'contain' }} 
              />
            </Link>

            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.875rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, marginBottom: '1.5rem', maxWidth: '260px' }}>
              Nagpur-based next-gen IoT/AI company specialising in embedded systems, product design, hardware development, and wireless technology solutions.
            </p>

            {/* Contact Info */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem', marginBottom: '1.5rem' }}>
              {[
                { icon: Phone, text: COMPANY.phone, href: `tel:${COMPANY.phoneTel}` },
                { icon: Mail, text: COMPANY.email, href: `mailto:${COMPANY.email}` },
                { icon: MapPin, text: COMPANY.address, href: '#' },
                { icon: Globe, text: COMPANY.website, href: 'https://www.sateroid.com' },
              ].map(({ icon: Icon, text, href }) => (
                <a key={text} href={href} style={{
                  display: 'flex', alignItems: 'flex-start', gap: '0.5rem',
                  color: 'rgba(255,255,255,0.45)', fontSize: '0.8125rem',
                  fontFamily: "'DM Sans', sans-serif", textDecoration: 'none',
                  transition: 'color 150ms ease',
                }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.8)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.45)'}
                >
                  <Icon size={14} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--color-teal)' }} />
                  {text}
                </a>
              ))}
            </div>

            {/* Social Icons */}
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {[
                { 
                  label: 'LinkedIn (coming soon)', 
                  href: COMPANY.social.linkedin,
                  icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                },
                { 
                  label: 'X Twitter (coming soon)', 
                  href: COMPANY.social.twitter,
                  icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
                },
                { 
                  label: 'YouTube (coming soon)', 
                  href: COMPANY.social.youtube,
                  icon: <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 7.1C2.5 7.1 2 9.5 2 12c0 2.5.5 4.9.5 4.9C3.1 18.5 5 19 12 19s8.9-.5 9.5-2.1c0 0 .5-2.4.5-4.9 0-2.5-.5-4.9-.5-4.9C20.9 5.5 19 5 12 5S3.1 5.5 2.5 7.1Z"/><path d="m9.7 15.3 6.6-3.3-6.6-3.3v6.6Z"/></svg>
                },
              ].map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  style={{
                    width: '36px', height: '36px', borderRadius: '8px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: 'rgba(255,255,255,0.4)',
                    transition: 'all 150ms ease',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = 'white'; e.currentTarget.style.borderColor = 'rgba(0,212,200,0.4)'; e.currentTarget.style.background = 'rgba(0,212,200,0.08)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.background = 'transparent'; }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 — Services */}
          <div>
            <h3 style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-teal)', marginBottom: '1.25rem' }}>
              Services
            </h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <Link href={`/services#${s.id}`} style={{
                    fontFamily: "'DM Sans', sans-serif", fontSize: '0.875rem',
                    color: 'rgba(255,255,255,0.5)', textDecoration: 'none',
                    transition: 'color 150ms ease',
                  }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.85)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Domains */}
          <div>
            <h3 style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-teal)', marginBottom: '1.25rem' }}>
              Domains
            </h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {['Industrial Solutions', 'Academic Solutions', 'Wireless & Automation', 'Safety Solutions'].map((domain) => (
                <li key={domain}>
                  <Link href="/solutions" style={{
                    fontFamily: "'DM Sans', sans-serif", fontSize: '0.875rem',
                    color: 'rgba(255,255,255,0.5)', textDecoration: 'none',
                    transition: 'color 150ms ease',
                  }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.85)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}
                  >
                    {domain}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Company */}
          <div>
            <h3 style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.7rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-teal)', marginBottom: '1.25rem' }}>
              Company
            </h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
              {[
                { label: 'About Sateroid', href: '/about' },
                { label: 'Projects', href: '/projects' },
                { label: 'Blog', href: '/blog' },
                { label: 'Testimonials', href: '/testimonials' },
                { label: 'Contact Us', href: '/contact' },
              ].map(({ label, href }) => (
                <li key={href}>
                  <Link href={href} style={{
                    fontFamily: "'DM Sans', sans-serif", fontSize: '0.875rem',
                    color: 'rgba(255,255,255,0.5)', textDecoration: 'none',
                    transition: 'color 150ms ease',
                  }}
                    onMouseEnter={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.85)'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}
                  >
                    {label}
                  </Link>
                </li>
              ))}
              {/* Careers with badge */}
              <li>
                <Link href="/career" style={{
                  display: 'flex', alignItems: 'center', gap: '0.5rem',
                  fontFamily: "'DM Sans', sans-serif", fontSize: '0.875rem',
                  color: 'rgba(255,255,255,0.5)', textDecoration: 'none',
                  transition: 'color 150ms ease',
                }}
                  onMouseEnter={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.85)'}
                  onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.5)'}
                >
                  Career
                  <span style={{
                    display: 'inline-flex', alignItems: 'center', gap: '4px',
                    padding: '2px 8px', borderRadius: '9999px',
                    background: 'rgba(0,212,200,0.12)', border: '1px solid rgba(0,212,200,0.25)',
                    fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem', letterSpacing: '0.08em',
                    color: 'var(--color-teal)', textTransform: 'uppercase', fontWeight: 600,
                  }}>
                    <span className="hiring-dot" style={{ width: '5px', height: '5px', background: 'var(--color-teal)', borderRadius: '50%', animation: 'blink 1.5s ease infinite' }} />
                    Hiring
                  </span>
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container" style={{ paddingTop: '1.25rem', paddingBottom: '1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.8rem', color: 'rgba(255,255,255,0.3)' }}>
            © {year} Sateroid Innovations Pvt. Ltd. All Rights Reserved.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            {[
              { label: 'Privacy Policy', href: '/privacy-policy' },
              { label: 'Terms of Use', href: '/terms-of-use' },
              { label: 'Accessibility', href: '#' },
            ].map(({ label, href }) => (
              <Link key={href} href={href} style={{
                fontFamily: "'DM Sans', sans-serif", fontSize: '0.8rem',
                color: 'rgba(255,255,255,0.3)', textDecoration: 'none',
                transition: 'color 150ms ease',
              }}
                onMouseEnter={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
                onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.3)'}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      
    </footer>
  );
}

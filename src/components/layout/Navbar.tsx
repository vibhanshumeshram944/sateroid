'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import { COMPANY } from '@/lib/content';

const NAV_LINKS = [
  { href: '/services', label: 'Services' },
  { href: '/projects', label: 'Projects' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <nav
        role="navigation"
        aria-label="Main navigation"
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          zIndex: 1000,
          height: scrolled ? '56px' : '72px',
          background: scrolled ? 'rgba(4, 13, 30, 0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
          transition: 'background 300ms ease, height 250ms ease, border-bottom 300ms ease, backdrop-filter 300ms ease',
        }}
      >
        <div
          className="container"
          style={{
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          {/* Logo */}
          <Link
            href="/"
            aria-label="Sateroid Innovations — Home"
            style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}
          >
            <img 
              src={COMPANY.logoLight} 
              alt={COMPANY.name} 
              style={{ height: '40px', width: 'auto', objectFit: 'contain' }} 
            />
          </Link>

          {/* Desktop Nav */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '2rem',
            }}
            className="hidden-mobile"
          >
            <ul style={{ display: 'flex', alignItems: 'center', gap: '2rem', listStyle: 'none' }}>
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: '0.9375rem',
                      fontWeight: 500,
                      color: 'rgba(255,255,255,0.75)',
                      textDecoration: 'none',
                      transition: 'color 150ms ease',
                      letterSpacing: '0.01em',
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.color = '#fff'}
                    onMouseLeave={(e) => e.currentTarget.style.color = 'rgba(255,255,255,0.75)'}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/contact" className="btn btn-primary btn-sm" style={{ animationDelay: '0s', animation: 'none' }}>
              Get a Free Quote
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              display: 'none',
              background: 'none',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              padding: '8px',
              borderRadius: '8px',
            }}
            className="show-mobile"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`mobile-menu-overlay ${mobileOpen ? 'open' : ''}`}
      >
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '3rem' }}>
          <Link href="/" onClick={() => setMobileOpen(false)} style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
            <img 
              src={COMPANY.logoLight} 
              alt={COMPANY.name} 
              style={{ height: '32px', width: 'auto', objectFit: 'contain' }} 
            />
          </Link>
          <button
            onClick={() => setMobileOpen(false)}
            aria-label="Close navigation menu"
            style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: '8px' }}
          >
            <X size={24} />
          </button>
        </div>

        {/* Nav Links */}
        <ul style={{ listStyle: 'none', flex: 1 }}>
          {NAV_LINKS.map((link, i) => (
            <li key={link.href} style={{ animationDelay: `${i * 50}ms` }}>
              <Link
                href={link.href}
                onClick={() => setMobileOpen(false)}
                style={{
                  display: 'block',
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: '1.75rem',
                  fontWeight: 700,
                  color: 'white',
                  textDecoration: 'none',
                  padding: '0.875rem 0',
                  borderBottom: '1px solid rgba(255,255,255,0.06)',
                  letterSpacing: '-0.02em',
                }}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile CTA */}
        <div style={{ paddingTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <Link href="/contact" className="btn btn-primary" style={{ justifyContent: 'center', animation: 'none' }} onClick={() => setMobileOpen(false)}>
            Get a Free Quote
          </Link>
          <a href={`tel:${COMPANY.phoneTel}`} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
            color: 'rgba(255,255,255,0.55)', fontFamily: "'DM Sans', sans-serif",
            fontSize: '0.875rem', textDecoration: 'none',
          }}>
            {COMPANY.phone}
          </a>
        </div>
      </div>

      <style jsx global>{`
        @media (max-width: 767px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 768px) {
          .show-mobile { display: none !important; }
          .hidden-mobile { display: flex !important; }
        }
      `}</style>
    </>
  );
}

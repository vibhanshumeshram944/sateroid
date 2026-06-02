'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import RevealWrapper from '@/components/ui/RevealWrapper';
import { TESTIMONIALS } from '@/lib/content';

export default function Testimonials() {
  const [[page, direction], setPage] = useState([0, 0]);
  const [isHovered, setIsHovered] = useState(false);

  const currentIndex = ((page % TESTIMONIALS.length) + TESTIMONIALS.length) % TESTIMONIALS.length;

  const paginate = (newDirection: number) => {
    setPage([page + newDirection, newDirection]);
  };

  // Auto-play
  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      paginate(1);
    }, 6000);
    return () => clearInterval(timer);
  }, [page, isHovered]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 40 : -40,
      opacity: 0,
      scale: 0.95,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 40 : -40,
      opacity: 0,
      scale: 0.95,
    })
  };

  return (
    <section style={{ background: 'var(--color-navy)', padding: 'var(--section-py-lg) 0', overflow: 'hidden' }}>
      <div className="container">
        <SectionHeader
          eyebrow="Client Testimonials"
          title="What Our Clients Say"
          body="Trusted by academic institutions and industrial clients across Maharashtra and beyond."
          centered
        />

        <RevealWrapper delay={100}>
          <div 
            style={{
              maxWidth: '850px',
              margin: '0 auto',
              position: 'relative',
              padding: '0 1rem',
            }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* Glowing background blob behind the card */}
            <div style={{
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: '100%',
              height: '100%',
              background: 'radial-gradient(ellipse at center, rgba(0,212,200,0.15) 0%, rgba(0,0,0,0) 70%)',
              filter: 'blur(40px)',
              zIndex: 0,
              pointerEvents: 'none',
            }} />

            {/* Main Carousel Card Container */}
            <div
              style={{
                background: 'linear-gradient(145deg, rgba(16,24,39,0.95) 0%, rgba(10,15,24,0.95) 100%)',
                border: '1px solid rgba(0,212,200,0.15)',
                borderRadius: 'var(--radius-xl)',
                padding: '3.5rem 5rem',
                minHeight: '300px',
                display: 'flex',
                alignItems: 'center',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 25px 50px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.05)',
                backdropFilter: 'blur(10px)',
                zIndex: 1,
              }}
            >
              {/* Animated decorative quote */}
              <motion.div 
                animate={{ rotate: [-2, 2, -2], opacity: [0.3, 0.5, 0.3] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                aria-hidden="true" 
                style={{
                  position: 'absolute',
                  top: '-1rem',
                  left: '1rem',
                  fontFamily: "'Bricolage Grotesque', sans-serif",
                  fontSize: '12rem',
                  fontWeight: 800,
                  background: 'linear-gradient(180deg, rgba(0,212,200,0.15) 0%, rgba(0,212,200,0) 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  lineHeight: 1,
                  userSelect: 'none',
                  pointerEvents: 'none',
                }}
              >
                "
              </motion.div>

              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.div
                  key={page}
                  custom={direction}
                  variants={variants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  style={{ width: '100%', position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', gap: '2.5rem' }}
                >
                  {/* Quote text */}
                  <blockquote style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '1.35rem',
                    lineHeight: 1.6,
                    color: 'rgba(255,255,255,0.9)',
                    fontWeight: 400,
                    margin: 0,
                    textAlign: 'center',
                    textShadow: '0 2px 10px rgba(0,0,0,0.3)',
                  }}>
                    "{TESTIMONIALS[currentIndex].quote}"
                  </blockquote>

                  {/* Author area */}
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                    {/* Glowing Separator Line */}
                    <div style={{ height: '2px', width: '40px', background: 'linear-gradient(90deg, transparent 0%, var(--color-teal) 50%, transparent 100%)' }} />
                    
                    <div style={{ textAlign: 'center' }}>
                      <p style={{
                        fontFamily: "'Bricolage Grotesque', sans-serif",
                        fontSize: '1.25rem',
                        fontWeight: 700,
                        color: 'white',
                        lineHeight: 1.2,
                        marginBottom: '0.375rem',
                        letterSpacing: '-0.01em',
                      }}>
                        {TESTIMONIALS[currentIndex].name}
                      </p>
                      
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                        <p style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: '0.875rem',
                          color: 'rgba(255,255,255,0.6)',
                          fontWeight: 500,
                        }}>
                          {TESTIMONIALS[currentIndex].title}
                        </p>
                        <span style={{ color: 'rgba(0,212,200,0.3)' }}>•</span>
                        <p style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: '0.75rem',
                          fontWeight: 700,
                          color: 'var(--color-teal)',
                          textTransform: 'uppercase',
                          letterSpacing: '0.05em',
                          background: 'rgba(0,212,200,0.1)',
                          padding: '0.25rem 0.75rem',
                          borderRadius: '9999px',
                          border: '1px solid rgba(0,212,200,0.2)',
                        }}>
                          {TESTIMONIALS[currentIndex].org}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation Arrows (Outside card) */}
            <button 
              onClick={() => paginate(-1)}
              style={{
                position: 'absolute',
                left: '-1.5rem',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: 'var(--color-navy)',
                border: '1px solid rgba(0,212,200,0.3)',
                color: 'var(--color-teal)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2), inset 0 0 10px rgba(0,212,200,0.1)',
                transition: 'all 300ms ease',
                zIndex: 2,
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(0,212,200,0.15)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--color-navy)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1)'; }}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={22} />
            </button>

            <button 
              onClick={() => paginate(1)}
              style={{
                position: 'absolute',
                right: '-1.5rem',
                top: '50%',
                transform: 'translateY(-50%)',
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                background: 'var(--color-navy)',
                border: '1px solid rgba(0,212,200,0.3)',
                color: 'var(--color-teal)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(0,0,0,0.2), inset 0 0 10px rgba(0,212,200,0.1)',
                transition: 'all 300ms ease',
                zIndex: 2,
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(0,212,200,0.15)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1.1)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'var(--color-navy)'; e.currentTarget.style.transform = 'translateY(-50%) scale(1)'; }}
              aria-label="Next testimonial"
            >
              <ChevronRight size={22} />
            </button>

            {/* Pagination Dots */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '0.625rem', marginTop: '2.5rem', position: 'relative', zIndex: 1 }}>
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setPage([idx, idx > currentIndex ? 1 : -1])}
                  style={{
                    width: currentIndex === idx ? '32px' : '10px',
                    height: '10px',
                    borderRadius: '5px',
                    background: currentIndex === idx ? 'var(--color-teal)' : 'rgba(255,255,255,0.15)',
                    border: 'none',
                    padding: 0,
                    cursor: 'pointer',
                    transition: 'all 400ms cubic-bezier(0.22, 1, 0.36, 1)',
                    boxShadow: currentIndex === idx ? '0 0 10px rgba(0,212,200,0.5)' : 'none',
                  }}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}

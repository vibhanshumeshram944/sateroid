'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown, Filter } from 'lucide-react';
import RevealWrapper from '@/components/ui/RevealWrapper';
import CTABanner from '@/components/home/CTABanner';
import { PROJECTS } from '@/lib/content';

const TAG_COLORS: Record<string, { bg: string; color: string }> = {
  teal:  { bg: 'rgba(0,212,200,0.12)',  color: 'var(--color-teal)' },
  amber: { bg: 'rgba(245,158,11,0.12)', color: '#F59E0B' },
  red:   { bg: 'rgba(239,68,68,0.12)',  color: '#EF4444' },
};

const GRADIENT_MAP: Record<string, string> = {
  teal:  'linear-gradient(135deg, #071428 0%, #0B2A3A 60%, rgba(0,212,200,0.08) 100%)',
  amber: 'linear-gradient(135deg, #071428 0%, #2A1F0B 60%, rgba(245,158,11,0.08) 100%)',
  red:   'linear-gradient(135deg, #071428 0%, #2A0B0B 60%, rgba(239,68,68,0.08) 100%)',
};

// Generate filters dynamically from projects
const FILTERS = ['All', ...Array.from(new Set(PROJECTS.map(p => p.industry)))];

export default function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [expanded, setExpanded] = useState<string | null>(null);

  const filteredProjects = activeFilter === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.industry === activeFilter);

  return (
    <>
      <section style={{ background: 'var(--color-navy)', padding: '10rem 0 6rem', position: 'relative', overflow: 'hidden' }}>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <RevealWrapper>
            <p className="text-eyebrow" style={{ marginBottom: '1rem' }}>Our Portfolio</p>
          </RevealWrapper>
          <RevealWrapper delay={80}>
            <h1 className="text-section-title" style={{ color: 'white', maxWidth: '800px', marginBottom: '1.5rem', fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}>
              Engineering Made Real
            </h1>
          </RevealWrapper>
          <RevealWrapper delay={160}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '1.125rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, maxWidth: '640px' }}>
              Explore our track record of successful embedded systems and IoT deployments across manufacturing, agriculture, safety, and academia.
            </p>
          </RevealWrapper>
        </div>
      </section>

      <section style={{ background: 'var(--color-off-white)', padding: 'var(--section-py-lg) 0', minHeight: '60vh' }}>
        <div className="container">
          {/* Filters */}
          <RevealWrapper delay={200}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary-light)', fontFamily: "'DM Sans', sans-serif", fontSize: '0.9375rem', fontWeight: 500, marginRight: '1rem' }}>
                <Filter size={18} /> Filter by:
              </div>
              {FILTERS.map(filter => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  style={{
                    padding: '8px 20px',
                    borderRadius: '9999px',
                    border: `1.5px solid ${activeFilter === filter ? 'var(--color-teal)' : 'var(--border-light)'}`,
                    background: activeFilter === filter ? 'var(--color-teal)' : 'white',
                    color: activeFilter === filter ? 'var(--color-navy)' : 'var(--text-secondary-light)',
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: '0.9375rem',
                    fontWeight: activeFilter === filter ? 600 : 500,
                    cursor: 'pointer',
                    transition: 'all 200ms ease',
                  }}
                >
                  {filter}
                </button>
              ))}
            </div>
          </RevealWrapper>

          {/* Projects Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }} className="projects-grid">
            {filteredProjects.map((project, i) => {
              const tagStyle = TAG_COLORS[project.tagColor] || TAG_COLORS.teal;
              const isExpanded = expanded === project.id;

              return (
                <RevealWrapper key={project.id} delay={i * 100}>
                  <div
                    style={{
                      background: 'white',
                      borderRadius: 'var(--radius-lg)',
                      overflow: 'hidden',
                      boxShadow: 'var(--shadow-card-light)',
                      border: `1px solid ${isExpanded ? 'rgba(0,212,200,0.25)' : 'transparent'}`,
                      transition: 'all 350ms ease',
                      transform: isExpanded ? 'translateY(-4px)' : 'translateY(0)',
                      cursor: 'pointer',
                    }}
                    onClick={() => setExpanded(isExpanded ? null : project.id)}
                  >
                    {/* Image Area */}
                    <div style={{
                      height: '200px',
                      background: GRADIENT_MAP[project.tagColor],
                      position: 'relative',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      overflow: 'hidden',
                    }}>
                      {/* Abstract circuit pattern */}
                      <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice">
                        <path d="M0 100 L80 100 L80 60 L160 60 L160 140 L240 140 L240 80 L320 80 L320 120 L400 120" stroke={project.tagColor === 'amber' ? '#F59E0B' : project.tagColor === 'red' ? '#EF4444' : '#00D4C8'} strokeWidth="1.5" fill="none" opacity="0.3"/>
                        <path d="M0 50 L60 50 L60 150 L140 150 L140 50 L220 50" stroke={project.tagColor === 'amber' ? '#F59E0B' : project.tagColor === 'red' ? '#EF4444' : '#00D4C8'} strokeWidth="1" fill="none" opacity="0.15"/>
                        {[60, 160, 240, 320].map((x, idx) => (
                          <circle key={idx} cx={x} cy={x < 200 ? 60 : 120} r="4" fill={project.tagColor === 'amber' ? '#F59E0B' : project.tagColor === 'red' ? '#EF4444' : '#00D4C8'} opacity="0.5"/>
                        ))}
                      </svg>

                      {/* Industry tag */}
                      <div style={{ position: 'absolute', top: '1rem', left: '1rem', display: 'flex', alignItems: 'center', gap: '0.375rem', padding: '4px 10px', borderRadius: '9999px', background: tagStyle.bg, border: `1px solid ${tagStyle.color}40` }}>
                        <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: tagStyle.color }} />
                        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem', fontWeight: 600, letterSpacing: '0.1em', color: tagStyle.color, textTransform: 'uppercase' }}>
                          {project.tag}
                        </span>
                      </div>
                      <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: '1.5rem' }}>
                        <h3 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.125rem', fontWeight: 700, color: 'white', lineHeight: 1.3 }}>
                          {project.title}
                        </h3>
                      </div>
                    </div>

                    {/* Card Body */}
                    <div style={{ padding: '1.5rem' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <div>
                          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem', color: 'rgba(239,68,68,0.8)', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.25rem' }}>Challenge</p>
                          <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.875rem', color: 'var(--text-secondary-light)', lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: isExpanded ? 'none' : 2, WebkitBoxOrient: 'vertical', overflow: isExpanded ? 'visible' : 'hidden' }}>
                            {project.challenge}
                          </p>
                        </div>
                        {isExpanded && (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.25rem' }}>
                            <div>
                              <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem', color: 'var(--color-teal)', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.25rem' }}>Solution</p>
                              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.875rem', color: 'var(--text-secondary-light)', lineHeight: 1.6 }}>{project.solution}</p>
                            </div>
                            <div>
                              <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem', color: '#F59E0B', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.375rem' }}>Technologies</p>
                              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                                {project.technologies.map(tech => (
                                  <span key={tech} style={{ padding: '3px 9px', borderRadius: '9999px', background: 'var(--color-off-white)', border: '1px solid var(--border-light)', fontFamily: "'DM Sans', sans-serif", fontSize: '0.75rem', color: 'var(--text-secondary-light)', fontWeight: 500 }}>
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            </div>
                            <div style={{ padding: '0.875rem', borderRadius: '10px', background: 'rgba(0,212,200,0.05)', border: '1px solid rgba(0,212,200,0.15)' }}>
                              <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem', color: 'var(--color-teal)', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.25rem' }}>Outcome</p>
                              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.875rem', color: 'var(--text-primary-light)', lineHeight: 1.6, fontStyle: 'italic', fontWeight: 500 }}>{project.outcome}</p>
                            </div>
                          </div>
                        )}
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.5rem' }}>
                          <button style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-teal)', fontFamily: "'DM Sans', sans-serif", fontSize: '0.8125rem', fontWeight: 500, padding: 0 }}>
                            <ChevronDown size={14} style={{ transition: 'transform 250ms ease', transform: isExpanded ? 'rotate(180deg)' : 'none' }} />
                            {isExpanded ? 'Show Less' : 'View Case Study'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </RevealWrapper>
              );
            })}
          </div>
          {filteredProjects.length === 0 && (
            <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-secondary-light)', fontFamily: "'DM Sans', sans-serif" }}>
              No projects found for this category.
            </div>
          )}
        </div>
        
      </section>

      <CTABanner />
    </>
  );
}

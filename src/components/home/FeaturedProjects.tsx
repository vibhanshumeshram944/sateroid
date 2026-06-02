'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import RevealWrapper from '@/components/ui/RevealWrapper';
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

export default function FeaturedProjects() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section style={{ background: 'var(--color-off-white)', padding: 'var(--section-py-lg) 0' }}>
      <div className="container">
        <SectionHeader
          eyebrow="Our Work"
          title="Engineering Made Real"
          body="From IoT monitoring to smart safety devices — embedded systems solutions deployed across India."
          centered
          light
        />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1.5rem',
        }} className="projects-grid">
          {PROJECTS.map((project, i) => {
            const tagStyle = TAG_COLORS[project.tagColor] || TAG_COLORS.teal;
            const isExpanded = expanded === project.id;

            return (
              <RevealWrapper key={project.id} delay={i * 100}>
                <div 
                  style={{ display: 'flex', flexDirection: 'column', gap: '1rem', cursor: 'pointer' }}
                  onClick={() => setExpanded(isExpanded ? null : project.id)}
                >
                  {/* Header (Above the block) */}
                  <div style={{ padding: '0 0.5rem' }}>
                    {/* Industry tag */}
                    <div style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.375rem',
                      padding: '4px 10px',
                      borderRadius: '9999px',
                      background: tagStyle.bg,
                      border: `1px solid ${tagStyle.color}40`,
                      marginBottom: '0.75rem',
                    }}>
                      <span style={{ width: '5px', height: '5px', borderRadius: '50%', background: tagStyle.color }} />
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem', fontWeight: 600, letterSpacing: '0.1em', color: tagStyle.color, textTransform: 'uppercase' }}>
                        {project.tag}
                      </span>
                    </div>

                    {/* Project title */}
                    <h3 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary-light)', lineHeight: 1.3 }}>
                      {project.title}
                    </h3>
                  </div>

                  {/* Card Block */}
                  <div
                    style={{
                      background: 'white',
                      borderRadius: 'var(--radius-lg)',
                      overflow: 'hidden',
                      boxShadow: 'var(--shadow-card-light)',
                      border: `1px solid ${isExpanded ? 'rgba(0,212,200,0.25)' : 'transparent'}`,
                      transition: 'all 350ms ease',
                      transform: isExpanded ? 'translateY(-4px)' : 'translateY(0)',
                    }}
                  >
                    {/* Image Area (No Overlays) */}
                    <div style={{
                      height: '220px',
                      background: GRADIENT_MAP[project.tagColor],
                      position: 'relative',
                      overflow: 'hidden',
                    }}>
                      {/* @ts-ignore */}
                      {project.image ? (
                        <img 
                          /* @ts-ignore */
                          src={project.image} 
                          alt={project.title} 
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            transition: 'transform 700ms ease',
                            transform: isExpanded ? 'scale(1.05)' : 'scale(1)'
                          }} 
                        />
                      ) : (
                        <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0 }} viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice">
                          <path d="M0 100 L80 100 L80 60 L160 60 L160 140 L240 140 L240 80 L320 80 L320 120 L400 120" stroke={project.tagColor === 'amber' ? '#F59E0B' : project.tagColor === 'red' ? '#EF4444' : '#00D4C8'} strokeWidth="1.5" fill="none" opacity="0.3"/>
                          <path d="M0 50 L60 50 L60 150 L140 150 L140 50 L220 50" stroke={project.tagColor === 'amber' ? '#F59E0B' : project.tagColor === 'red' ? '#EF4444' : '#00D4C8'} strokeWidth="1" fill="none" opacity="0.15"/>
                          {[60, 160, 240, 320].map((x, idx) => (
                            <circle key={idx} cx={x} cy={x < 200 ? 60 : 120} r="4" fill={project.tagColor === 'amber' ? '#F59E0B' : project.tagColor === 'red' ? '#EF4444' : '#00D4C8'} opacity="0.5"/>
                          ))}
                        </svg>
                      )}
                    </div>

                    {/* Card Body */}
                    <div style={{ padding: '1.75rem' }}>
                      {/* Mini case study preview */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>

                      {/* Challenge */}
                      <div>
                        <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem', color: 'rgba(239,68,68,0.8)', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.25rem' }}>Challenge</p>
                        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.875rem', color: 'var(--text-secondary-light)', lineHeight: 1.6, display: '-webkit-box', WebkitLineClamp: isExpanded ? 'none' : 2, WebkitBoxOrient: 'vertical', overflow: isExpanded ? 'visible' : 'hidden' }}>
                          {project.challenge}
                        </p>
                      </div>

                      {/* Expandable detail */}
                      {isExpanded && (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.25rem' }}>
                          {/* Solution */}
                          <div>
                            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem', color: 'var(--color-teal)', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.25rem' }}>Solution</p>
                            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.875rem', color: 'var(--text-secondary-light)', lineHeight: 1.6 }}>
                              {project.solution}
                            </p>
                          </div>

                          {/* Technologies */}
                          <div>
                            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem', color: '#F59E0B', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.375rem' }}>Technologies</p>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.375rem' }}>
                              {project.technologies.map((tech) => (
                                <span key={tech} style={{
                                  padding: '3px 9px',
                                  borderRadius: '9999px',
                                  background: 'var(--color-off-white)',
                                  border: '1px solid var(--border-light)',
                                  fontFamily: "'DM Sans', sans-serif",
                                  fontSize: '0.75rem',
                                  color: 'var(--text-secondary-light)',
                                  fontWeight: 500,
                                }}>
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>

                          {/* Outcome */}
                          <div style={{
                            padding: '0.875rem',
                            borderRadius: '10px',
                            background: 'rgba(0,212,200,0.05)',
                            border: '1px solid rgba(0,212,200,0.15)',
                          }}>
                            <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem', color: 'var(--color-teal)', letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600, marginBottom: '0.25rem' }}>Outcome</p>
                            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.875rem', color: 'var(--text-primary-light)', lineHeight: 1.6, fontStyle: 'italic', fontWeight: 500 }}>
                              {project.outcome}
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Toggle + CTA row */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.5rem' }}>
                        <button
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '0.25rem',
                            background: 'none',
                            border: 'none',
                            cursor: 'pointer',
                            color: 'var(--color-teal)',
                            fontFamily: "'DM Sans', sans-serif",
                            fontSize: '0.8125rem',
                            fontWeight: 500,
                            padding: 0,
                          }}
                        >
                          <ChevronDown size={14} style={{ transition: 'transform 250ms ease', transform: isExpanded ? 'rotate(180deg)' : 'none' }} />
                          {isExpanded ? 'Show Less' : 'View Case Study'}
                        </button>
                        <Link
                          href={`/projects/${project.id}`}
                          className="link-arrow"
                          style={{ fontSize: '0.8125rem' }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          Details <span className="arrow">→</span>
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
                </div>
              </RevealWrapper>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <RevealWrapper delay={350}>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link href="/projects" className="btn btn-primary" style={{ animationDelay: '0s', animation: 'none' }}>
              View All Projects →
            </Link>
          </div>
        </RevealWrapper>
      </div>

      
    </section>
  );
}

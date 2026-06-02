import Link from 'next/link';
import { Clock, ArrowRight } from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import RevealWrapper from '@/components/ui/RevealWrapper';
import { BLOG_POSTS } from '@/lib/content';

const CATEGORY_COLORS: Record<string, string> = {
  teal: 'var(--color-teal)',
  amber: '#F59E0B',
};

const GRADIENTS = [
  'linear-gradient(135deg, #040D1E 0%, #0B2235 100%)',
  'linear-gradient(135deg, #1A1000 0%, #2A1F0B 100%)',
  'linear-gradient(135deg, #040D1E 0%, #071428 100%)',
];

export default function BlogPreview() {
  return (
    <section style={{ background: 'var(--color-off-white)', padding: 'var(--section-py-lg) 0' }}>
      <div className="container">
        {/* Header row */}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '3rem', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <RevealWrapper delay={0}>
              <p className="text-eyebrow" style={{ marginBottom: '0.75rem' }}>Insights & Tutorials</p>
            </RevealWrapper>
            <RevealWrapper delay={80}>
              <h2 className="text-section-title" style={{ color: 'var(--text-primary-light)' }}>
                From the Sateroid Blog
              </h2>
            </RevealWrapper>
          </div>
          <RevealWrapper delay={160}>
            <Link href="/blog" className="link-arrow" style={{ color: 'var(--text-secondary-light)', flexShrink: 0 }}>
              View All Posts <span className="arrow">→</span>
            </Link>
          </RevealWrapper>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1.5rem',
        }} className="blog-grid">
          {BLOG_POSTS.map((post, i) => {
            const catColor = CATEGORY_COLORS[post.categoryColor] || 'var(--color-teal)';
            return (
              <RevealWrapper key={post.id} delay={i * 100}>
                <Link href={`/blog/${post.slug}`} style={{ display: 'block', textDecoration: 'none', height: '100%' }}>
                  <div
                    className="blog-card card-light"
                    style={{
                      padding: 0,
                      overflow: 'hidden',
                      height: '100%',
                      display: 'flex',
                      flexDirection: 'column',
                    }}
                  >
                    {/* Image area */}
                    <div style={{
                      height: '180px',
                      background: GRADIENTS[i],
                      position: 'relative',
                      display: 'flex',
                      alignItems: 'flex-end',
                      padding: '1.25rem',
                      overflow: 'hidden',
                    }}>
                      {/* @ts-ignore */}
                      {post.image && (
                        <img
                          /* @ts-ignore */
                          src={post.image}
                          alt={post.title}
                          style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            opacity: 0.9,
                            zIndex: 0,
                            transition: 'transform 500ms ease, opacity 300ms ease',
                          }}
                        />
                      )}
                      {/* Category pill */}
                      <span style={{
                        padding: '4px 10px',
                        borderRadius: '9999px',
                        background: `${catColor}18`,
                        border: `1px solid ${catColor}35`,
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: '0.6rem',
                        fontWeight: 600,
                        letterSpacing: '0.1em',
                        color: catColor,
                        textTransform: 'uppercase',
                        position: 'relative',
                        zIndex: 1,
                        backdropFilter: 'blur(8px)',
                        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
                      }}>
                        {post.category}
                      </span>
                    </div>

                    {/* Content */}
                    <div style={{
                      padding: '1.5rem',
                      flex: 1,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '0.75rem',
                    }}>
                      <h3 style={{
                        fontFamily: "'Bricolage Grotesque', sans-serif",
                        fontSize: '1.0625rem',
                        fontWeight: 700,
                        color: 'var(--text-primary-light)',
                        lineHeight: 1.4,
                        flex: 1,
                      }}>
                        {post.title}
                      </h3>

                      <p style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: '0.875rem',
                        color: 'var(--text-secondary-light)',
                        lineHeight: 1.65,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}>
                        {post.excerpt}
                      </p>

                      {/* Meta row */}
                      <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        paddingTop: '0.5rem',
                        borderTop: '1px solid var(--border-light)',
                      }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', color: 'var(--text-secondary-light)' }}>
                          <Clock size={13} />
                          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.75rem' }}>
                            {post.readTime}
                          </span>
                        </div>
                        <span style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: '0.75rem',
                          color: 'var(--text-secondary-light)',
                        }}>
                          {post.date}
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </RevealWrapper>
            );
          })}
        </div>
      </div>

      
    </section>
  );
}

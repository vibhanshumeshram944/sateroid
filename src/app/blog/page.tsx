import type { Metadata } from 'next';
import Link from 'next/link';
import { Clock } from 'lucide-react';
import CTABanner from '@/components/home/CTABanner';
import SectionHeader from '@/components/ui/SectionHeader';
import RevealWrapper from '@/components/ui/RevealWrapper';
import { BLOG_POSTS } from '@/lib/content';

export const metadata: Metadata = {
  title: 'Blog & Insights | Sateroid Innovations',
  description: 'Read the latest technical insights, tutorials, and industry perspectives on embedded systems, IoT, and AI from the engineering team at Sateroid Innovations.',
};

const CATEGORY_COLORS: Record<string, string> = {
  teal: 'var(--color-teal)',
  amber: '#F59E0B',
};

const GRADIENTS = [
  'linear-gradient(135deg, #040D1E 0%, #0B2235 100%)',
  'linear-gradient(135deg, #1A1000 0%, #2A1F0B 100%)',
  'linear-gradient(135deg, #040D1E 0%, #071428 100%)',
];

export default function BlogPage() {
  return (
    <>
      <section style={{ background: 'var(--color-navy)', padding: '10rem 0 6rem', position: 'relative', overflow: 'hidden' }}>
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <RevealWrapper>
            <p className="text-eyebrow" style={{ marginBottom: '1rem' }}>Insights & Tutorials</p>
          </RevealWrapper>
          <RevealWrapper delay={80}>
            <h1 className="text-section-title" style={{ color: 'white', maxWidth: '800px', margin: '0 auto 1.5rem', fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}>
              From the Engineering Desk
            </h1>
          </RevealWrapper>
          <RevealWrapper delay={160}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '1.125rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, maxWidth: '640px', margin: '0 auto' }}>
              Technical deep-dives, industry perspectives, and practical tutorials from the team building next-generation embedded systems in Nagpur.
            </p>
          </RevealWrapper>
        </div>
      </section>

      <section style={{ background: 'var(--color-off-white)', padding: 'var(--section-py-lg) 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }} className="blog-grid">
            {BLOG_POSTS.map((post, i) => {
              const catColor = CATEGORY_COLORS[post.categoryColor] || 'var(--color-teal)';
              // Cycle gradients if there are more posts than gradients
              const gradient = GRADIENTS[i % GRADIENTS.length];
              
              return (
                <RevealWrapper key={post.id} delay={(i % 3) * 100}>
                  <Link href={`/blog/${post.slug}`} style={{ display: 'block', textDecoration: 'none', height: '100%' }}>
                    <div
                      className="blog-card card-light"
                      style={{ padding: 0, overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}
                    >
                      <div style={{ height: '200px', background: gradient, position: 'relative', display: 'flex', alignItems: 'flex-end', padding: '1.25rem' }}>
                        <span style={{ padding: '4px 10px', borderRadius: '9999px', background: `${catColor}18`, border: `1px solid ${catColor}35`, fontFamily: "'JetBrains Mono', monospace", fontSize: '0.6rem', fontWeight: 600, letterSpacing: '0.1em', color: catColor, textTransform: 'uppercase' }}>
                          {post.category}
                        </span>
                      </div>
                      <div style={{ padding: '1.5rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        <h3 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.125rem', fontWeight: 700, color: 'var(--text-primary-light)', lineHeight: 1.4, flex: 1 }}>
                          {post.title}
                        </h3>
                        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.875rem', color: 'var(--text-secondary-light)', lineHeight: 1.65, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                          {post.excerpt}
                        </p>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1rem', borderTop: '1px solid var(--border-light)', marginTop: '0.5rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', color: 'var(--text-secondary-light)' }}>
                            <Clock size={13} />
                            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.75rem' }}>{post.readTime}</span>
                          </div>
                          <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.75rem', color: 'var(--text-secondary-light)' }}>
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

      <CTABanner />
    </>
  );
}

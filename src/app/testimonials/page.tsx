import type { Metadata } from 'next';
import Testimonials from '@/components/home/Testimonials';
import LogoMarquee from '@/components/home/LogoMarquee';
import CTABanner from '@/components/home/CTABanner';
import RevealWrapper from '@/components/ui/RevealWrapper';

export const metadata: Metadata = {
  title: 'Client Testimonials | Sateroid Innovations',
  description: 'Hear from the academic institutions and industrial clients across India who trust Sateroid Innovations for their embedded systems and IoT needs.',
};

export default function TestimonialsPage() {
  return (
    <>
      <section style={{ background: 'var(--color-navy)', padding: '10rem 0 6rem', position: 'relative', overflow: 'hidden' }}>
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <RevealWrapper>
            <p className="text-eyebrow" style={{ marginBottom: '1rem' }}>Client Success</p>
          </RevealWrapper>
          <RevealWrapper delay={80}>
            <h1 className="text-section-title" style={{ color: 'white', maxWidth: '800px', margin: '0 auto 1.5rem', fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}>
              Don't Just Take Our Word For It.
            </h1>
          </RevealWrapper>
          <RevealWrapper delay={160}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '1.125rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, maxWidth: '640px', margin: '0 auto' }}>
              We measure our success by the outcomes we deliver for our clients. Here is what industry leaders and academic partners say about working with Sateroid.
            </p>
          </RevealWrapper>
        </div>
      </section>

      {/* Reuse the homepage testimonials component */}
      <Testimonials />
      
      {/* Reuse the logo marquee */}
      <LogoMarquee />

      <CTABanner />
    </>
  );
}

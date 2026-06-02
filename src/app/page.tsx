import type { Metadata } from 'next';
import Hero from '@/components/home/Hero';
import TrustStrip from '@/components/home/TrustStrip';
import LogoMarquee from '@/components/home/LogoMarquee';
import ServicesGrid from '@/components/home/ServicesGrid';
import HowWeWork from '@/components/home/HowWeWork';
import FeaturedProjects from '@/components/home/FeaturedProjects';
import StatsCounter from '@/components/home/StatsCounter';
import Testimonials from '@/components/home/Testimonials';
import IndustriesServed from '@/components/home/IndustriesServed';
import TechnologiesSection from '@/components/home/TechnologiesSection';
import AboutSnapshot from '@/components/home/AboutSnapshot';
import Partners from '@/components/home/Partners';
import BlogPreview from '@/components/home/BlogPreview';
import CTABanner from '@/components/home/CTABanner';

export const metadata: Metadata = {
  title: 'Sateroid Innovations — Embedded Systems, IoT & AI Solutions | Nagpur',
  description: 'Sateroid Innovations — Nagpur-based embedded systems company specialising in IoT, hardware design, product prototyping, wireless R&D, and professional training. 50+ projects delivered across India.',
  alternates: { canonical: 'https://www.sateroid.com' },
};

export default function HomePage() {
  return (
    <>
      {/* Schema.org structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': ['Organization', 'LocalBusiness'],
            name: 'Sateroid Innovations Pvt. Ltd.',
            url: 'https://www.sateroid.com',
            logo: 'https://www.sateroid.com/logo.png',
            description: 'Nagpur-based embedded systems, IoT, and AI solutions company.',
            telephone: '+91-90280-00133',
            email: 'team@sateroid.com',
            address: {
              '@type': 'PostalAddress',
              streetAddress: 'Manish Nagar',
              addressLocality: 'Nagpur',
              addressRegion: 'Maharashtra',
              postalCode: '440015',
              addressCountry: 'IN',
            },
            geo: {
              '@type': 'GeoCoordinates',
              latitude: '21.1458',
              longitude: '79.0882',
            },
            openingHoursSpecification: [
              {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
                opens: '09:00',
                closes: '18:00',
              },
              {
                '@type': 'OpeningHoursSpecification',
                dayOfWeek: 'Saturday',
                opens: '09:00',
                closes: '14:00',
              },
            ],
            sameAs: [],
          }),
        }}
      />

      {/* 01 — Hero */}
      <Hero />

      {/* 01b — Trust Strip */}
      <TrustStrip />

      {/* 02 — Partner Logo Marquee */}
      <LogoMarquee />

      {/* 03 — Services */}
      <ServicesGrid />

      {/* 04 — How We Work */}
      <HowWeWork />

      {/* 05 — Featured Projects (Mini Case Studies) */}
      <FeaturedProjects />

      {/* 06 — Stats Counter */}
      <StatsCounter />

      {/* 07 — Testimonials */}
      <Testimonials />

      {/* 08 — Industries We Serve */}
      <IndustriesServed />

      {/* 08b — Technologies We Work With */}
      <TechnologiesSection />

      {/* 09 — About Snapshot */}
      <AboutSnapshot />

      {/* 10 — Partners */}
      <Partners />

      {/* 11 — Blog Preview */}
      <BlogPreview />

      {/* 12 — CTA Banner */}
      <CTABanner />
    </>
  );
}

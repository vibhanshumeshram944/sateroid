import type { Metadata } from 'next';
import { COMPANY } from './content';

const BASE_URL = 'https://www.sateroid.com';

export const defaultMetadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title: {
    default: 'Sateroid Innovations Pvt. Ltd. — Embedded Systems, IoT & AI Solutions',
    template: '%s | Sateroid Innovations Pvt. Ltd.',
  },
  description: 'Sateroid Innovations — Nagpur-based embedded systems company specialising in IoT, hardware design, product prototyping, wireless R&D, and professional training. 50+ projects delivered.',
  keywords: [
    'embedded systems Nagpur',
    'IoT solutions India',
    'hardware design Nagpur',
    'PCB design India',
    'IoT training Nagpur',
    'embedded systems training India',
    'wireless technology R&D',
    'industrial automation Nagpur',
    'product prototype design',
    'corporate training embedded systems',
    'Sateroid Innovations',
  ],
  authors: [{ name: 'Sateroid Innovations Pvt. Ltd.' }],
  creator: 'Sateroid Innovations Pvt. Ltd.',
  publisher: 'Sateroid Innovations Pvt. Ltd.',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: BASE_URL,
    siteName: 'Sateroid Innovations Pvt. Ltd.',
    title: 'Sateroid Innovations — Embedded Systems, IoT & AI Solutions | Nagpur',
    description: 'Engineering solutions for industry. Training programs for academia. Specialising in embedded systems, IoT, hardware design, and wireless technology from Nagpur, India.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Sateroid Innovations — Embedded Systems & IoT Solutions',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sateroid Innovations — Embedded Systems & IoT Solutions',
    description: 'Engineering solutions for industry. Training programs for academia. Based in Nagpur, India.',
    images: ['/og-image.jpg'],
  },
  alternates: {
    canonical: BASE_URL,
  },
};

export const pageMetadata = {
  home: defaultMetadata,
  about: {
    title: 'About Sateroid Innovations',
    description: `Sateroid Innovations Pvt. Ltd. is a Nagpur-based technology company specialising in embedded systems, IoT, and AI solutions. Learn about our mission, team, and values. Contact: ${COMPANY.phone}`,
  },
  services: {
    title: 'Our Services — Embedded Systems & IoT Solutions',
    description: 'Complete embedded systems services: product design, hardware development, wireless R&D, electrical solutions, and professional training. Get a free quote today.',
  },
  projects: {
    title: 'Projects — Embedded Systems Portfolio',
    description: 'Explore our portfolio of embedded systems, IoT, and AI projects delivered across manufacturing, agriculture, safety, and academic sectors across India.',
  },
  blog: {
    title: 'Blog — Embedded Systems & IoT Insights',
    description: 'Tutorials, guides, and insights on embedded systems, IoT, wireless technology, and engineering training from the Sateroid team in Nagpur.',
  },
  contact: {
    title: 'Contact Us — Sateroid Innovations',
    description: `Get in touch with Sateroid Innovations. Phone: ${COMPANY.phone} | Email: ${COMPANY.email} | Address: ${COMPANY.address}. We respond within 24 hours.`,
  },
  career: {
    title: 'Careers — Join Sateroid Innovations',
    description: 'Join the Sateroid Innovations team. We\'re looking for embedded systems engineers, IoT developers, and trainers passionate about real-world technology.',
  },
};

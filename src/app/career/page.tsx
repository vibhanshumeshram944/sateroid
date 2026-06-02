import type { Metadata } from 'next';
import Link from 'next/link';
import { Briefcase, Cpu, MapPin } from 'lucide-react';
import RevealWrapper from '@/components/ui/RevealWrapper';
import SectionHeader from '@/components/ui/SectionHeader';

export const metadata: Metadata = {
  title: 'Careers | Sateroid Innovations',
  description: 'Join the engineering team at Sateroid Innovations in Nagpur. We are hiring embedded systems engineers, IoT developers, and PCB designers.',
};

const OPEN_POSITIONS = [
  {
    title: 'Embedded Firmware Engineer',
    type: 'Full-Time',
    location: 'Nagpur, MH',
    exp: '2-4 Years',
    desc: 'Develop bare-metal and RTOS firmware for ARM Cortex-M microcontrollers. Experience with C/C++, FreeRTOS, and peripheral protocols (I2C, SPI, UART, CAN) required.',
  },
  {
    title: 'Hardware Design Engineer (PCB)',
    type: 'Full-Time',
    location: 'Nagpur, MH',
    exp: '1-3 Years',
    desc: 'Design mixed-signal multi-layer PCBs for industrial environments. Proficiency in KiCad/Altium, impedance control, and knowledge of EMI/EMC design principles needed.',
  },
  {
    title: 'IoT Intern / Trainee',
    type: 'Internship (6 Months)',
    location: 'Nagpur, MH',
    exp: 'Fresher',
    desc: 'Assist in prototyping IoT nodes using ESP32/STM32. Good foundation in C programming and basic electronics required. Pre-placement offer possible.',
  }
];

export default function CareerPage() {
  return (
    <>
      <section style={{ background: 'var(--color-navy)', padding: '10rem 0 6rem', position: 'relative', overflow: 'hidden' }}>
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <RevealWrapper>
            <p className="text-eyebrow" style={{ marginBottom: '1rem' }}>Careers at Sateroid</p>
          </RevealWrapper>
          <RevealWrapper delay={80}>
            <h1 className="text-section-title" style={{ color: 'white', maxWidth: '800px', margin: '0 auto 1.5rem', fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}>
              Build Systems That Matter
            </h1>
          </RevealWrapper>
          <RevealWrapper delay={160}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '1.125rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, maxWidth: '640px', margin: '0 auto' }}>
              We're a small, intense, and highly technical team based in Nagpur building production-grade embedded solutions. No corporate bureaucracy, just hard engineering.
            </p>
          </RevealWrapper>
        </div>
      </section>

      <section style={{ background: 'var(--color-off-white)', padding: 'var(--section-py-lg) 0' }}>
        <div className="container">
          <SectionHeader
            eyebrow="Open Positions"
            title="Join the Team"
            centered
            light
          />
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px', margin: '0 auto' }}>
            {OPEN_POSITIONS.map((job, i) => (
              <RevealWrapper key={job.title} delay={i * 100}>
                <div className="card-light" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
                    <div>
                      <h3 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary-light)', marginBottom: '0.75rem' }}>
                        {job.title}
                      </h3>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', flexWrap: 'wrap' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', color: 'var(--text-secondary-light)', fontFamily: "'DM Sans', sans-serif", fontSize: '0.875rem' }}>
                          <Briefcase size={14} color="var(--color-teal)" /> {job.type}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', color: 'var(--text-secondary-light)', fontFamily: "'DM Sans', sans-serif", fontSize: '0.875rem' }}>
                          <MapPin size={14} color="var(--color-teal)" /> {job.location}
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.375rem', color: 'var(--text-secondary-light)', fontFamily: "'DM Sans', sans-serif", fontSize: '0.875rem' }}>
                          <Cpu size={14} color="var(--color-teal)" /> {job.exp}
                        </div>
                      </div>
                    </div>
                    <Link href={`mailto:careers@sateroid.com?subject=Application for ${job.title}`} className="btn btn-navy">
                      Apply Now
                    </Link>
                  </div>
                  <div style={{ height: '1px', background: 'var(--border-light)' }} />
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.9375rem', color: 'var(--text-secondary-light)', lineHeight: 1.7 }}>
                    {job.desc}
                  </p>
                </div>
              </RevealWrapper>
            ))}
          </div>

          <RevealWrapper delay={400}>
            <div style={{ textAlign: 'center', marginTop: '4rem', padding: '3rem', background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
              <h3 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary-light)', marginBottom: '1rem' }}>
                Don't see a fit?
              </h3>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.9375rem', color: 'var(--text-secondary-light)', lineHeight: 1.7, maxWidth: '500px', margin: '0 auto 1.5rem' }}>
                We're always looking for exceptional hardware and firmware engineers. Send us your CV and a portfolio of personal projects.
              </p>
              <Link href="mailto:careers@sateroid.com" className="link-arrow">
                Email careers@sateroid.com <span className="arrow">→</span>
              </Link>
            </div>
          </RevealWrapper>

        </div>
      </section>
    </>
  );
}

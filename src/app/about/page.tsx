import type { Metadata } from 'next';
import Link from 'next/link';
import { CheckCircle2, Target, Zap, Users, Award } from 'lucide-react';
import CTABanner from '@/components/home/CTABanner';
import Partners from '@/components/home/Partners';
import SectionHeader from '@/components/ui/SectionHeader';
import RevealWrapper from '@/components/ui/RevealWrapper';

export const metadata: Metadata = {
  title: 'About Sateroid Innovations',
  description: 'Learn about Sateroid Innovations — a next-generation IoT and AI company from Nagpur delivering embedded systems solutions and professional training.',
};

const SPECIALISATIONS = [
  { icon: '🔌', title: 'Embedded Systems Design', desc: 'From bare-metal firmware to RTOS-based systems — we design, code, and validate complete embedded solutions.' },
  { icon: '📡', title: 'IoT Architecture & Deployment', desc: 'End-to-end IoT system design: sensor networks, wireless connectivity, cloud integration, and dashboards.' },
  { icon: '🤖', title: 'AI & Machine Learning', desc: 'Edge AI deployments for computer vision, anomaly detection, and predictive maintenance use cases.' },
  { icon: '🔋', title: 'Power Electronics', desc: 'Energy management, power conditioning, and protection circuit design for industrial and field applications.' },
  { icon: '📶', title: 'Wireless Technology R&D', desc: 'LoRa, Zigbee, BLE, WiFi — protocol evaluation, range testing, and custom RF system development.' },
  { icon: '🎓', title: 'Engineering Training', desc: 'Curriculum-driven workshops and mentoring programs for students and industry professionals.' },
];

const VALUES = [
  { icon: Target, title: 'Engineering Precision', body: 'Every system we design is built to specification — tested, validated, and documented before delivery.' },
  { icon: Zap, title: 'Real-World Focus', body: 'We build for deployment, not demonstration. Every solution is designed with production reliability in mind.' },
  { icon: Users, title: 'Knowledge Transfer', body: 'We train your team alongside every deployment, ensuring you own and understand what we build.' },
  { icon: Award, title: 'Outcome Accountability', body: 'We measure success by client outcomes — reduced downtime, improved yield, trained engineers.' },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section style={{ background: 'var(--color-navy)', padding: '10rem 0 6rem', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden="true" style={{ position: 'absolute', top: 0, right: 0, width: '50%', height: '100%', background: 'radial-gradient(ellipse at 80% 50%, rgba(0,212,200,0.07) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <RevealWrapper>
            <p className="text-eyebrow" style={{ marginBottom: '1rem' }}>About Sateroid Innovations</p>
          </RevealWrapper>
          <RevealWrapper delay={80}>
            <h1 className="text-section-title" style={{ color: 'white', maxWidth: '700px', marginBottom: '1.5rem', fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}>
              Engineering the Future with Intelligent Embedded Systems
            </h1>
          </RevealWrapper>
          <RevealWrapper delay={160}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '1.125rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, maxWidth: '600px' }}>
              Sateroid Innovations Pvt. Ltd. is a Nagpur-based next-generation IoT and AI company delivering advanced embedded systems solutions for industrial clients and academic institutions across India.
            </p>
          </RevealWrapper>
        </div>
      </section>

      {/* Mission */}
      <section style={{ background: 'var(--color-off-white)', padding: 'var(--section-py-lg) 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }} className="about-split">
            <RevealWrapper>
              <h2 className="text-section-title" style={{ color: 'var(--text-primary-light)', marginBottom: '1.5rem' }}>
                Transforming Ideas into Impact.
              </h2>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '1.0625rem', color: 'var(--text-secondary-light)', lineHeight: 1.8, marginBottom: '1rem' }}>
                We founded Sateroid Innovations on a simple belief: embedded systems expertise shouldn't be locked behind large corporations. SMEs, factories, farms, and colleges deserve access to the same quality of engineering thinking as the Fortune 500.
              </p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '1.0625rem', color: 'var(--text-secondary-light)', lineHeight: 1.8, marginBottom: '2rem' }}>
                From hardware-level design to full-stack IoT deployments — and from industry consulting to academic training — we bring embedded systems expertise that turns ideas into measurable outcomes.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.625rem' }}>
                {['50+ projects successfully deployed', '500+ engineers and students trained', '10+ academic institution partnerships', 'Based in Nagpur — serving clients across India'].map(item => (
                  <div key={item} style={{ display: 'flex', alignItems: 'center', gap: '0.625rem' }}>
                    <CheckCircle2 size={16} color="var(--color-teal)" style={{ flexShrink: 0 }} />
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.9375rem', color: 'var(--text-secondary-light)' }}>{item}</span>
                  </div>
                ))}
              </div>
            </RevealWrapper>

            <RevealWrapper delay={150}>
              <div style={{ background: 'var(--color-navy)', borderRadius: 'var(--radius-xl)', padding: '3rem', border: '1px solid var(--border-dark)', position: 'relative', overflow: 'hidden' }}>
                <div aria-hidden="true" style={{ position: 'absolute', top: 0, right: 0, width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(0,212,200,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
                <p className="text-eyebrow" style={{ marginBottom: '1.5rem' }}>Our Focus Areas</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {['Embedded Systems & Firmware', 'IoT System Design & Integration', 'AI / ML Edge Deployments', 'Wireless Technology R&D', 'PCB Design & Hardware', 'Corporate & Academic Training'].map((area, i) => (
                    <div key={area} style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingBottom: i < 5 ? '1.25rem' : 0, borderBottom: i < 5 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: '0.65rem', color: 'var(--color-teal)', opacity: 0.6, minWidth: '20px' }}>0{i+1}</span>
                      <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.9375rem', fontWeight: 500, color: 'rgba(255,255,255,0.75)' }}>{area}</span>
                    </div>
                  ))}
                </div>
              </div>
            </RevealWrapper>
          </div>
        </div>
        
      </section>

      {/* Specialisations */}
      <section style={{ background: 'var(--color-navy)', padding: 'var(--section-py-lg) 0' }}>
        <div className="container">
          <SectionHeader eyebrow="What We Do" title="Our Specialisations" body="Six core capability areas, each backed by hands-on project experience." centered />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }} className="spec-grid">
            {SPECIALISATIONS.map((s, i) => (
              <RevealWrapper key={s.title} delay={i * 70}>
                <div className="card-dark" style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
                  <span style={{ fontSize: '2rem' }}>{s.icon}</span>
                  <h3 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.0625rem', fontWeight: 700, color: 'white' }}>{s.title}</h3>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.9rem', color: 'rgba(255,255,255,0.58)', lineHeight: 1.7 }}>{s.desc}</p>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
        
      </section>

      {/* Values */}
      <section style={{ background: 'white', padding: 'var(--section-py-lg) 0' }}>
        <div className="container">
          <SectionHeader eyebrow="Our Values" title="How We Operate" centered light />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }} className="values-grid">
            {VALUES.map((v, i) => (
              <RevealWrapper key={v.title} delay={i * 80}>
                <div className="card-light" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'center', alignItems: 'center' }}>
                  <div className="icon-container" style={{ background: 'rgba(0,212,200,0.08)' }}><v.icon size={22} /></div>
                  <h3 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary-light)' }}>{v.title}</h3>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.875rem', color: 'var(--text-secondary-light)', lineHeight: 1.7 }}>{v.body}</p>
                </div>
              </RevealWrapper>
            ))}
          </div>
        </div>
        
      </section>

      <Partners />
      <CTABanner />
    </>
  );
}

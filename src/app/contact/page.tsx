'use client';

import { Suspense, useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { Phone, Mail, MapPin, Send, Lock } from 'lucide-react';
import { COMPANY, SERVICES } from '@/lib/content';
import RevealWrapper from '@/components/ui/RevealWrapper';

function ContactForm() {
  const searchParams = useSearchParams();
  const preselectedService = searchParams.get('service');
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    // Simulate submission to Formspree/Resend
    setTimeout(() => {
      setFormState('success');
    }, 1500);
  };

  if (formState === 'success') {
    return (
      <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
        <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(34, 197, 94, 0.1)', color: '#22c55e', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem' }}>
          <CheckCircle size={32} />
        </div>
        <h3 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary-light)', marginBottom: '0.75rem' }}>
          Enquiry Sent Successfully
        </h3>
        <p style={{ fontFamily: "'DM Sans', sans-serif", color: 'var(--text-secondary-light)', lineHeight: 1.7, marginBottom: '2rem' }}>
          Thank you. Our engineering team will review your requirements and get back to you within 24 hours.
        </p>
        <button onClick={() => setFormState('idle')} className="btn btn-navy">Send Another Message</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }} className="form-row">
        <div>
          <label htmlFor="name" className="form-label">Full Name <span style={{ color: '#EF4444' }}>*</span></label>
          <input type="text" id="name" required className="form-input" placeholder="e.g. Rahul Sharma" />
        </div>
        <div>
          <label htmlFor="phone" className="form-label">Phone Number</label>
          <input type="tel" id="phone" className="form-input" placeholder="+91 90000 00000" />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="form-label">Email Address <span style={{ color: '#EF4444' }}>*</span></label>
        <input type="email" id="email" required className="form-input" placeholder="e.g. rahul@company.com" />
      </div>

      <div>
        <label htmlFor="service" className="form-label">Service Interest <span style={{ color: '#EF4444' }}>*</span></label>
        <select id="service" required className="form-input" defaultValue={preselectedService || ''} style={{ appearance: 'none', backgroundImage: 'url("data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22292.4%22%20height%3D%22292.4%22%3E%3Cpath%20fill%3D%22%234A5568%22%20d%3D%22M287%2069.4a17.6%2017.6%200%200%200-13-5.4H18.4c-5%200-9.3%201.8-12.9%205.4A17.6%2017.6%200%200%200%200%2082.2c0%205%201.8%209.3%205.4%2012.9l128%20127.9c3.6%203.6%207.8%205.4%2012.8%205.4s9.2-1.8%2012.8-5.4L287%2095c3.5-3.5%205.4-7.8%205.4-12.8%200-5-1.9-9.2-5.5-12.8z%22%2F%3E%3C%2Fsvg%3E")', backgroundRepeat: 'no-repeat', backgroundPosition: 'right 1rem top 50%', backgroundSize: '0.65rem auto' }}>
          <option value="" disabled>Select a service category...</option>
          {SERVICES.map(s => <option key={s.id} value={s.id}>{s.title}</option>)}
          <option value="general">General Inquiry</option>
        </select>
      </div>

      <div>
        <label htmlFor="message" className="form-label">Project Details</label>
        <textarea id="message" rows={4} className="form-input" placeholder="Tell us briefly about your requirements, timeline, or any specific technologies you have in mind." style={{ resize: 'vertical' }} />
      </div>

      <button type="submit" disabled={formState === 'submitting'} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '0.5rem', animation: 'none' }}>
        {formState === 'submitting' ? 'Sending...' : 'Send Enquiry'} <Send size={16} />
      </button>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.375rem', marginTop: '0.5rem' }}>
        <Lock size={12} color="var(--color-grey-400)" />
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.8125rem', color: 'var(--color-grey-400)' }}>
          We respond within 24 hours. Your enquiry is strictly confidential.
        </p>
      </div>
    </form>
  );
}

// Helper for the Check icon used in the success state
import { CheckCircle } from 'lucide-react';

export default function ContactPage() {
  return (
    <>
      <section style={{ background: 'var(--color-navy)', padding: '10rem 0 6rem', position: 'relative', overflow: 'hidden' }}>
        <div aria-hidden="true" style={{ position: 'absolute', top: '-20%', left: '-10%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(0,212,200,0.08) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
          <RevealWrapper>
            <p className="text-eyebrow" style={{ marginBottom: '1rem' }}>Get in Touch</p>
          </RevealWrapper>
          <RevealWrapper delay={80}>
            <h1 className="text-section-title" style={{ color: 'white', maxWidth: '800px', margin: '0 auto 1.5rem', fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}>
              Let's Build Something That Actually Works.
            </h1>
          </RevealWrapper>
          <RevealWrapper delay={160}>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '1.125rem', color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, maxWidth: '640px', margin: '0 auto' }}>
              Whether you need an IoT deployment, a hardware prototype, or engineering training for your team — our initial discovery call is free and commitment-free.
            </p>
          </RevealWrapper>
        </div>
      </section>

      <section style={{ background: 'var(--color-off-white)', padding: 'var(--section-py-lg) 0' }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.3fr', gap: '4rem' }} className="contact-grid">
            
            {/* Left: Contact Info */}
            <RevealWrapper delay={0}>
              <div>
                <h2 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.75rem', fontWeight: 700, color: 'var(--text-primary-light)', marginBottom: '1.5rem' }}>
                  Direct Contact
                </h2>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
                  <a href={`tel:${COMPANY.phoneTel}`} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', textDecoration: 'none' }} className="contact-link">
                    <div className="icon-container" style={{ width: '40px', height: '40px' }}><Phone size={18} /></div>
                    <div>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.8125rem', color: 'var(--text-secondary-light)', marginBottom: '0.125rem' }}>Call Us</p>
                      <p style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary-light)' }}>{COMPANY.phone}</p>
                    </div>
                  </a>
                  
                  <a href={`mailto:${COMPANY.email}`} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem', textDecoration: 'none' }} className="contact-link">
                    <div className="icon-container" style={{ width: '40px', height: '40px' }}><Mail size={18} /></div>
                    <div>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.8125rem', color: 'var(--text-secondary-light)', marginBottom: '0.125rem' }}>Email Us</p>
                      <p style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.125rem', fontWeight: 600, color: 'var(--text-primary-light)' }}>{COMPANY.email}</p>
                    </div>
                  </a>
                  
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                    <div className="icon-container" style={{ width: '40px', height: '40px' }}><MapPin size={18} /></div>
                    <div>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '0.8125rem', color: 'var(--text-secondary-light)', marginBottom: '0.125rem' }}>Visit Us</p>
                      <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: '1rem', color: 'var(--text-primary-light)', lineHeight: 1.5, maxWidth: '240px' }}>
                        {COMPANY.address}<br />{COMPANY.city}
                      </p>
                    </div>
                  </div>
                </div>

                <div style={{ padding: '1.5rem', background: 'white', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-light)' }}>
                  <h3 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.0625rem', fontWeight: 600, color: 'var(--text-primary-light)', marginBottom: '1rem' }}>Working Hours</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: "'DM Sans', sans-serif", fontSize: '0.9375rem', color: 'var(--text-secondary-light)' }}>
                      <span>Mon–Fri</span>
                      <span>9:00 AM – 6:00 PM IST</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: "'DM Sans', sans-serif", fontSize: '0.9375rem', color: 'var(--text-secondary-light)' }}>
                      <span>Saturday</span>
                      <span>9:00 AM – 2:00 PM IST</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: "'DM Sans', sans-serif", fontSize: '0.9375rem', color: 'rgba(239,68,68,0.8)', fontWeight: 500 }}>
                      <span>Sunday</span>
                      <span>Closed</span>
                    </div>
                  </div>
                </div>
              </div>
            </RevealWrapper>

            {/* Right: Form */}
            <RevealWrapper delay={150}>
              <div className="card-light" style={{ padding: '3rem' }}>
                <h2 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-navy)', marginBottom: '2rem' }}>
                  Send us a Message
                </h2>
                <Suspense fallback={<div style={{ textAlign: 'center', padding: '2rem' }}>Loading form...</div>}>
                  <ContactForm />
                </Suspense>
              </div>
            </RevealWrapper>
            
          </div>
        </div>

        {/* Google Maps Embed */}
        <RevealWrapper delay={300}>
          <div className="container" style={{ marginTop: '5rem' }}>
            <div style={{ width: '100%', height: '360px', borderRadius: 'var(--radius-xl)', overflow: 'hidden', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-card-light)' }}>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d119066.41709325942!2d78.99010899026723!3d21.1610859089531!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd4c0a5a31faf13%3A0x19b37d06d0bb3e2b!2sNagpur%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1714000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Sateroid Innovations Office Location"
              />
            </div>
          </div>
        </RevealWrapper>

        
      </section>
    </>
  );
}

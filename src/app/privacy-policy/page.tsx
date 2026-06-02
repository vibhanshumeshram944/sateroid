import type { Metadata } from 'next';
import RevealWrapper from '@/components/ui/RevealWrapper';

export const metadata: Metadata = {
  title: 'Privacy Policy | Sateroid Innovations',
  description: 'Privacy Policy for Sateroid Innovations Pvt. Ltd.',
};

export default function PrivacyPolicyPage() {
  return (
    <section style={{ background: 'var(--color-off-white)', padding: '10rem 0 6rem', minHeight: '100vh' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <RevealWrapper>
          <h1 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-primary-light)', marginBottom: '2rem' }}>
            Privacy Policy
          </h1>
        </RevealWrapper>

        <RevealWrapper delay={100}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', fontFamily: "'DM Sans', sans-serif", fontSize: '1rem', color: 'var(--text-secondary-light)', lineHeight: 1.8 }} className="legal-content">
            <p><strong>Last Updated: {new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</strong></p>
            
            <p>Sateroid Innovations Pvt. Ltd. ("we", "our", or "us") respects your privacy and is committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website (www.sateroid.com) and tell you about your privacy rights and how the law protects you.</p>

            <h2 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary-light)', marginTop: '1.5rem' }}>1. Important Information and Who We Are</h2>
            <p>This privacy policy aims to give you information on how we collect and process your personal data through your use of this website, including any data you may provide through our contact forms or newsletter sign-ups.</p>

            <h2 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary-light)', marginTop: '1.5rem' }}>2. The Data We Collect About You</h2>
            <p>Personal data, or personal information, means any information about an individual from which that person can be identified. We may collect, use, store and transfer different kinds of personal data about you which we have grouped together as follows:</p>
            <ul style={{ paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li><strong>Identity Data</strong> includes first name, last name, username or similar identifier.</li>
              <li><strong>Contact Data</strong> includes billing address, delivery address, email address and telephone numbers.</li>
              <li><strong>Technical Data</strong> includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location, browser plug-in types and versions, operating system and platform, and other technology on the devices you use to access this website.</li>
              <li><strong>Usage Data</strong> includes information about how you use our website, products and services.</li>
            </ul>

            <h2 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary-light)', marginTop: '1.5rem' }}>3. How We Use Your Personal Data</h2>
            <p>We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:</p>
            <ul style={{ paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li>Where we need to perform the contract we are about to enter into or have entered into with you.</li>
              <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
              <li>Where we need to comply with a legal obligation.</li>
            </ul>

            <h2 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary-light)', marginTop: '1.5rem' }}>4. Data Security</h2>
            <p>We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorised way, altered or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know.</p>
            
            <h2 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary-light)', marginTop: '1.5rem' }}>5. Contact Us</h2>
            <p>If you have any questions about this privacy policy or our privacy practices, please contact us at:</p>
            <p><strong>Email:</strong> team@sateroid.com<br/><strong>Address:</strong> Manish Nagar, Nagpur, Maharashtra, India</p>
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}

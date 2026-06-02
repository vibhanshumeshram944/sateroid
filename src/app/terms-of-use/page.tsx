import type { Metadata } from 'next';
import RevealWrapper from '@/components/ui/RevealWrapper';

export const metadata: Metadata = {
  title: 'Terms of Use | Sateroid Innovations',
  description: 'Terms and Conditions of Use for Sateroid Innovations Pvt. Ltd.',
};

export default function TermsOfUsePage() {
  return (
    <section style={{ background: 'var(--color-off-white)', padding: '10rem 0 6rem', minHeight: '100vh' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <RevealWrapper>
          <h1 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '2.5rem', fontWeight: 800, color: 'var(--text-primary-light)', marginBottom: '2rem' }}>
            Terms of Use
          </h1>
        </RevealWrapper>

        <RevealWrapper delay={100}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', fontFamily: "'DM Sans', sans-serif", fontSize: '1rem', color: 'var(--text-secondary-light)', lineHeight: 1.8 }} className="legal-content">
            <p><strong>Last Updated: {new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</strong></p>
            
            <p>Please read these terms and conditions carefully before using Our Service.</p>

            <h2 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary-light)', marginTop: '1.5rem' }}>1. Acknowledgment</h2>
            <p>These are the Terms and Conditions governing the use of this Service and the agreement that operates between You and the Company. These Terms and Conditions set out the rights and obligations of all users regarding the use of the Service.</p>
            <p>Your access to and use of the Service is conditioned on Your acceptance of and compliance with these Terms and Conditions. These Terms and Conditions apply to all visitors, users and others who access or use the Service.</p>

            <h2 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary-light)', marginTop: '1.5rem' }}>2. Links to Other Websites</h2>
            <p>Our Service may contain links to third-party web sites or services that are not owned or controlled by the Company.</p>
            <p>The Company has no control over, and assumes no responsibility for, the content, privacy policies, or practices of any third party web sites or services. You further acknowledge and agree that the Company shall not be responsible or liable, directly or indirectly, for any damage or loss caused or alleged to be caused by or in connection with the use of or reliance on any such content, goods or services available on or through any such web sites or services.</p>

            <h2 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary-light)', marginTop: '1.5rem' }}>3. Intellectual Property</h2>
            <p>The Service and its original content, features and functionality are and will remain the exclusive property of Sateroid Innovations Pvt. Ltd. and its licensors. The Service is protected by copyright, trademark, and other laws of both the Country and foreign countries.</p>

            <h2 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary-light)', marginTop: '1.5rem' }}>4. Limitation of Liability</h2>
            <p>Notwithstanding any damages that You might incur, the entire liability of the Company and any of its suppliers under any provision of this Terms and Your exclusive remedy for all of the foregoing shall be limited to the amount actually paid by You through the Service or 100 USD if You haven't purchased anything through the Service.</p>

            <h2 style={{ fontFamily: "'Bricolage Grotesque', sans-serif", fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary-light)', marginTop: '1.5rem' }}>5. Contact Us</h2>
            <p>If you have any questions about these Terms, please contact us at:</p>
            <p><strong>Email:</strong> team@sateroid.com<br/><strong>Address:</strong> Manish Nagar, Nagpur, Maharashtra, India</p>
          </div>
        </RevealWrapper>
      </div>
    </section>
  );
}

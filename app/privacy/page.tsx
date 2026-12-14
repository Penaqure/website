import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import { contact } from '@/lib/data';

export const metadata: Metadata = { title: 'Privacy policy' };

// TEMPLATE: review with a legal adviser before publishing.
export default function PrivacyPage() {
  return (
    <>
      <PageHero kicker="Legal" title="Privacy policy" crumbs={[{ href: '/privacy', label: 'Privacy policy' }]} />
      <section className="section prose" style={{ paddingTop: 20 }}>
        <p className="note">Last updated: [DATE]</p>
        <h2>Information we collect</h2>
        <p>
          When you contact us by email, phone, WhatsApp or our contact form, we receive the details you choose to share,
          such as your name, email address, phone number, company and project information.
        </p>
        <h2>How we use it</h2>
        <p>
          We use this information only to respond to your enquiry, prepare proposals and deliver our services. We do not
          sell your personal information.
        </p>
        <h2>Analytics</h2>
        <p>[Describe any analytics or cookies used on this site, or state that none are used.]</p>
        <h2>Your rights</h2>
        <p>
          You can ask us to access, correct or delete the personal information we hold about you by emailing{' '}
          <a href={`mailto:${contact.email}`}>{contact.email}</a>.
        </p>
        <h2>Contact</h2>
        <p>
          Penaqure, Dubai, UAE and Kozhikode, Kerala, India. Email: <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
      </section>
    </>
  );
}

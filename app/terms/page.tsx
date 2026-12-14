import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import { contact } from '@/lib/data';

export const metadata: Metadata = { title: 'Terms of service' };

// TEMPLATE: review with a legal adviser before publishing.
export default function TermsPage() {
  return (
    <>
      <PageHero kicker="Legal" title="Terms of service" crumbs={[{ href: '/terms', label: 'Terms of service' }]} />
      <section className="section prose" style={{ paddingTop: 20 }}>
        <p className="note">Last updated: [DATE]</p>
        <h2>Using this website</h2>
        <p>
          This website gives general information about Penaqure and our services. Content may change without notice and
          does not form an offer or contract.
        </p>
        <h2>Projects and quotes</h2>
        <p>
          Every project is governed by its own written proposal or agreement, which sets out scope, timelines, fees and
          ownership. [Add your standard payment and ownership terms here.]
        </p>
        <h2>Intellectual property</h2>
        <p>The Penaqure name, logo and website content belong to Penaqure unless stated otherwise.</p>
        <h2>Governing law</h2>
        <p>[State the governing law and jurisdiction, e.g. the laws of the United Arab Emirates.]</p>
        <h2>Contact</h2>
        <p>
          Questions about these terms: <a href={`mailto:${contact.email}`}>{contact.email}</a>
        </p>
      </section>
    </>
  );
}

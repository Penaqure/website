import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import ContactForm from '@/components/ContactForm';
import { contact } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Tell Penaqure about your project. Offices in Dubai, UAE and Kozhikode, Kerala.',
};

const tel = (p: string) => `tel:${p.replace(/\s+/g, '')}`;

export default function ContactPage() {
  return (
    <>
      <PageHero
        kicker="Contact"
        title={
          <>
            Let’s power your <span className="accent">next idea.</span>
          </>
        }
        intro="Tell us what you’re planning. We reply within one working day with next steps."
        crumbs={[{ href: '/contact', label: 'Contact' }]}
      />

      <section className="section contact-layout" style={{ paddingTop: 40 }}>
        <div className="reveal">
          <ContactForm />
        </div>

        <aside className="detail-side">
          <div className="glass side-card reveal">
            <div className="mono-label">Email</div>
            <a href={`mailto:${contact.email}`} className="phone" style={{ marginTop: 10 }}>
              {contact.email}
            </a>
          </div>
          {contact.offices.map((o) => (
            <div className="glass side-card reveal" key={o.city}>
              <div className="mono-label">{o.city}</div>
              {o.phones.map((p, i) => (
                <a key={p} href={tel(p)} className="phone" style={{ marginTop: i === 0 ? 10 : 4 }}>
                  {p}
                </a>
              ))}
            </div>
          ))}
          <a
            href={`https://wa.me/${contact.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-green reveal"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-1.3-.6-2.3-1.4-3-2.6-.2-.4.2-.4.6-1.2.1-.1 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 1.9s.8 2.2.9 2.4c.1.1 1.6 2.5 4 3.5 1.5.6 2.1.7 2.8.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2 0-.1-.2-.2-.4-.3z" />
            </svg>
            Chat on WhatsApp
          </a>
          <a href={contact.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-glass glass reveal">
            Follow on Instagram ↗
          </a>
        </aside>
      </section>
    </>
  );
}

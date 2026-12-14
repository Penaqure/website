import Link from 'next/link';
import { contact } from '@/lib/data';

export default function CtaBand({ title = 'Let’s power your next idea.' }: { title?: string }) {
  return (
    <section className="contact">
      <div className="contact-glow" aria-hidden="true" />
      <div className="contact-ring spin-slow" aria-hidden="true" />

      <div className="kicker reveal">Start a project</div>
      <h2 className="contact-title reveal">{title}</h2>
      <div className="reveal cta-actions">
        <Link href="/contact" className="btn btn-light btn-lg">
          Get in touch
        </Link>
        <a href={`mailto:${contact.email}`} className="btn btn-glass glass btn-lg">
          {contact.email}
        </a>
      </div>
    </section>
  );
}

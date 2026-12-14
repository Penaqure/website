import Link from 'next/link';
import { contact, nav, services } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="footer-wrap">
      <div className="footer-grid">
        <div className="footer-col footer-about">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-white.png" alt="Penaqure" width={147} height={26} />
          <p className="body">Where imagination meets implementation. IT solutions from Dubai and Kozhikode.</p>
          <a href={`mailto:${contact.email}`} className="footer-email">
            {contact.email}
          </a>
        </div>

        <div className="footer-col">
          <div className="mono-label">Pages</div>
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
        </div>

        <div className="footer-col">
          <div className="mono-label">Services</div>
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`}>
              {s.title}
            </Link>
          ))}
        </div>

        <div className="footer-col">
          <div className="mono-label">Offices</div>
          {contact.offices.map((o) => (
            <div key={o.city} className="footer-office">
              <span className="white">{o.city}</span>
              <a href={`tel:${o.phones[0].replace(/\s+/g, '')}`}>{o.phones[0]}</a>
            </div>
          ))}
        </div>
      </div>

      <div className="footer">
        <span>© {new Date().getFullYear()} Penaqure. All rights reserved.</span>
        <div className="footer-links">
          <Link href="/privacy">Privacy policy</Link>
          <Link href="/terms">Terms of service</Link>
          <a href={contact.instagram} target="_blank" rel="noopener noreferrer">
            Instagram ↗
          </a>
        </div>
      </div>
    </footer>
  );
}

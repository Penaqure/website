import { contact } from '@/lib/data';

const tel = (p: string) => `tel:${p.replace(/\s+/g, '')}`;

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <div className="contact-glow" aria-hidden="true" />
      <div className="contact-ring spin-slow" aria-hidden="true" />

      <div className="kicker reveal">Contact</div>
      <h2 className="contact-title reveal">Let’s power your next idea.</h2>
      <div className="reveal" style={{ marginTop: 40 }}>
        <a href={`mailto:${contact.email}`} className="btn btn-light btn-lg">
          {contact.email}
        </a>
      </div>

      <div className="offices">
        {contact.offices.map((o) => (
          <div className="office glass reveal" key={o.city}>
            <div className="mono-label">{o.city}</div>
            {o.phones.map((p, i) => (
              <a key={p} href={tel(p)} className="phone" style={{ marginTop: i === 0 ? 12 : 4 }}>
                {p}
              </a>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

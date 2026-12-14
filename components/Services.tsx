import Link from 'next/link';
import { services } from '@/lib/data';
import ServiceCard from './ServiceCard';

export default function Services() {
  return (
    <section id="services" className="section">
      <div className="kicker reveal">Services</div>
      <div className="section-head">
        <h2 className="h2 reveal">The energy behind your digital product.</h2>
        <div className="reveal" style={{ maxWidth: 360 }}>
          <p className="lede">Software development, cloud, data analytics and design, all handled by one team.</p>
          <Link href="/services" className="text-link">
            All services →
          </Link>
        </div>
      </div>

      <div className="service-grid">
        {services.map((s, i) => (
          <ServiceCard key={s.slug} service={s} index={i} />
        ))}
      </div>
    </section>
  );
}

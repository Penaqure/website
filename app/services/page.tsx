import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import ServiceCard from '@/components/ServiceCard';
import Process from '@/components/Process';
import CtaBand from '@/components/CtaBand';
import { services } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Custom software, websites, web applications, mobile apps, UI/UX design, data analytics and SEO from Penaqure in Dubai and Kozhikode.',
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        kicker="Services"
        title={
          <>
            Everything your product needs, <span className="accent">under one roof.</span>
          </>
        }
        intro="From the first Figma sketch to launch day and the support after it. Pick a service to see what's included."
        crumbs={[{ href: '/services', label: 'Services' }]}
      />
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="service-grid" style={{ marginTop: 0 }}>
          {services.map((s, i) => (
            <ServiceCard key={s.slug} service={s} index={i} />
          ))}
        </div>
      </section>
      <Process />
      <CtaBand title="Not sure which service you need?" />
    </>
  );
}

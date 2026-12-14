import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import PageHero from '@/components/PageHero';
import CtaBand from '@/components/CtaBand';
import { getService, services } from '@/lib/data';

type Params = { params: Promise<{ slug: string }> };

// Pre-render one page per service at build time.
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  return { title: s.title, description: s.intro };
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const others = services.filter((o) => o.slug !== s.slug).slice(0, 3);

  return (
    <>
      <PageHero
        kicker="Service"
        title={s.title}
        intro={s.intro}
        crumbs={[
          { href: '/services', label: 'Services' },
          { href: `/services/${s.slug}`, label: s.title },
        ]}
      />

      <section className="section detail" style={{ paddingTop: 40 }}>
        <div className="detail-main glass reveal">
          <div className="kicker">What’s included</div>
          <ul className="checklist">
            {s.includes.map((item) => (
              <li key={item}>
                <span className="check" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12l5 5 9-10" />
                  </svg>
                </span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <aside className="detail-side">
          <div className="glass side-card reveal">
            <div className="mono-label">Typical stack</div>
            <ul className="chips" style={{ marginTop: 16 }}>
              {s.stack.map((t) => (
                <li className="chip" key={t}>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="glass side-card reveal">
            <div className="mono-label">Ready to start?</div>
            <p className="body">Tell us about your project and we’ll reply within one working day.</p>
            <Link href="/contact" className="btn btn-light" style={{ marginTop: 20, width: '100%' }}>
              Get a quote
            </Link>
          </div>
        </aside>
      </section>

      <section className="section" style={{ paddingTop: 40 }}>
        <div className="kicker reveal">Other services</div>
        <div className="service-grid">
          {others.map((o) => (
            <Link key={o.slug} href={`/services/${o.slug}`} className="service-card glass reveal" style={{ minHeight: 180 }}>
              <div className="service-glow" aria-hidden="true" />
              <div>
                <h3 className="h3">{o.title}</h3>
                <p className="body">{o.text}</p>
                <span className="card-more">
                  Learn more <span aria-hidden="true">→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <CtaBand />
    </>
  );
}

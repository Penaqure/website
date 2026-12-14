import Link from 'next/link';
import type { Service } from '@/lib/data';

export default function ServiceCard({ service: s, index: i }: { service: Service; index: number }) {
  return (
    <Link
      href={`/services/${s.slug}`}
      className="service-card glass reveal"
      style={{ transitionDelay: `${(i % 3) * 80}ms` }}
    >
      <div className="service-glow" aria-hidden="true" />
      <div className="service-top">
        <span className="icon-ring">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={s.icon} />
          </svg>
        </span>
        <span className="mono-num">{String(i + 1).padStart(2, '0')}</span>
      </div>
      <div>
        <h3 className="h3">{s.title}</h3>
        <p className="body">{s.text}</p>
        <span className="card-more">
          Learn more <span aria-hidden="true">→</span>
        </span>
      </div>
    </Link>
  );
}

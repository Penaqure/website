import Link from 'next/link';
import { tech } from '@/lib/data';

export default function About() {
  return (
    <section id="about" className="section section-tight">
      <div className="about glass reveal">
        <div className="about-glow breathe" aria-hidden="true" />
        <p className="about-text">
          Our mission is to <span className="white">empower businesses and people through technology</span>. We
          innovate, collaborate closely, and build for a future where tech fits{' '}
          <span className="accent">seamlessly into everyday life.</span>
        </p>
        <ul className="chips" aria-label="Technologies we use">
          {tech.map((t) => (
            <li className="chip" key={t}>
              {t}
            </li>
          ))}
        </ul>
        <Link href="/about" className="text-link" style={{ position: 'relative', marginTop: 36 }}>
          More about Penaqure →
        </Link>
      </div>
    </section>
  );
}

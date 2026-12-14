import type { Metadata } from 'next';
import PageHero from '@/components/PageHero';
import CountUp from '@/components/CountUp';
import CtaBand from '@/components/CtaBand';
import { contact, pillars, stats, tech, values } from '@/lib/data';

export const metadata: Metadata = {
  title: 'About us',
  description:
    'Penaqure is an IT solutions provider with teams in Dubai and Kozhikode, focused on innovation and putting customers first.',
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About us"
        title={
          <>
            A small team with <span className="accent">big ambitions.</span>
          </>
        }
        intro="Penaqure is an IT solutions provider with teams in Dubai and Kozhikode. We help businesses succeed in the digital age, from software development to cloud, data analytics and design."
        crumbs={[{ href: '/about', label: 'About' }]}
      />

      {/* Stats */}
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="stats stats-wide glass reveal">
          {stats.map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat-value">
                <CountUp to={s.value} delay={200} />
                <span className="accent">{s.suffix}</span>
              </div>
              <div className="mono-label">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Mission / Plan / Vision */}
      <section className="section">
        <div className="kicker reveal">What drives us</div>
        <h2 className="h2 reveal" style={{ marginTop: 18 }}>
          Mission, plan and vision.
        </h2>
        <div className="pillar-grid">
          {pillars.map((p, i) => (
            <article className="pillar glass reveal" key={p.title} style={{ transitionDelay: `${i * 100}ms` }}>
              <span className="pillar-num mono-num">0{i + 1}</span>
              <h3 className="h3">{p.title}</h3>
              <p className="body">{p.text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Values */}
      <section className="section">
        <div className="kicker reveal">How we work with you</div>
        <div className="values">
          {values.map((v) => (
            <div className="value reveal" key={v.title}>
              <span className="value-square" aria-hidden="true" />
              <div>
                <h3 className="h3">{v.title}</h3>
                <p className="body">{v.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Offices + stack */}
      <section className="section section-tight">
        <div className="about glass reveal">
          <div className="about-glow breathe" aria-hidden="true" />
          <div className="kicker" style={{ position: 'relative' }}>
            Two offices, one team
          </div>
          <div className="office-grid">
            {contact.offices.map((o) => (
              <div key={o.city}>
                <h3 className="h3">{o.city}</h3>
                {o.phones.map((p) => (
                  <a key={p} href={`tel:${p.replace(/\s+/g, '')}`} className="phone" style={{ marginTop: 8 }}>
                    {p}
                  </a>
                ))}
              </div>
            ))}
          </div>
          <div className="mono-label" style={{ position: 'relative', marginTop: 48 }}>
            Our stack
          </div>
          <ul className="chips" style={{ marginTop: 16 }}>
            {tech.map((t) => (
              <li className="chip" key={t}>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title="Let’s build something together." />
    </>
  );
}

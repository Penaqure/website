import Link from 'next/link';

type Crumb = { href: string; label: string };

type Props = {
  kicker: string;
  title: React.ReactNode;
  intro?: string;
  crumbs?: Crumb[];
};

/** Shared header for inner pages: breadcrumbs, title and a smaller glowing orb. */
export default function PageHero({ kicker, title, intro, crumbs }: Props) {
  return (
    <section className="page-hero">
      <div className="page-orb" aria-hidden="true">
        <div className="orb-halo breathe" />
        <div className="orb-rays spin" />
        <div className="orb-core" />
        <div className="orb-ring spin-slow">
          <span className="spark spark-a" />
        </div>
      </div>
      <div className="page-hero-inner">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="crumbs fade">
            <Link href="/">Home</Link>
            {crumbs.map((c) => (
              <span key={c.href}>
                <span aria-hidden="true"> / </span>
                <Link href={c.href}>{c.label}</Link>
              </span>
            ))}
          </nav>
        )}
        <div className="kicker fade d1">{kicker}</div>
        <h1 className="page-title fade d1">{title}</h1>
        {intro && <p className="page-intro fade d2">{intro}</p>}
      </div>
    </section>
  );
}

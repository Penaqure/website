import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="page-hero" style={{ minHeight: 640 }}>
      <div className="page-orb" aria-hidden="true">
        <div className="orb-halo breathe" />
        <div className="orb-rays spin" />
        <div className="orb-core" />
      </div>
      <div className="page-hero-inner" style={{ textAlign: 'center', alignItems: 'center' }}>
        <div className="kicker fade">Error 404</div>
        <h1 className="page-title fade d1">This page drifted off.</h1>
        <p className="page-intro fade d2">The page you’re looking for doesn’t exist or has moved.</p>
        <div className="fade d3" style={{ marginTop: 32 }}>
          <Link href="/" className="btn btn-light">
            Back to home
          </Link>
        </div>
      </div>
    </section>
  );
}

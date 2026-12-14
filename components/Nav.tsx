'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { nav } from '@/lib/data';

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close the mobile menu whenever the route changes.
  useEffect(() => setOpen(false), [pathname]);

  const isActive = (href: string) => (href === '/' ? pathname === '/' : pathname.startsWith(href));

  return (
    <header className="nav-wrap">
      <nav className="nav glass" aria-label="Main">
        <Link href="/" className="brand" aria-label="Penaqure home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo-white.png" alt="Penaqure" width={147} height={26} />
        </Link>

        <div className="nav-links">
          {nav.slice(0, -1).map((item) => (
            <Link key={item.href} href={item.href} className={`nav-link ${isActive(item.href) ? 'active' : ''}`}>
              {item.label}
            </Link>
          ))}
          <Link href="/contact" className="btn btn-light btn-sm">
            Get in touch
          </Link>
        </div>

        <button
          type="button"
          className="menu-btn"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`burger ${open ? 'x' : ''}`} aria-hidden="true">
            <span />
            <span />
          </span>
        </button>
      </nav>

      <div className={`mobile-menu glass ${open ? 'open' : ''}`}>
        {nav.map((item, i) => (
          <Link
            key={item.href}
            href={item.href}
            className={`mobile-link ${isActive(item.href) ? 'active' : ''}`}
            style={{ transitionDelay: open ? `${i * 50}ms` : '0ms' }}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </header>
  );
}

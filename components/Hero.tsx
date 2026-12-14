'use client';

import { useMemo, useRef, useState, type MouseEvent } from 'react';
import Link from 'next/link';
import CountUp from './CountUp';
import { stats } from '@/lib/data';

function makeStars(count: number) {
  // Seeded so server and client render the same stars (no hydration mismatch).
  let seed = 7;
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  return Array.from({ length: count }, () => ({
    left: `${(rnd() * 100).toFixed(2)}%`,
    top: `${(rnd() * 100).toFixed(2)}%`,
    size: rnd() < 0.8 ? 1.5 : 2.5,
    delay: `${(rnd() * 3).toFixed(2)}s`,
  }));
}

export default function Hero() {
  const stars = useMemo(() => makeStars(46), []);
  const [shift, setShift] = useState({ x: 0, y: 0 });
  const frame = useRef(0);

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 40;
    const y = ((e.clientY - r.top) / r.height - 0.5) * 30;
    cancelAnimationFrame(frame.current);
    frame.current = requestAnimationFrame(() => setShift({ x, y }));
  };

  return (
    <section id="home" className="hero" onMouseMove={onMove}>
      <div className="stars" aria-hidden="true">
        {stars.map((s, i) => (
          <span
            key={i}
            className="star"
            style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDelay: s.delay }}
          />
        ))}
      </div>

      <div className="orb" style={{ transform: `translate(${shift.x}px, ${shift.y}px)` }} aria-hidden="true">
        <div className="orb-halo breathe" />
        <div className="orb-rays spin" />
        <div className="orb-rays-inner spin-rev" />
        <div className="orb-core" />
        <div className="orb-ring spin-slow">
          <span className="spark spark-a" />
          <span className="spark spark-b" />
        </div>
        <div className="orb-ring-dashed spin">
          <span className="spark spark-c" />
        </div>
        <div className="orb-beam flow" />
      </div>

      <div className="eyebrow glass fade">
        <span className="dot" />
        IT solutions · Dubai &amp; Kozhikode
      </div>

      <h1 className="hero-title fade d1">
        Where imagination
        <br />
        meets implementation
      </h1>

      <p className="hero-sub fade d2">
        We design and build software, web and mobile apps that power growing businesses — from first idea to launch.
      </p>

      <div className="hero-actions fade d3">
        <Link href="/contact" className="btn btn-light">
          Start a project
        </Link>
        <Link href="/services" className="btn btn-glass glass">
          Explore services
        </Link>
      </div>

      <div className="stats glass fade d4">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <div className="stat-value">
              <CountUp to={s.value} />
              <span className="accent">{s.suffix}</span>
            </div>
            <div className="mono-label">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

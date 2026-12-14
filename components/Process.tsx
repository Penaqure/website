import { steps } from '@/lib/data';

export default function Process() {
  return (
    <section id="process" className="section">
      <div className="kicker reveal">How we work</div>
      <h2 className="h2 reveal" style={{ marginTop: 18 }}>
        From spark to launch.
      </h2>

      <div className="process">
        <div className="process-line" aria-hidden="true" />
        <div className="process-line flow" aria-hidden="true" />
        <ol className="process-grid">
          {steps.map((s, i) => (
            <li className="reveal" key={s.title} style={{ transitionDelay: `${i * 100}ms` }}>
              <span className="node" aria-hidden="true" />
              <div className="mono-num" style={{ marginTop: 26 }}>
                STEP {String(i + 1).padStart(2, '0')}
              </div>
              <h3 className="h3" style={{ marginTop: 8 }}>
                {s.title}
              </h3>
              <p className="body">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

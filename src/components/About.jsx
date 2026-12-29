import './About.css';

const STATS = [
  { value: '2+', label: 'Years building apps' },
  { value: '3', label: 'Web systems built' },
  { value: '2', label: 'Mobile apps built' },
  { value: '2+', label: 'Happy clients' },
];

function Portrait() {
  return (
    <div className="portrait">
      <svg className="portrait-rings" aria-hidden="true" viewBox="0 0 470 470">
        {Array.from({ length: 10 }, (_, i) => (
          <ellipse
            key={i}
            cx="235"
            cy="235"
            rx={214 + i * 5}
            ry={204 - i * 3}
            transform={`rotate(${i * 11} 235 235)`}
            opacity={0.5 - 0.045 * i}
          />
        ))}
      </svg>
      <svg className="portrait-man" role="img" aria-label="Icon of a man" viewBox="0 0 400 400">
        <path d="M46 400C46 322 108 292 200 292S354 322 354 400Z" fill="#0A1020" />
        <path d="M150 297L200 356L250 297L232 284H168Z" fill="#EAF2FF" />
        <path d="M170 236H230V292C230 312 170 312 170 292Z" fill="#B4CEFF" />
        <ellipse cx="137" cy="188" rx="13" ry="20" fill="#B4CEFF" />
        <ellipse cx="263" cy="188" rx="13" ry="20" fill="#B4CEFF" />
        <path d="M138 150C138 112 164 96 200 96S262 112 262 150V196C262 240 232 268 200 268S138 240 138 196Z" fill="#DCE9FF" />
        <path d="M132 178C122 106 154 74 206 72C262 70 284 112 268 178C264 160 258 148 248 140C220 150 184 146 164 128C150 140 138 156 132 178Z" fill="#0A1020" />
      </svg>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="about light">
      <div className="about-inner wrap">
        <Portrait />
        <div className="about-copy">
          <h2 className="display section-title">I build it, ship it and keep it running</h2>
          <p>
            My systems run real business: sales orders and dispatch, product returns, an NGO’s
            donation records. I care about clean architecture, fast queries and building things
            people rely on. I’m open to jobs and freelance work.
          </p>
          <dl className="stats">
            {STATS.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.label}</dt>
                <dd className="display">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

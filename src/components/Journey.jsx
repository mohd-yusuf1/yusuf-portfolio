import Icon from './Icon';
import './Journey.css';

const STEPS = [
  {
    icon: 'degree',
    when: '2022 to 2026',
    title: 'Bachelor of Computer Applications',
    place: 'IGNOU',
    body: 'Finished alongside my job at XPEYE Electronic.',
  },
  {
    icon: 'code',
    when: 'January 2025 to now',
    title: 'Full stack developer',
    place: 'XPEYE Electronic',
    body: 'Built SOM and RMA, designed the order and dispatch schemas, sped up slow SQL, and run the apps on AWS.',
    current: true,
  },
  {
    icon: 'chart',
    when: 'Next',
    title: 'Data engineering',
    place: 'ETL and analytics',
    body: 'Moving my focus to pipelines with Python, PySpark and Databricks, alongside app work.',
  },
];

export default function Journey() {
  return (
    <section id="journey" className="light">
      <div className="journey-inner wrap">
        <h2 className="display section-title">The road so far</h2>
        <div className="journey-road">
          <svg className="journey-path" aria-hidden="true" viewBox="0 0 1200 60" preserveAspectRatio="none">
            <path d="M30 30C150 -20 290 80 440 30C580 -20 700 80 840 30C960 -14 1080 60 1200 20" />
          </svg>
          <ol className="journey-steps">
            {STEPS.map((step) => (
              <li key={step.title} className={step.current ? 'is-current' : ''}>
                <span className="journey-node"><Icon name={step.icon} size={26} strokeWidth={1.8} /></span>
                <p className="journey-when">{step.when}</p>
                <h3>{step.title}</h3>
                <p className="journey-place">{step.place}</p>
                <p className="journey-text">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

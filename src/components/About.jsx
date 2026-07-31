import './About.css';

const INFO = [
  {
    label: 'Name',
    value: 'Mohammad Yusuf',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    label: 'Location',
    value: 'New Delhi, India',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 10c0 7-9 12-9 12s-9-5-9-12a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    label: 'Email',
    value: 'yusufsheikh5348309@gmail.com',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 6c0-1.1-.9-2-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V6z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    label: 'Availability',
    value: 'Open to work',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
  {
    label: 'Experience',
    value: '2+ Years',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
      </svg>
    ),
  },
  {
    label: 'Freelance',
    value: 'Available',
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="22" y1="2" x2="11" y2="13" />
        <polygon points="22 2 15 22 11 13 2 9 22 2" />
      </svg>
    ),
  },
];

export default function About() {
  return (
    <section id="about">
      <div className="section-head">
        <span className="section-eyebrow">About Me</span>
        <h2 className="section-title">
          Passionate about turning ideas into{' '}
          <span style={{ color: 'var(--primary)' }}>real-world solutions.</span>
        </h2>
      </div>

      <div className="about-grid">
        <div className="about-left">
          <p>
            I'm a Full Stack Developer with 2+ years of hands-on experience building production
            websites (React, Node.js, and PostgreSQL) & mobile app (React Native, Node.js, and Expo). I've shipped systems currently
            live in business use, deployed and managed on AWS.
          </p>
          <p>
            I'm currently upskilling into Data Engineering — Python, PySpark, and Databricks — to
            bridge backend development with data workflows. I care about clean architecture, query
            performance, and building things people actually rely on.
          </p>
          <a href="#contact" className="btn btn-outline">
            More About Me
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
        </div>

        <div className="info-grid">
          {INFO.map((item) => (
            <div className="info-item" key={item.label}>
              <span className="ico">{item.icon}</span>
              <div>
                <span className="label">{item.label}</span>
                <span className="value">{item.value}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

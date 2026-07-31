import './Experience.css';

const EXPERIENCE = [
  {
    date: 'Jan 2025 — Present',
    role: 'Full Stack Developer',
    company: 'XPEYE ELECTRONICS PVT.LTD',
    points: [
      'Developed and maintained full-stack applications using React, Node.js, and PostgreSQL, improving system reliability and user experience.',
      'Optimized complex SQL queries, reducing data retrieval times and improving application performance.',
      'Designed database schemas for order management and dispatch workflows supporting end-to-end business operations.',
      'Deployed and managed applications on AWS (EC2, RDS, S3, CloudFront) ensuring high availability, scalability, and security.',
      'Built the RMA system, live in production on the Infinity platform, and the SOM system, live on AWS infrastructure.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience">
      <div className="section-head">
        <span className="section-eyebrow">Experience</span>
        <h2 className="section-title">Where I've worked</h2>
      </div>

      <div className="timeline">
        {EXPERIENCE.map((job) => (
          <div className="tl-item" key={job.company}>
            <div>
              <div className="tl-date">{job.date}</div>
            </div>
            <div>
              <div className="tl-role">{job.role}</div>
              <div className="tl-company">{job.company}</div>
              <ul className="tl-list">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

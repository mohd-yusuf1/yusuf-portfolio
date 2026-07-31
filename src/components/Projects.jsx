import './Projects.css';
import { withBase } from '../utils/paths';

const GoArrow = () => (
  <span className="go-arrow">
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
      <line x1="7" y1="17" x2="17" y2="7" />
      <polyline points="7 7 17 7 17 17" />
    </svg>
  </span>
);

const PROJECTS = [
  {
    tag: 'Live on Infinity',
    title: 'RMA System',
    heading: 'RMA – Return Merchandise Authorization',
    desc: 'A full-stack platform that streamlines product return and authorization workflows, with backend logic tuned for high-volume transactions.',
    stack: ['HTML5,CSS3,Javascript', 'Php', 'MySQL', 'Infinity'],
    media: 'media-1',
    image: '/images/projects/rma-system.png',
    href:  'https://xpia-rma.great-site.net/'
  },
  {
    tag: 'Live on AWS',
    title: 'Sales Order Management',
    heading: 'SOM – Sales Order Management System',
    desc: 'A comprehensive order management system deployed on AWS EC2 and RDS, built for high availability and seamless production order processing.',
    stack: ['React', 'Node.js', 'Express.js', 'PostgreSql', 'AWS'],
    media: 'media-2',
    image: '/images/projects/som-system.png',
  },
  {
    tag: 'Live · raaheaakhirah.org',
    title: 'Raah-e-Akhirah',
    heading: 'Raah-e-Akhirah – NGO Website',
    desc: 'Built a full-stack client website for an NGO with an admin panel supporting CRUD operations for donation records, projects, and QR codes.Designed a JSON file and folder-based storage system to persist and manage all admin-entered data.',
    stack: ['Client Project', 'HTML5', 'CSS3', 'Javascript', 'JSON', 'Cloudflare'],
    media: 'media-3',
    image: '/images/projects/raah-e-akhirah.png',
    href: 'https://raaheaakhirah.org/',
  },
];

export default function Projects() {
  return (
    <section id="projects">
      <div className="projects-head">
        <div className="section-head" style={{ marginBottom: 0 }}>
          <span className="section-eyebrow">Featured Projects</span>
          <h2 className="section-title">Some of my recent work</h2>
        </div>
      </div>

      <div className="projects-grid">
        {PROJECTS.map((project) => {
          const CardTag = project.href ? 'a' : 'div';
          const cardProps = project.href
            ? { href: project.href, target: '_blank', rel: 'noopener' }
            : {};

          return (
            <CardTag className="project-card" key={project.title} {...cardProps}>
              <div className={`project-media ${project.media}`}>
                <img
                  className="project-media-img"
                  src={withBase(project.image)}
                  alt={project.heading}
                  loading="lazy"
                />
                <div className="project-media-overlay">
                  <span className="tag">{project.tag}</span>
                  <div className="media-title">{project.title}</div>
                </div>
              </div>
              <div className="project-body">
                <h4>{project.heading}</h4>
                <p>{project.desc}</p>
                <div className="project-tags">
                  <div className="tag-row">
                    {project.stack.map((s) => (
                      <span className="stack-tag" key={s}>{s}</span>
                    ))}
                  </div>
                  <GoArrow />
                </div>
              </div>
            </CardTag>
          );
        })}
      </div>
    </section>
  );
}

import Icon from './Icon';
import { withBase } from '../utils/paths';
import './Projects.css';

const PROJECTS = [
  {
    name: 'SOM',
    line: 'Sales orders, from entry to dispatch',
    body: 'Orders, clients, dispatch and daily reports in one system. Built at XPEYE Electronic, deployed on AWS.',
    stack: 'React, Node.js, Express, PostgreSQL, AWS',
    image: '/images/projects/som.jpg',
    alt: 'SOM dashboard with order, client and user counts above a chart',
    href: '#contact',
    action: 'Ask for a walkthrough',
  },
  {
    name: 'RMA',
    line: 'Product returns, handled in one place',
    body: 'Return requests, approvals and challans with a live dashboard. Built at XPEYE Electronic, live on Infinity.',
    stack: 'PHP, MySQL, JavaScript',
    image: '/images/projects/rma.jpg',
    alt: 'RMA dashboard with case and challan totals above two charts',
    href: 'https://xpia-rma1.great-site.net/',
    action: 'Open RMA',
  },
  {
    name: 'Raah-e-Aakhirah',
    line: 'A relief NGO that runs its own site',
    body: 'Freshly redesigned, with live campaigns, funding progress and video reports. An admin panel lets the team run it. I did all of it, from planning to launch.',
    stack: 'JavaScript, JSON storage, Cloudflare',
    image: '/images/projects/raah-e-aakhirah.jpg',
    alt: 'Raah-e-Aakhirah home page with the headline Delivering Hope to Gaza',
    href: 'https://raaheaakhirah.org/',
    action: 'Visit the site',
  },
];

export default function Projects() {
  return (
    <section id="work" className="work">
      <div className="work-inner wrap">
        <h2 className="display section-title metal">Built and shipped</h2>
        <div className="work-cards">
          {PROJECTS.map((project) => {
            const external = project.href.startsWith('http');
            return (
              <article key={project.name} className="work-card">
                <img src={withBase(project.image)} alt={project.alt} loading="lazy" />
                <div className="work-body">
                  <h3 className="display">{project.name}</h3>
                  <p className="work-line">{project.line}</p>
                  <p className="work-text">{project.body}</p>
                  <p className="work-stack">{project.stack}</p>
                  <a
                    href={project.href}
                    target={external ? '_blank' : undefined}
                    rel={external ? 'noopener' : undefined}
                  >
                    {project.action}
                    <Icon name="arrow" size={18} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

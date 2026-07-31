import './Hero.css';
import { withBase } from '../utils/paths';

const SOCIALS = [
  {
    href: 'https://www.linkedin.com/in/mohammad-yusuf-8419b9333',
    title: 'LinkedIn',
    external: true,
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
        <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
      </svg>
    ),
  },
  {
    href: 'mailto:yusufsheikh5348309@gmail.com',
    title: 'Email',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M22 6c0-1.1-.9-2-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V6z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    href: 'tel:+918076548353',
    title: 'Phone',
    icon: (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
];

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <span className="eyebrow">FULL STACK DEVELOPER & ASPIRING DATA ENGINEER</span>
        <h1>
          I build scalable
          <br />
          <span className="accent">websites & mobile app</span>
          <br />
          that drive real results.
          <span className="cursor">&nbsp;</span>
        </h1>
        <p className="lede">
          Specializing in the PERN stack, I build fast, reliable applications —
          from production business systems to client-facing sites or app — that ship and stay live.
        </p>
        <div className="hero-ctas">
          <a href="#projects" className="btn btn-primary">
            View My Work
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </a>
          <a href="#contact" className="btn btn-outline">
            Let's Talk
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
          </a>
        </div>
        <span className="connect-label">Connect with me</span>
        <div className="connect-icons">
          {SOCIALS.map((s) => (
            <a
              key={s.title}
              className="icon-btn"
              href={s.href}
              target={s.external ? '_blank' : undefined}
              rel={s.external ? 'noopener' : undefined}
              title={s.title}
            >
              {s.icon}
            </a>
          ))}
        </div>
      </div>

      <div className="hero-visual">
        <div className="blob" />
        <div className="dot dot1" />
        <div className="dot dot2" />
        <div className="photo-frame">
          <img src={withBase('/images/premium_vector-1682269287900-d96e9a6c188b.avif?w=800&h=800&fit=crop')} alt="Mohammad Yusuf" />
        </div>
        <div className="badge-corner">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="16 18 22 12 16 6" />
            <polyline points="8 6 2 12 8 18" />
          </svg>
        </div>
        <div className="float-card">
          <div className="ico">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2l2.4 6.5L21 9l-5 4.6L17.4 21 12 17.3 6.6 21 8 13.6 3 9l6.6-.5z" />
            </svg>
          </div>
          <div>
            <strong>2+</strong>
            <span>Years of experience building websites & mobile apps</span>
          </div>
        </div>
      </div>
    </section>
  );
}

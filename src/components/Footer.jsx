import './Footer.css';

const QUICK_LINKS = ['About', 'Skills', 'Projects', 'Experience'];
const SERVICES = ['Web Development', 'App Development', 'Data Extraction', 'Data Cleaning', 'Data Transformation'];

export default function Footer() {
  return (
    <footer id="contact">
      <div className="footer-grid">
        <div className="footer-brand">
          <div className="logo"><span className="bracket">&lt;/&gt;</span> Yusuf.</div>
          <p>Full Stack Developer building reliable, scalable websites & mobile apps and bridging into data engineering.</p>
          <div className="footer-social">
            <a className="icon-btn" href="https://www.linkedin.com/in/mohammad-yusuf-8419b9333" target="_blank" rel="noopener" title="LinkedIn">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.36V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
              </svg>
            </a>
            <a className="icon-btn" href="mailto:yusufsheikh5348309@gmail.com" title="Email">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M22 6c0-1.1-.9-2-2-2H4a2 2 0 0 0-2 2v12c0 1.1.9 2 2 2h16a2 2 0 0 0 2-2V6z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
            </a>
            <a className="icon-btn" href="tel:+918076548353" title="Phone">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <h5>Quick Links</h5>
          <ul>
            {QUICK_LINKS.map((link) => (
              <li key={link}><a href={`#${link.toLowerCase()}`}>{link}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h5>Services</h5>
          <ul>
            {SERVICES.map((service) => (
              <li key={service}><a href="#">{service}</a></li>
            ))}
          </ul>
        </div>

        <div>
          <h5>Let's Connect</h5>
          <ul>
            <li><a href="mailto:yusufsheikh5348309@gmail.com">yusufsheikh5348309@gmail.com</a></li>
            <li><a href="tel:+918076548353">+91 80765 48353</a></li>
            <li><a href="#">New Delhi, India</a></li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Mohammad Yusuf. All rights reserved.</span>
        <span>Built with React &amp; Node.js in spirit, plain HTML in practice.</span>
      </div>
    </footer>
  );
}

import './CtaBanner.css';

export default function CtaBanner() {
  return (
    <section id="ctabanner">
      <div className="cta-banner">
        <div className="cta-inner">
          <div className="cta-left">
            <div className="cta-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2">
                <line x1="22" y1="2" x2="11" y2="13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>
            </div>
            <div>
              <h3>Let's build something amazing together</h3>
              <p>I'm always open to discussing new projects, creative ideas, or opportunities to collaborate.</p>
            </div>
          </div>
          <div className="cta-right">
            <a href="#home" className="btn btn-white">Get In Touch</a>
          </div>
        </div>
      </div>
    </section>
  );
}

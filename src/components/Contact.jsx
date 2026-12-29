import Icon from './Icon';
import Silk from './Silk';
import { EMAIL, LINKEDIN, PHONE, PHONE_LABEL } from '../data/profile';
import './Contact.css';

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <Silk variant="contact" />
      <div className="contact-inner wrap">
        <div className="contact-row">
          <div className="contact-lead">
            <h2 className="display metal">Let’s build yours</h2>
            <a href={`mailto:${EMAIL}`} className="btn btn-primary">
              Email me
              <Icon name="arrow" />
            </a>
          </div>
          <div className="contact-card">
            <a href={`mailto:${EMAIL}`}><span>Email</span><strong>{EMAIL}</strong></a>
            <a href={`tel:${PHONE}`}><span>Phone</span><strong>{PHONE_LABEL}</strong></a>
            <a href={LINKEDIN} target="_blank" rel="noopener"><span>LinkedIn</span><strong>mohammad-yusuf</strong></a>
            <div><span>Based in</span><strong>New Delhi, India</strong></div>
          </div>
        </div>
        <footer>© {new Date().getFullYear()} Yusuf</footer>
      </div>
    </section>
  );
}

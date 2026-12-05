import Section from '../components/Section';
import { profile } from '../data/profile';

export default function Contact() {
  return (
    <Section id="contact" title="Contact">
      <div className="card">
        <p>The best way to reach me is via Gmail, WhatsApp, or LinkedIn.</p>
      </div>

      <div className="btns">
        {profile.email && (
          <a
            className="btn"
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${profile.email}`}
            target="_blank"
            rel="noreferrer"
          >
            Gmail
          </a>
        )}
        {profile.whatsapp && (
          <a
            className="btn"
            href={`https://wa.me/${profile.whatsapp}`}
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp
          </a>
        )}
        <a
          className="btn"
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
        >
          LinkedIn
        </a>
        <a
          className="btn"
          href={profile.github}
          target="_blank"
          rel="noreferrer"
        >
          GitHub
        </a>
      </div>
    </Section>
  );
}
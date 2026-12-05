import { ExternalLink } from 'lucide-react';
import Section from '../components/Section';
import { certifications } from '../data/profile';

export default function Certifications() {
  return (
    <Section id="certifications" title="Training & Certifications">
      <div className="grid2">
        {certifications.map((c) => (
          <article className="card cert" key={c.title}>
            {c.image && (
              <a href={c.image} target="_blank" rel="noreferrer" aria-label={`View ${c.title} certificate`}>
                <img src={c.image} alt={`${c.title} certificate`} loading="lazy" />
              </a>
            )}
            <div className="row">
              <h3>{c.title}</h3>
              <span className="mono muted">{c.date}</span>
            </div>
            <p className="muted">{c.issuer}</p>
            {c.details && <p>{c.details}</p>}
            {c.credentialUrl && (
              <div className="btns">
                <a className="btn" href={c.credentialUrl} target="_blank" rel="noreferrer">
                  <ExternalLink size={16} /> View Credential
                </a>
              </div>
            )}
          </article>
        ))}
      </div>
    </Section>
  );
}
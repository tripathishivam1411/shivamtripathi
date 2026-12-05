import Section from '../components/Section';
import { education } from '../data/profile';

export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="timeline">
        {education.map((edu) => (
          <div className="card" key={edu.degree}>
            <div className="row">
              <h3>{edu.degree}</h3>
              <span className="mono muted">{edu.period}</span>
            </div>
            <p className="muted">{edu.school}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}
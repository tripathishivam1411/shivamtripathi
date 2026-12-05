import Section from '../components/Section';import {experience,achievements} from '../data/profile';
export default function Experience(){return <Section id="experience" title="Experience"><div className="timeline">
  {experience.map(e=><article className="card" key={e.role}><div className="row"><h3>{e.role}</h3><span className="mono muted">{e.period}</span></div><p className="muted">{e.org}</p><ul>{e.points.map(p=><li key={p}>{p}</li>)}</ul></article>)}</div>
  <h3 className="sub">Achievements</h3><ul className="plain">{achievements.map(a=><li key={a}>{a}</li>)}</ul></Section>}

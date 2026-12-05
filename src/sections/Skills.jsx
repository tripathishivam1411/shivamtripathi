import Section from '../components/Section';import {skills} from '../data/profile';
export default function Skills(){return <Section id="skills" title="Skills & Technologies"><div className="grid3">
  {Object.entries(skills).map(([k,v])=><div className="card" key={k}><h3>{k}</h3><ul className="chips">{v.map(s=><li key={s}>{s}</li>)}</ul></div>)}</div></Section>}

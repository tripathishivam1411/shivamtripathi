import {ExternalLink} from 'lucide-react';import Section from '../components/Section';import {codingProfiles} from '../data/profile';
export default function Profiles(){return <Section id="profiles" title="Coding Profiles"><div className="grid3">
  {codingProfiles.map(p=><a className="card link" key={p.name} href={p.url} target="_blank" rel="noreferrer"><h3>{p.name} <ExternalLink size={14}/></h3><p className="mono muted">@{p.handle}</p></a>)}</div>
  </Section>}

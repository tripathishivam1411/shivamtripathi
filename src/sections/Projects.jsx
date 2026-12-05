import {Github,ExternalLink} from 'lucide-react';import Section from '../components/Section';import {projects} from '../data/projects';
export default function Projects(){return <Section id="projects" title="Featured Projects"><div className="grid2">
  {projects.filter(p=>p.featured).map(p=><article className="card proj" key={p.name}>
    {p.image?<img src={p.image} alt={`${p.name} screenshot`} loading="lazy" width="640" height="360"/>:<div className="shot mono" aria-hidden="true">{p.stack[0]}</div>}
    <h3>{p.name}</h3><p>{p.summary}</p>
    <ul className="chips">{p.stack.map(s=><li key={s}>{s}</li>)}</ul>
    <ul>{p.features.map(f=><li key={f}>{f}</li>)}</ul>
    <div className="btns"><a className="btn" href={p.repo} target="_blank" rel="noreferrer"><Github size={16}/> Repository</a>
      {p.live&&<a className="btn primary" href={p.live} target="_blank" rel="noreferrer"><ExternalLink size={16}/> Live Demo</a>}</div>
  </article>)}</div></Section>}

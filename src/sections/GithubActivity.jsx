import Section from '../components/Section';import useGithub from '../hooks/useGithub';import {profile} from '../data/profile';
export default function GithubActivity(){
  const d=useGithub();const total=d.status==='ok'?Object.values(d.langs).reduce((a,b)=>a+b,0):0;
  return <Section id="github" title="GitHub Activity">
    {d.status==='loading'&&<p className="muted" role="status">Loading GitHub data…</p>}
    {d.status==='error'&&<p className="muted">Live GitHub data is unavailable right now. <a href={profile.github} target="_blank" rel="noreferrer">View the profile on GitHub</a>.</p>}
    {d.status==='ok'&&<div className="grid2">
      <div className="card"><h3>Overview</h3><p><b>{d.count}</b> public repositories · <b>{d.followers}</b> followers</p>
        <h3 className="sub">Languages (by repository)</h3>
        {Object.entries(d.langs).sort((a,b)=>b[1]-a[1]).map(([l,n])=><div className="bar" key={l}><span>{l}</span><i style={{width:`${(n/total)*100}%`}}/><em>{n}</em></div>)}</div>
      <div className="card"><h3>Recently updated</h3><ul className="plain">{d.recent.map(r=><li key={r.id}><a href={r.html_url} target="_blank" rel="noreferrer">{r.name}</a>{r.language&&<span className="muted"> · {r.language}</span>}</li>)}</ul></div></div>}
    <p><a className="btn" href={profile.github} target="_blank" rel="noreferrer">Open GitHub profile</a></p></Section>}

import {Github,Linkedin,Download,FolderOpen} from 'lucide-react';import {profile} from '../data/profile';
const initials=profile.name.split(' ').map(w=>w[0]).join('');
export default function Hero(){
  return <section id="home" className="hero"><div className="wrap herogrid">
    <div>
      <p className="mono prompt" aria-hidden="true">$ whoami</p>
      <h1>{profile.name}</h1>
      <p className="role">{profile.title}</p>
      <p className="lead">{profile.intro}</p>
      <div className="btns">
        <a className="btn primary" href="#projects"><FolderOpen size={16}/> View Projects</a>
        <a className="btn" href={profile.resume} download><Download size={16}/> Download Resume</a>
        <a className="btn ghost" href={profile.github} target="_blank" rel="noreferrer"><Github size={16}/> GitHub</a>
        <a className="btn ghost" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> LinkedIn</a>
      </div>
    </div>
    <div className="avatar" aria-label="Profile picture">{profile.avatar?<img src={profile.avatar} alt={profile.name} width="260" height="260"/>:<span aria-hidden="true">{initials}</span>}</div>
  </div></section>;
}

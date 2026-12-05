import {useState} from 'react';import {Sun,Moon,Menu,X} from 'lucide-react';
const links = [
  ['about', 'About'],
  ['skills', 'Skills'],
  ['experience', 'Experience'],
  ['projects', 'Projects'],
  ['education', 'Education'],
  ['certifications', 'Certifications'],
  ['profiles', 'Profiles'],
  ['github', 'GitHub'],
  ['contact', 'Contact'],
];
export default function Nav({theme,toggle}){
  const [open,setOpen]=useState(false);
  return <header className="nav"><div className="wrap navin">
    <a href="#home" className="logo" aria-label="Home">Shivam<span>.dev</span></a>
    <nav className={open?'links open':'links'} aria-label="Primary">{links.map(([id,l])=><a key={id} href={'#'+id} onClick={()=>setOpen(false)}>{l}</a>)}</nav>
    <div className="navbtns">
      <button className="icon" onClick={toggle} aria-label={`Switch to ${theme==='dark'?'light':'dark'} theme`}>{theme==='dark'?<Sun size={18}/>:<Moon size={18}/>}</button>
      <button className="icon menu" onClick={()=>setOpen(o=>!o)} aria-expanded={open} aria-label="Toggle menu">{open?<X size={18}/>:<Menu size={18}/>}</button>
    </div></div></header>;
}

import {useState,useEffect} from 'react';
import {profile} from '../data/profile';
export default function useGithub(){
  const [d,setD]=useState({status:'loading'});
  useEffect(()=>{const c=new AbortController();
    Promise.all([fetch(`https://api.github.com/users/${profile.githubUser}`,{signal:c.signal}),fetch(`https://api.github.com/users/${profile.githubUser}/repos?per_page=100&sort=pushed`,{signal:c.signal})])
    .then(async([u,r])=>{if(!u.ok||!r.ok)throw new Error('api');const user=await u.json(),repos=await r.json();
      const langs={};repos.filter(x=>!x.fork&&x.language).forEach(x=>langs[x.language]=(langs[x.language]||0)+1);
      setD({status:'ok',count:user.public_repos,followers:user.followers,langs,recent:repos.slice(0,4)})})
    .catch(e=>{if(e.name!=='AbortError')setD({status:'error'})});
    return()=>c.abort()},[]);
  return d;
}

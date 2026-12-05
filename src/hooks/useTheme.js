import {useState,useEffect} from 'react';
export default function useTheme(){
  const [t,setT]=useState(()=>document.documentElement.dataset.theme||'dark');
  useEffect(()=>{document.documentElement.dataset.theme=t;try{localStorage.setItem('theme',t)}catch(e){}},[t]);
  return [t,()=>setT(x=>x==='dark'?'light':'dark')];
}

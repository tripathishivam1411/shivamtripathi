import {motion,useReducedMotion} from 'framer-motion';
export default function Section({id,title,children}){
  const r=useReducedMotion();
  return <section id={id} className="sec"><div className="wrap">
    <motion.div initial={r?false:{opacity:0,y:14}} whileInView={{opacity:1,y:0}} viewport={{once:true,margin:'-60px'}} transition={{duration:.4}}>
      <h2>{title}</h2>{children}</motion.div></div></section>;
}

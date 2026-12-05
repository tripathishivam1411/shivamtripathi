import Section from '../components/Section';import {profile,education} from '../data/profile';
export default function About(){return <Section id="about" title="About"><p className="lead">{profile.intro}</p><p className="muted">Studying {education.degree} at BBDNIIT, Lucknow. Currently looking for Full Stack Developer and Software Engineer internships and placements.</p></Section>}

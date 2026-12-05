import useTheme from './hooks/useTheme';import Nav from './components/Nav';
import Hero from './sections/Hero';import About from './sections/About';import Skills from './sections/Skills';import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Profiles from './sections/Profiles';
import GithubActivity from './sections/GithubActivity';
import Contact from './sections/Contact';
import {profile} from './data/profile';
import Certifications from './sections/Certifications';
export default function App(){
  const [theme,toggle]=useTheme();
  return <><a className="skip" href="#about">Skip to content</a><Nav theme={theme} toggle={toggle}/><main>
    <Hero/><About/><Skills/><Experience/><Projects/><Education/><Certifications/><Profiles/><GithubActivity/><Contact/></main>
    <footer className="foot"><div className="wrap">© {new Date().getFullYear()} {profile.name}. Built with React and Vite.</div></footer></>;
}

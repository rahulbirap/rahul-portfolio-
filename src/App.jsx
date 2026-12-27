
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SkillStrip from './components/SkillStrip';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Credentials from './components/Credentials';
import Contact from './components/Contact';
import AskRahul from './components/AskRahul';

export default function App() {

  // Visitor IP tracking
  useEffect(() => {
    fetch('/api/visit', {
      method: 'POST',
      keepalive: true,
    }).catch((error) => {
      console.error('Visitor tracking failed:', error);
    });
  }, []);

  // Small entrance: each block settles into place once, the first time it is seen
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            seen.unobserve(e.target);
          }
        }),
      { rootMargin: '0px 0px -8% 0px' }
    );

    document.querySelectorAll('.settle').forEach((el) => seen.observe(el));

    return () => seen.disconnect();
  }, []);

  return (
    <>
      <a className="skip" href="#work">
        Skip to projects
      </a>
      <Navbar />
      <main id="top">
        <Hero />
        <SkillStrip />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Credentials />
      </main>
      <Contact />
      <AskRahul />
    </>
  );
}

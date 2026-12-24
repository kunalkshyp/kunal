import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../sections/Hero';
import About from '../sections/About';
import SelectedWork from '../sections/SelectedWork';
import Skills from '../sections/Skills';
import Journey from '../sections/Journey';
import Contact from '../sections/Contact';
import { profile } from '../data/profile';

export default function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    document.title = `${profile.name} — ${profile.role}`;
  }, []);

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [hash]);

  return (
    <main>
      <Hero />
      <About />
      <SelectedWork />
      <Skills />
      <Journey />
      <Contact />
    </main>
  );
}

import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { SeoHead } from '@/components/common/SeoHead';
import { About } from '@/components/sections/About';
import { Achievements } from '@/components/sections/Achievements';
import { Contact } from '@/components/sections/Contact';
import { Education } from '@/components/sections/Education';
import { Experience } from '@/components/sections/Experience';
import { FeaturedProjects } from '@/components/sections/FeaturedProjects';
import { Hero } from '@/components/sections/Hero';
import { PersonalProjects } from '@/components/sections/PersonalProjects';
import { Skills } from '@/components/sections/Skills';

export default function Home() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const id = hash.replace('#', '');
    const target = document.getElementById(id);
    if (target) {
      window.setTimeout(() => {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  }, [hash]);

  return (
    <>
      <SeoHead
        title="Fathima Shafrin PT | Full-Stack Developer & Software Engineer"
        description="Full-Stack Software Engineer specializing in React.js, Node.js, web and mobile applications, REST APIs, payment integrations and real-world software solutions."
        canonicalPath="/"
      />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <FeaturedProjects />
      <PersonalProjects />
      <Achievements />
      <Education />
      <Contact />
    </>
  );
}

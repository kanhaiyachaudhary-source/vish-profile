import SideNav from '@/components/SideNav';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Expertise from '@/components/Expertise';
import Experience from '@/components/Experience';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Certs from '@/components/Certs';
import Contact from '@/components/Contact';

export default function Home() {
  return (
    <main id="top" className="relative min-h-screen bg-bg text-text overflow-x-hidden">
      <SideNav />
      <Hero />
      <About />
      <Expertise />
      <Experience />
      <Projects />
      <Skills />
      <Certs />
      <Contact />
    </main>
  );
}

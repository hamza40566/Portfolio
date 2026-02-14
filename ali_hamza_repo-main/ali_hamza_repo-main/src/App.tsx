import { useEffect } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Experience from './components/Experience';
import AIInnovation from './components/AIInnovation';
import Contact from './components/Contact';
import ScrollToTop from './components/ScrollToTop';

function App() {
  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="bg-[#0A192F] overflow-x-hidden">
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Experience />
      <AIInnovation />
      <Contact />
      <ScrollToTop />

      <footer className="bg-[#0A192F] border-t border-[#64FFDA]/20 py-8">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-[#8892B0]">
            Built with React, TypeScript, Tailwind CSS, and Framer Motion
          </p>
          <p className="text-[#64FFDA] mt-2">© 2024 Hamza Ali. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;

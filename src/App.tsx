import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Contact from '@/components/Contact';

function App() {
  return (
    <div className="site-atmosphere relative min-h-screen overflow-x-clip">
      <div className="site-grid pointer-events-none fixed inset-0 z-0" />
      <div className="site-grain pointer-events-none fixed inset-0 z-0" />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>
    </div>
  );
}

export default App;

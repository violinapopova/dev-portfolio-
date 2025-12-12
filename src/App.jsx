import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Speaking } from './components/Speaking';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import './App.css';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#e0e0e0] font-sans overflow-x-hidden selection:bg-[#e60bb6] selection:text-black">
      <CustomCursor />
      <Navigation />
      <Hero />
      {/* <About />
      <Skills />
      <Projects />
      <Speaking />
      <Contact /> */}
      <Footer />
    </div>
  );
}

import React from 'react';
import Navbar from './components/layout/Navbar';
import Background from './components/layout/Background';
import CustomCursor from './components/ui/CustomCursor';
import Footer from './components/layout/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Skills from './sections/Skills';
import Education from './sections/Education';
import Contact from './sections/Contact';

import { ThemeProvider } from './components/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <div className="bg-gray-100 dark:bg-[#000000] min-h-screen text-gray-800 dark:text-white font-mono selection:bg-blue-500/20 dark:selection:bg-white/20 selection:text-blue-900 dark:selection:text-white transition-colors duration-300 cursor-none">
        <CustomCursor />
        <Background />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}


export default App;


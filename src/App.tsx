import React, { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const isDark = localStorage.getItem('darkMode') === 'true';
    setDarkMode(isDark);
  }, []);

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode.toString());
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className={`min-h-screen transition-colors duration-300 ${
        darkMode ? 'dark bg-slate-950' : 'bg-white'
      }`}>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-blue-600 focus:text-white focus:font-semibold focus:shadow-lg focus:outline-none"
        >
          Skip to main content
        </a>

        <Navigation darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
        
        <main id="main-content">
          <Hero />
          <About />
          <Services />
          <Skills />
          <Projects />
          <Experience />
          <Education />
          <FAQ />
          <Contact />
        </main>
        
        <Footer />
        <BackToTop />
      </div>
    </MotionConfig>
  );
}

export default App;
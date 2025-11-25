import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';
import ProjectsPage from './components/ProjectsPage';

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  // Apply theme to entire app
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.add('light');
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  return (
    <Router>
      <div className={`App transition-colors duration-300 ${isDarkMode ? 'dark' : 'light'}`}>
        <Routes>
          <Route path="/projects" element={<ProjectsPage isDarkMode={isDarkMode} />} />
          <Route path="/dashboard" element={<Dashboard isDarkMode={isDarkMode} />} />
          <Route path="/" element={
            <div className={`min-h-screen px-1 md:px-20 transition-colors duration-300 ${
              isDarkMode ? 'bg-black' : 'bg-white'
            }`}>
              <Header isDarkMode={isDarkMode} setIsDarkMode={setIsDarkMode} />
              
              <section id="home">
                <Hero isDarkMode={isDarkMode} />
              </section>
              
              <section id="about">
                <About isDarkMode={isDarkMode} />
              </section>
              
              <section id="skills">
                <Skills isDarkMode={isDarkMode} />
              </section>
              
              <section id="projects">
                <Projects isDarkMode={isDarkMode} />
              </section>
              
              <section id="contact">
                <Contact isDarkMode={isDarkMode} />
              </section>
              
              <section id="footer">
                <Footer isDarkMode={isDarkMode} />
              </section>
            </div>
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext'; // Add this import
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Dashboard from './components/Dashboard';
import ProjectsPage from './components/ProjectsPage';
import AIChatButton from './components/AIChatButton';
import AIChatPage from './components/AIChatPage';

function App() {
  return (
    <ThemeProvider> {/* Wrap entire app with ThemeProvider */}
      <Router>
        <div className="App transition-colors duration-300">
          <AIChatButton />
          
          <Routes>
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/ai-chat" element={<AIChatPage />} />
            
            <Route path="/" element={
              <div className="min-h-screen px-1 md:px-20 transition-colors duration-300">
                <Header />
                
                <section id="home">
                  <Hero />
                </section>
                
                <section id="about">
                  <About />
                </section>
                
                <section id="skills">
                  <Skills />
                </section>
                
                <section id="projects">
                  <Projects />
                </section>
                
                <section id="contact">
                  <Contact />
                </section>
                
                <section id="footer">
                  <Footer />
                </section>
              </div>
            } />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
import React from 'react';
import { FaHeart, FaBehance, FaGithub, FaLinkedin, FaEnvelope, FaArrowUp } from 'react-icons/fa';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const elementPosition = element.offsetTop - offset;
      window.scrollTo({
        top: elementPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <footer className="bg-gradient-to-br from-black via-gray-900 to-black text-white pt-12 pb-6 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-20 h-20 bg-gradient-to-r from-green-400 to-green-700 rounded-full blur-xl"></div>
        <div className="absolute bottom-10 right-10 w-16 h-16 bg-gradient-to-r from-green-400 to-green-700 rounded-full blur-xl"></div>
        <div className="absolute top-1/2 left-1/3 w-12 h-12 bg-gradient-to-r from-green-400 to-green-700 rounded-full blur-lg"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 justify-between gap-8 mb-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="footer-brand">
              <h3 className="text-xl sm:text-2xl font-bold mb-3 text-transparent bg-gradient-to-r from-green-400 to-green-700 bg-clip-text">
                AI Developer
              </h3>
              <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
                Building the future with artificial intelligence and innovative solutions
              </p>
              
              {/* Scroll to Top Button */}
              <button 
                onClick={scrollToTop}
                className="mt-4 relative group flex items-center gap-2 text-gray-400 hover:text-white transition-all duration-300"
              >
                <div className=" w-8 h-8 rounded-full bg-gradient-to-r from-green-400 to-green-700 opacity-20 group-hover:opacity-30 transition-opacity duration-300 flex items-center justify-center">
                  <FaArrowUp className="text-xs text-white group-hover:translate-y-[-2px] transition-transform duration-300" />
                </div>
                <span className="text-sm">Back to Top</span>
              </button>
            </div>
          </div>
          
          {/* Links Section */}
          <div className="lg:col-span-3">
            <div className="grid justify-between grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
              {/* Navigation Links */}
              <div className="link-group">
                <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-white group">
                  <span className="group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-green-400 group-hover:to-green-700 group-hover:bg-clip-text transition-all duration-300">
                    Navigation
                  </span>
                </h4>
                <div className="space-y-2">
                  {['home', 'about', 'skills', 'projects', 'contact'].map((section) => (
                    <button
                      key={section}
                      onClick={() => scrollToSection(section)}
                      className="block text-gray-400 hover:text-transparent hover:bg-gradient-to-r hover:from-green-400 hover:to-green-700 hover:bg-clip-text transition-all duration-300 text-sm sm:text-base text-left w-full"
                    >
                      {section.charAt(0).toUpperCase() + section.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
              
              {/* Connect Links */}
              <div className="link-group">
                <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-white group">
                  <span className="group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-green-400 group-hover:to-green-700 group-hover:bg-clip-text transition-all duration-300">
                    Connect
                  </span>
                </h4>
                <div className="space-y-2">
                  <a href="https://github.com" className="block text-gray-400 hover:text-transparent hover:bg-gradient-to-r hover:from-green-400 hover:to-green-700 hover:bg-clip-text transition-all duration-300 text-sm sm:text-base">GitHub</a>
                  <a href="https://linkedin.com" className="block text-gray-400 hover:text-transparent hover:bg-gradient-to-r hover:from-green-400 hover:to-green-700 hover:bg-clip-text transition-all duration-300 text-sm sm:text-base">LinkedIn</a>
                  <a href="mailto:lukwealthdesigns@gmail.com" className="block text-gray-400 hover:text-transparent hover:bg-gradient-to-r hover:from-green-400 hover:to-green-700 hover:bg-clip-text transition-all duration-300 text-sm sm:text-base">Email</a>
                </div>
              </div>
              
              {/* Focus Areas */}
              <div className="link-group">
                <h4 className="text-base sm:text-lg font-semibold mb-3 sm:mb-4 text-white group">
                  <span className="group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-green-400 group-hover:to-green-700 group-hover:bg-clip-text transition-all duration-300">
                    Focus Areas
                  </span>
                </h4>
                <div className="space-y-2">
                  <span className="block text-gray-400 hover:text-transparent hover:bg-gradient-to-r hover:from-green-400 hover:to-green-700 hover:bg-clip-text transition-all duration-300 text-sm sm:text-base">AI Development</span>
                  <span className="block text-gray-400 hover:text-transparent hover:bg-gradient-to-r hover:from-green-400 hover:to-green-700 hover:bg-clip-text transition-all duration-300 text-sm sm:text-base">Full-Stack Developer</span>
                  <span className="block text-gray-400 hover:text-transparent hover:bg-gradient-to-r hover:from-green-400 hover:to-green-700 hover:bg-clip-text transition-all duration-300 text-sm sm:text-base">UI/UX Designer</span>
                  <span className="block text-gray-400 hover:text-transparent hover:bg-gradient-to-r hover:from-green-400 hover:to-green-700 hover:bg-clip-text transition-all duration-300 text-sm sm:text-base">Graphic Designer</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Footer Bottom */}
        <div className="border-t border-gray-700 pt-6 relative">
          {/* Gradient Border Effect */}
          <div className="absolute -top-px left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-400 to-transparent opacity-50"></div>
          
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            {/* Copyright */}
            <div className="footer-copyright">
              <p className="text-gray-400 text-sm sm:text-base flex items-center gap-2">
                © {currentYear}                 <span className="text-transparent bg-gradient-to-r from-green-400 to-green-700 bg-clip-text animate-pulse">
                  <FaHeart className="inline mx-1" />
                </span>{' '}
                by Lukman | AI Developer & UI/UX Designer
              </p>
            </div>
            
            {/* Social Links */}
            <div className="footer-social flex gap-3">
              {[
                { href: "https://github.com/lukwealthdesigns-del", icon: <FaGithub />, label: "GitHub" },
                { href: "https://www.linkedin.com/in/lukman-ibrahim-21ba67276", icon: <FaLinkedin />, label: "LinkedIn" },
                { href: "mailto:lukwealthdesigns@gmail.com", icon: <FaEnvelope />, label: "Email" },
                { href: "https://www.behance.net/lukmanibrahim9", icon: <FaBehance />, label: "Behance" }
              ].map((social, index) => (
                <a 
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 group"
                  target='_blank'
                  rel='noopener noreferrer'
                >
                  {/* Gradient Border */}
                  <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-full opacity-80"></div>
                  <div className="absolute inset-[1px] bg-gray-900 rounded-full group-hover:bg-transparent transition-all duration-300"></div>
                  {/* Hover Reflection */}
                  <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
                  
                  <div className="text-sm sm:text-base text-gray-200 group-hover:text-white relative z-10 transition-colors duration-300">
                    {social.icon}
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-4 text-center">
            <p className="text-gray-500 text-xs">
              Built with React & Tailwind CSS • Always learning, always building
            </p>
          </div>
        </div>
      </div>

      {/* Floating CTA */}
      {/* <div className="absolute bottom-4 right-4">
        <button 
          onClick={() => scrollToSection('contact')}
          className="relative group bg-gradient-to-r from-green-400 to-green-700 text-black px-4 py-2 rounded-full text-sm font-semibold transition-all duration-300 hover:scale-105 hover:shadow-2xl"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-green-700 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-md group-hover:scale-110"></div>
          <span className="relative z-10">Let's Work Together</span>
        </button>
      </div> */}
    </footer>
  );
};

export default Footer;
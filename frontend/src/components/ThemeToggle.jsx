import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { FaMoon, FaSun } from 'react-icons/fa';

const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className="relative p-2 rounded-full transition-all duration-300 hover:scale-110 group"
      aria-label={`Switch to ${isDarkMode ? 'light' : 'dark'} mode`}
    >
      {/* Background */}
      <div className={`absolute inset-0 rounded-full transition-all duration-300 ${
        isDarkMode 
          ? 'bg-gradient-to-r from-green-400 to-yellow-400 opacity-20' 
          : 'bg-purple-600 opacity-20'
      }`}></div>
      
      {/* Icon */}
      <div className="relative z-10">
        {isDarkMode ? (
          <FaSun className="w-5 h-5 text-yellow-400" />
        ) : (
          <FaMoon className="w-5 h-5 text-purple-600" />
        )}
      </div>
      
      {/* Hover effect */}
      <div className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
        isDarkMode ? 'bg-yellow-400' : 'bg-purple-500'
      } blur-sm`}></div>
    </button>
  );
};

export default ThemeToggle;